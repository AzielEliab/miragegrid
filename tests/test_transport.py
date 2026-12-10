"""SEC-042 link nonce uniqueness and SEC-043 listener bounds.

Acceptance:
- Restart and concurrent circuits do not reuse a link nonce under the same key.
- Slow or excessive clients cannot exhaust the listener within the test budget.
"""

from __future__ import annotations

import base64
import os
import socket
import struct
import subprocess
import sys
import threading
import time
from pathlib import Path

import pytest

from miragegrid.circuit import Circuit
from miragegrid.mesh import NodeMesh
from miragegrid.transport import MeshFrame, MeshListener, open_link, seal_link

ROOT = Path(__file__).resolve().parents[1]
SEED = b"sec042-link-nonce-key-reuse"
PAYLOAD = b"restart-ping"
SRC = "node-01"
DST = "node-02"


def _seal_in_fresh_process(seed: bytes) -> bytes:
    """Seal once in a new interpreter so the link epoch starts over."""
    code = (
        "import base64, sys\n"
        "from miragegrid.mesh import NodeMesh\n"
        "from miragegrid.transport import seal_link\n"
        "seed = base64.b64decode(sys.argv[1])\n"
        "mesh = NodeMesh(seed=seed)\n"
        "blob = seal_link(mesh, 'node-01', 'node-02', b'restart-ping', seq=0)\n"
        "sys.stdout.write(base64.b64encode(blob).decode())\n"
    )
    env = os.environ.copy()
    root = str(ROOT)
    prior = env.get("PYTHONPATH")
    env["PYTHONPATH"] = root if not prior else root + os.pathsep + prior
    proc = subprocess.run(
        [sys.executable, "-c", code, base64.b64encode(seed).decode()],
        check=True,
        capture_output=True,
        cwd=root,
        env=env,
    )
    return base64.b64decode(proc.stdout)


def test_sec042_link_nonce_unique_across_key_reuse_restart_and_concurrent_circuits() -> None:
    mesh = NodeMesh(seed=SEED)
    circuit = Circuit.build(
        mesh,
        entropy=b"\x42" * 32,
        timestamp="2026-12-10T00:00:00Z",
    )
    assert circuit.unwrap(circuit.wrap(PAYLOAD)) == PAYLOAD

    first = seal_link(mesh, SRC, DST, PAYLOAD, seq=0)
    second = seal_link(mesh, SRC, DST, PAYLOAD, seq=0)
    assert first != second
    assert first[:8] == second[:8]
    assert first[:12] != second[:12]
    assert open_link(mesh, SRC, DST, first, seq=0) == PAYLOAD
    assert open_link(mesh, SRC, DST, second, seq=0) == PAYLOAD

    from miragegrid.transport import LinkReplayError

    with pytest.raises(LinkReplayError):
        open_link(mesh, SRC, DST, first, seq=0)

    # Same deterministic link key, new mesh object: still the same key.
    rebuilt = NodeMesh(seed=SEED)
    third = seal_link(rebuilt, SRC, DST, PAYLOAD, seq=0)
    assert third[:12] != first[:12]
    assert third[:8] == first[:8]
    assert open_link(rebuilt, SRC, DST, third, seq=0) == PAYLOAD
    with pytest.raises(LinkReplayError):
        open_link(mesh, SRC, DST, third, seq=0)

    restarted = [_seal_in_fresh_process(SEED), _seal_in_fresh_process(SEED)]
    assert restarted[0] != restarted[1]
    assert restarted[0][:8] != restarted[1][:8]
    assert restarted[0][:12] != first[:12]
    assert open_link(mesh, SRC, DST, restarted[0], seq=0) == PAYLOAD
    with pytest.raises(LinkReplayError):
        open_link(rebuilt, SRC, DST, restarted[0], seq=0)

    pairs: list[tuple[str, str, bytes]] = []
    errors: list[BaseException] = []
    lock = threading.Lock()
    barrier = threading.Barrier(8)

    def one(i: int) -> None:
        try:
            src, dst = (SRC, DST) if i % 2 == 0 else (DST, SRC)
            local = Circuit.build(
                mesh,
                entropy=bytes([i + 1]) * 32,
                timestamp="2026-12-10T00:00:00Z",
            )
            local.wrap(PAYLOAD)
            barrier.wait(timeout=5)
            blob = seal_link(mesh, src, dst, PAYLOAD, seq=0)
            with lock:
                pairs.append((src, dst, blob))
        except BaseException as exc:  # noqa: BLE001 — fail the test with the thread error
            errors.append(exc)

    threads = [threading.Thread(target=one, args=(i,)) for i in range(8)]
    for thread in threads:
        thread.start()
    for thread in threads:
        thread.join(timeout=10)
    assert errors == []
    assert len(pairs) == 8
    nonces = [blob[:12] for _, _, blob in pairs]
    assert len(set(nonces)) == 8
    for src, dst, blob in pairs:
        assert open_link(mesh, src, dst, blob, seq=0) == PAYLOAD


