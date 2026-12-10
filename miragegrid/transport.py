"""Mesh frame forwarding: in-process hop and optional TCP peer links.

Frames are length-prefixed. Each hop unwraps one onion layer when it is
an onion node; otherwise it only forwards along the mesh path.

A link key is the long-lived pairwise X25519 secret. Its AEAD nonce is an
8-byte process epoch plus a 4-byte per-key counter, prefixed to the
ciphertext. Restarting the process draws a new epoch, and concurrent
circuits share the counter, so the same key does not repeat a nonce.
The TCP listener caps live handler threads and closes a read that misses
its deadline.

Author: Aziel Eliab
"""

from __future__ import annotations

import secrets
import socket
import struct
import threading
import time
from dataclasses import dataclass
from typing import Callable

from miragegrid.circuit import Circuit
from miragegrid.crypto import aead_decrypt, aead_encrypt, hkdf_sha256, x25519
from miragegrid.mesh import NodeMesh
from miragegrid.pool import POOL_SIZE

MAGIC = b"MG20"
KIND_DATA = 1
KIND_OPEN = 2
KIND_CLOSE = 3
MAX_FRAME = 65535
LINK_NONCE_LEN = 12
LINK_EPOCH_LEN = 8
LINK_REPLAY_WINDOW = 2048
LINK_REPLAY_EPOCHS = 64
_REPLAY_MASK = (1 << LINK_REPLAY_WINDOW) - 1
DEFAULT_MAX_CONNECTIONS = 32
DEFAULT_READ_TIMEOUT_S = 15.0


class LinkNonceError(ValueError):
    """The link key has no unused nonce left in this process."""


class LinkReplayError(ValueError):
    """A link nonce was presented again under the same key."""


class _EpochReplay:
    def __init__(self) -> None:
        self.max_counter: int | None = None
        self.bitmap: int = 0


class _LinkLedger:
    """Process-local unique nonces and a bounded replay window.

    Each process draws a random 8-byte epoch. Nonces are that epoch plus a
    per-key counter. Rebuilding the mesh with the same key, sealing from
    concurrent circuits, or starting a new process does not repeat a nonce.
    The replay window remembers recent nonces for this process only. A new
    sender epoch is refused once a key already has ``LINK_REPLAY_EPOCHS``
    epochs, so an older epoch is not forgotten to make room. The window is
    gone after restart. A durable replay log is not kept.
    """

    def __init__(self) -> None:
        self._lock = threading.Lock()
        self._epoch = secrets.token_bytes(LINK_EPOCH_LEN)
        self._next: dict[bytes, int] = {}
        self._seen: dict[bytes, dict[bytes, _EpochReplay]] = {}

    def allocate(self, key: bytes) -> bytes:
        with self._lock:
            counter = self._next.get(key, 0)
            if counter > 0xFFFFFFFF:
                raise LinkNonceError("link nonce space exhausted for this key")
            self._next[key] = counter + 1
            return self._epoch + counter.to_bytes(4, "big")

    def observe(self, key: bytes, nonce: bytes) -> None:
        if len(nonce) != LINK_NONCE_LEN:
            raise ValueError("link nonce must be 12 bytes")
        epoch = nonce[:LINK_EPOCH_LEN]
        counter = int.from_bytes(nonce[LINK_EPOCH_LEN:], "big")
        with self._lock:
            epochs = self._seen.setdefault(key, {})
            window = epochs.get(epoch)
            if window is None:
                if len(epochs) >= LINK_REPLAY_EPOCHS:
                    raise LinkReplayError("link replay epoch table full")
                window = _EpochReplay()
                epochs[epoch] = window
            _accept_counter(window, counter)


def _accept_counter(window: _EpochReplay, counter: int) -> None:
    if window.max_counter is None:
        window.max_counter = counter
        window.bitmap = 1
        return
    if counter > window.max_counter:
        shift = counter - window.max_counter
        if shift >= LINK_REPLAY_WINDOW:
            window.bitmap = 1
        else:
            window.bitmap = ((window.bitmap << shift) | 1) & _REPLAY_MASK
        window.max_counter = counter
        return
    delta = window.max_counter - counter
    if delta >= LINK_REPLAY_WINDOW or (window.bitmap & (1 << delta)):
        raise LinkReplayError("link nonce replay under the same key")
    window.bitmap |= 1 << delta


_LINK_LEDGER = _LinkLedger()


def _link_key(secret_a: bytes, public_b: bytes) -> bytes:
    shared = x25519(secret_a, public_b)
    return hkdf_sha256(shared, salt=b"mirage-link", info=b"chacha", length=32)


def _link_aad(src_id: str, dst_id: str) -> bytes:
    return b"link|" + src_id.encode() + b"|" + dst_id.encode()


def _check_seq(seq: int) -> None:
    if isinstance(seq, bool) or not isinstance(seq, int) or seq < 0 or seq > 0xFFFFFFFF:
        raise ValueError("link seq out of range")