def _refused_promptly(host: str, port: int) -> None:
    started = time.monotonic()
    sock = socket.create_connection((host, port), timeout=2)
    try:
        sock.settimeout(0.5)
        try:
            data = sock.recv(16)
        except TimeoutError:
            raise AssertionError("excess client was not refused before the read deadline") from None
        except ConnectionError:
            data = b""
        assert data == b""
        assert time.monotonic() - started < 0.5
    finally:
        sock.close()


def test_sec043_listener_caps_connections_and_read_deadlines() -> None:
    started = time.monotonic()
    mesh = NodeMesh()
    received: list[MeshFrame] = []
    lock = threading.Lock()

    def handler(frame: MeshFrame) -> None:
        with lock:
            received.append(frame)

    listener = MeshListener(
        mesh,
        SRC,
        host="127.0.0.1",
        port=0,
        handler=handler,
        max_connections=2,
        read_timeout=10.0,
    )
    try:
        host, port = listener.start()
        holders = [
            socket.create_connection((host, port), timeout=2),
            socket.create_connection((host, port), timeout=2),
        ]
        try:
            deadline = time.monotonic() + 2
            while listener.active_connections < 2 and time.monotonic() < deadline:
                time.sleep(0.01)
            assert listener.active_connections == 2
            time.sleep(0.05)
            held_threads = threading.active_count()
            seen_active: list[int] = []
            for _ in range(20):
                seen_active.append(listener.active_connections)
                _refused_promptly(host, port)
                seen_active.append(listener.active_connections)
            assert max(seen_active) <= 2
            assert threading.active_count() < held_threads + 6
        finally:
            for sock in holders:
                sock.close()
        deadline = time.monotonic() + 2
        while listener.active_connections > 0 and time.monotonic() < deadline:
            time.sleep(0.01)
        assert listener.active_connections == 0
        frame = MeshFrame(
            kind=1,
            ttl=1,
            src=0,
            dst=1,
            circuit_id=b"\x11" * 16,
            seq=1,
            payload=b"ok",
        )
        listener.send_frame(host, port, frame)
        deadline = time.monotonic() + 2
        while time.monotonic() < deadline:
            with lock:
                if received:
                    break
            time.sleep(0.01)
        with lock:
            assert [item.payload for item in received] == [b"ok"]
    finally:
        listener.stop()

    stalled_received: list[MeshFrame] = []

    def stalled_handler(frame: MeshFrame) -> None:
        stalled_received.append(frame)

    slow = MeshListener(
        mesh,
        SRC,
        host="127.0.0.1",
        port=0,
        handler=stalled_handler,
        max_connections=4,
        read_timeout=0.4,
    )
    phase = time.monotonic()
    try:
        host, port = slow.start()
        idle = socket.create_connection((host, port), timeout=2)
        try:
            idle.settimeout(2)
            try:
                data = idle.recv(16)
            except TimeoutError:
                raise AssertionError("idle client was not closed by the read deadline") from None
            assert data == b""
        finally:
            idle.close()
        partial = socket.create_connection((host, port), timeout=2)
        try:
            partial.sendall(struct.pack("!I", 40))
            partial.settimeout(2)
            try:
                data = partial.recv(16)
            except TimeoutError:
                raise AssertionError("stalled frame was not closed by the read deadline") from None
            assert data == b""
        finally:
            partial.close()
        assert stalled_received == []
        frame = MeshFrame(
            kind=1,
            ttl=1,
            src=0,
            dst=1,
            circuit_id=b"\x22" * 16,
            seq=2,
            payload=b"alive",
        )
        slow.send_frame(host, port, frame)
        deadline = time.monotonic() + 2
        while not stalled_received and time.monotonic() < deadline:
            time.sleep(0.01)
        assert [item.payload for item in stalled_received] == [b"alive"]
        assert time.monotonic() - phase < 3
    finally:
        slow.stop()
    assert time.monotonic() - started < 8