@dataclass
class MeshFrame:
    kind: int
    ttl: int
    src: int
    dst: int
    circuit_id: bytes
    seq: int
    payload: bytes

    def encode(self) -> bytes:
        if len(self.circuit_id) != 16:
            raise ValueError("circuit_id must be 16 bytes")
        if len(self.payload) > MAX_FRAME:
            raise ValueError("payload too large")
        header = (
            MAGIC
            + bytes([1, self.kind & 0xFF, self.ttl & 0xFF, self.src & 0xFF, self.dst & 0xFF])
            + self.circuit_id
            + self.seq.to_bytes(4, "big")
            + len(self.payload).to_bytes(2, "big")
        )
        return header + self.payload

    @classmethod
    def decode(cls, blob: bytes) -> "MeshFrame":
        if len(blob) < 4 + 5 + 16 + 4 + 2:
            raise ValueError("truncated frame")
        if blob[:4] != MAGIC:
            raise ValueError("bad magic")
        kind, ttl, src, dst = blob[5], blob[6], blob[7], blob[8]
        circuit_id = blob[9:25]
        seq = int.from_bytes(blob[25:29], "big")
        plen = int.from_bytes(blob[29:31], "big")
        payload = blob[31 : 31 + plen]
        if len(payload) != plen:
            raise ValueError("truncated payload")
        return cls(kind=kind, ttl=ttl, src=src, dst=dst, circuit_id=circuit_id, seq=seq, payload=payload)


def encode_cell(kind: int, src: int, dst: int, circuit: Circuit, plaintext: bytes, *, ttl: int = 16) -> bytes:
    wrapped = circuit.wrap(plaintext)
    frame = MeshFrame(
        kind=kind,
        ttl=ttl,
        src=src,
        dst=dst,
        circuit_id=circuit.circuit_id,
        seq=0,
        payload=wrapped,
    )
    return frame.encode()


class InProcessMesh:
    """All 25 nodes in one process. Real onion unwrap + mesh forwarding."""

    def __init__(self, mesh: NodeMesh, circuit: Circuit) -> None:
        self.mesh = mesh
        self.circuit = circuit
        self._lock = threading.Lock()
        self._seq = 0

    def send(self, plaintext: bytes) -> bytes:
        """Inject at the entry hop; return the exit-unwrapped payload."""
        with self._lock:
            cell = self.circuit.wrap(plaintext)
            body = cell
            for i in range(len(self.circuit.hops)):
                body = self.circuit.unwrap_hop(body, i)
            return body

    def forward_path(self) -> list[str]:
        return self.circuit.path_ids


class MeshListener:
    """TCP mesh peer. Length-prefixed frames, X25519 link keys.

    At most ``max_connections`` handler threads run at once. A further
    client is accepted and closed. Each frame header and each frame body
    must arrive within ``read_timeout`` seconds, or that connection is closed.
    """

    def __init__(
        self,
        mesh: NodeMesh,
        node_id: str,
        *,
        host: str = "127.0.0.1",
        port: int | None = None,
        handler: Callable[[MeshFrame], None] | None = None,
        max_connections: int = DEFAULT_MAX_CONNECTIONS,
        read_timeout: float = DEFAULT_READ_TIMEOUT_S,
    ) -> None:
        if isinstance(max_connections, bool) or not isinstance(max_connections, int) or max_connections < 1:
            raise ValueError("max_connections must be a positive integer")
        if isinstance(read_timeout, bool) or not isinstance(read_timeout, (int, float)) or read_timeout <= 0:
            raise ValueError("read_timeout must be positive")
        self.mesh = mesh
        self.node_id = node_id
        self.peer = mesh.peer(node_id)
        self.host = host
        self.port = int(port if port is not None else self.peer.listen_port)
        self.handler = handler
        self.max_connections = max_connections
        self.read_timeout = float(read_timeout)
        self._sock: socket.socket | None = None
        self._thread: threading.Thread | None = None
        self._stop = threading.Event()
        self._lock = threading.Lock()
        self._clients: list[socket.socket] = []
        self._handlers: list[threading.Thread] = []
        self._active = 0

    @property
    def active_connections(self) -> int:
        with self._lock:
            return self._active

    def start(self) -> tuple[str, int]:
        if self.host not in ("127.0.0.1", "localhost", "::1"):
            # Default refuse non-loopback. Operator must pass host explicitly
            # and we still require an explicit listen; this start() path is
            # the local mesh node.
            self.host = "127.0.0.1"
        sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        sock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        sock.bind((self.host, self.port))
        sock.listen(max(16, self.max_connections))
        sock.settimeout(0.5)
        self._sock = sock
        self.port = sock.getsockname()[1]
        self._stop.clear()
        self._thread = threading.Thread(target=self._accept_loop, daemon=True)
        self._thread.start()
        return self.host, self.port

    def stop(self) -> None:
        self._stop.set()
        if self._sock is not None:
            try:
                self._sock.close()
            except OSError:
                pass
        with self._lock:
            clients = list(self._clients)
            handlers = list(self._handlers)
        for conn in clients:
            _close_socket(conn)
        if self._thread is not None:
            self._thread.join(timeout=2)
            self._thread = None
        for worker in handlers:
            # stop() can observe a worker that has not entered start() yet.
            if worker.ident is None:
                continue
            worker.join(timeout=2)

    def _accept_loop(self) -> None:
        assert self._sock is not None
        while not self._stop.is_set():
            try:
                conn, _addr = self._sock.accept()
            except TimeoutError:
                continue
            except OSError:
                break
            if self._stop.is_set():
                _close_socket(conn)
                break
            with self._lock:
                if self._active >= self.max_connections:
                    admit = False
                else:
                    admit = True
                    self._active += 1
                    self._clients.append(conn)
            if not admit:
                _close_socket(conn)
                continue
            worker = threading.Thread(target=self._serve, args=(conn,), daemon=True)
            with self._lock:
                self._handlers.append(worker)
            worker.start()

    def _serve(self, conn: socket.socket) -> None:
        try:
            while not self._stop.is_set():
                header = _recv_exact(conn, 4, timeout=self.read_timeout)
                if not header:
                    return
                (length,) = struct.unpack("!I", header)
                if length == 0 or length > 1_000_000:
                    return
                blob = _recv_exact(conn, length, timeout=self.read_timeout)
                if not blob:
                    return
                frame = MeshFrame.decode(blob)
                if self.handler:
                    self.handler(frame)
        except OSError:
            return
        finally:
            with self._lock:
                if self._active > 0:
                    self._active -= 1
                try:
                    self._clients.remove(conn)
                except ValueError:
                    pass
                current = threading.current_thread()
                try:
                    self._handlers.remove(current)
                except ValueError:
                    pass
            _close_socket(conn)

    def send_frame(self, host: str, port: int, frame: MeshFrame) -> None:
        blob = frame.encode()
        with socket.create_connection((host, port), timeout=5) as conn:
            conn.sendall(struct.pack("!I", len(blob)) + blob)


def _recv_exact(conn: socket.socket, n: int, *, timeout: float) -> bytes:
    if timeout <= 0:
        raise ValueError("read timeout must be positive")
    deadline = time.monotonic() + timeout
    buf = bytearray()
    while len(buf) < n:
        remaining = deadline - time.monotonic()
        if remaining <= 0:
            raise TimeoutError("read deadline exceeded")
        conn.settimeout(remaining)
        try:
            chunk = conn.recv(n - len(buf))
        except TimeoutError as exc:
            raise TimeoutError("read deadline exceeded") from exc
        if not chunk:
            return b""
        buf.extend(chunk)
    return bytes(buf)


def _close_socket(conn: socket.socket) -> None:
    try:
        conn.close()
    except OSError:
        pass


def seal_link(mesh: NodeMesh, src_id: str, dst_id: str, plaintext: bytes, *, seq: int = 0) -> bytes:
    """Encrypt a hop-to-hop payload with the pairwise X25519 link key.

    The returned blob is the 12-byte nonce, the ciphertext, and the 16-byte
    tag. The nonce is not derived from ``seq``. ``seq`` is only range-checked
    so a caller that reuses a sequence number cannot force nonce reuse.
    """
    _check_seq(seq)
    src = mesh.peer(src_id)
    dst = mesh.peer(dst_id)
    key = _link_key(src.secret, dst.public_key)
    nonce = _LINK_LEDGER.allocate(key)
    body = aead_encrypt(key, nonce, plaintext, aad=_link_aad(src_id, dst_id))
    return nonce + body


def open_link(mesh: NodeMesh, src_id: str, dst_id: str, blob: bytes, *, seq: int = 0) -> bytes:
    """Open a blob from ``seal_link``. A repeated nonce under that key is refused."""
    _check_seq(seq)
    src = mesh.peer(src_id)
    dst = mesh.peer(dst_id)
    if len(blob) < LINK_NONCE_LEN + 16:
        raise ValueError("link ciphertext too short")
    nonce, body = blob[:LINK_NONCE_LEN], blob[LINK_NONCE_LEN:]
    # Receiver uses its secret and the sender's public key.
    key = _link_key(dst.secret, src.public_key)
    plain = aead_decrypt(key, nonce, body, aad=_link_aad(src_id, dst_id))
    _LINK_LEDGER.observe(key, nonce)
    return plain


def default_listen_port(index: int) -> int:
    if index < 0 or index >= POOL_SIZE:
        raise IndexError("node index")
    return 19000 + index + 1


def peer_endpoint(mesh: NodeMesh, node_id: str) -> tuple[str, int]:
    p = mesh.peer(node_id)
    return p.listen_host, p.listen_port
