"""Localhost UI for session assignment.

Binds 127.0.0.1 only. Self-contained HTML/CSS, no CDN.
Shows circuit hops and the mesh route. Not a VPN. Not an anonymity network. Not AZVPN.

Author: Aziel Eliab
"""

from __future__ import annotations

import errno
import json
import os
import sys
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any
from urllib.parse import urlparse

from miragegrid.mesh import NodeMesh
from miragegrid.session import MirageSession

DEFAULT_HOST = "127.0.0.1"
DEFAULT_PORT = 8080


# --- Port fallback (ARCH-001 port collisions) ---------------------------------
# The documented default port stays the first try. When the caller did not pick a
# port and the default is taken (EADDRINUSE on bind), bind the next free port in
# default..default+PORT_FALLBACK_SPAN directly (no connect_ex probe). An explicit
# --port never moves: it fails with an accurate "already in use" message.
PORT_FALLBACK_SPAN = 20


def port_in_use(exc: OSError) -> bool:
    return exc.errno == errno.EADDRINUSE or getattr(exc, "winerror", None) == 10048


def bind_with_fallback(factory, host: str, port: int, fallback: bool):
    """Call factory(host, candidate) which binds; return (server, bound_port).

    factory must raise OSError (or the app's own bind error) when the port is taken.
    """
    port = int(port)
    if not fallback or port <= 0:
        return factory(host, port), port
    last_exc: OSError | None = None
    for candidate in range(port, min(port + PORT_FALLBACK_SPAN, 65535) + 1):
        try:
            return factory(host, candidate), candidate
        except OSError as exc:
            if not port_in_use(exc):
                raise
            last_exc = exc
    raise OSError(
        errno.EADDRINUSE,
        f"no free port in {port}-{min(port + PORT_FALLBACK_SPAN, 65535)} ({last_exc})",
    )


def cli_port_choice(port, default_port: int, argv=None, env_names=()):
    """Return (port, fallback). fallback is False when --port (or a port env var) was given."""
    # argv=None means the process arguments; pass the argv that argparse parsed.
    args = list(sys.argv[1:] if argv is None else argv)
    if any(a == "--port" or a.startswith("--port=") for a in args):
        return (default_port if port is None else int(port)), False
    for name in env_names:
        raw = (os.environ.get(name) or "").strip()
        if raw:
            try:
                return int(raw), False
            except ValueError:
                raise ValueError(f"{name} must be an integer port (got {raw!r}).") from None
    return (default_port if port is None else int(port)), True
# --- end port fallback --------------------------------------------------------

_TEMPLATE = Path(__file__).resolve().parent / "templates" / "ui.html"


def _html() -> bytes:
    return _TEMPLATE.read_bytes()


class _State:
    def __init__(self) -> None:
        self.mesh = NodeMesh()
        self.session: MirageSession | None = None
        self.vpn = None

    def snapshot(self, include_receipt: bool = False) -> dict[str, Any]:
        if self.session is None:
            return {
                "session_id": None,
                "node_id": None,
                "closed": True,
                "live_integrity": "FAIL",
                "kind": "mesh-vpn-circuit",
                "hosted_vpn": False,
                "packet_forwarding": False,
                "anonymity_network": False,
                "azvpn": False,
                "circuit": None,
                "vpn": None,
            }
        payload = self.session.to_dict(include_receipt=include_receipt)
        payload["live_integrity"] = self.session.integrity
        if include_receipt:
            try:
                payload["receipt"] = self.session.emit_receipt()
            except Exception:
                payload["receipt"] = None
        if self.vpn is not None:
            payload["vpn"] = self.vpn.status().to_dict()
        else:
            payload["vpn"] = None
        return payload

    def assign(self) -> dict[str, Any]:
        self._stop_vpn()
        if self.session is not None and not self.session.closed:
            self.session.end()
        self.session = MirageSession(mesh=self.mesh)
        return self.snapshot(include_receipt=False)

    def end(self) -> dict[str, Any]:
        self._stop_vpn()
        if self.session is not None and not self.session.closed:
            self.session.end()
        return self.snapshot(include_receipt=False)

    def start_vpn(self, port: int = 1080) -> dict[str, Any]:
        from miragegrid.vpn import MeshVpn

        if self.session is None or self.session.closed:
            self.assign()
        self._stop_vpn()
        self.vpn = MeshVpn(self.session, host=DEFAULT_HOST, port=int(port))
        self.vpn.start()
        return self.snapshot()

    def stop_vpn(self) -> dict[str, Any]:
        self._stop_vpn()
        return self.snapshot()

    def _stop_vpn(self) -> None:
        if self.vpn is not None:
            try:
                self.vpn.stop()
            except Exception:
                pass
            self.vpn = None


def make_handler(state: _State):
    class Handler(BaseHTTPRequestHandler):
        def log_message(self, fmt: str, *args: object) -> None:  # noqa: A003
            return

        def _json(self, body: dict[str, Any], status: int = 200) -> None:
            raw = json.dumps(body, indent=2).encode("utf-8")
            self.send_response(status)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(raw)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(raw)

        def _wants_json(self) -> bool:
            accept = (self.headers.get("Accept") or "").lower()
            if "text/html" in accept and accept.find("text/html") <= accept.find("application/json"):
                return False
            return "application/json" in accept

        def _html(self) -> None:
            raw = _html()
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(raw)))
            self.end_headers()
            self.wfile.write(raw)

        def do_GET(self) -> None:  # noqa: N802
            path = urlparse(self.path).path
            if path in ("/", "/index.html"):
                if self._wants_json():
                    self._json(
                        {
                            "ok": True,
                            "bind_host": DEFAULT_HOST,
                            "kind": "node-mesh-vpn",
                            "product": "miragegrid",
                        }
                    )
                    return
                self._html()
                return
            if path == "/session":
                snap = state.snapshot(include_receipt=True)
                self._json(snap)
                return
            if path == "/nodes":
                self._json({"nodes": [n.to_dict() for n in state.mesh.pool]})
                return
            if path == "/mesh":
                self._json(state.mesh.to_dict())
                return
            if path == "/health":
                self._json(
                    {
                        "ok": True,
                        "bind_host": DEFAULT_HOST,
                        "kind": "node-mesh-vpn",
                        "product": "miragegrid",
                    }
                )
                return
            self._json({"error": "not found"}, 404)

        def do_POST(self) -> None:  # noqa: N802
            path = urlparse(self.path).path
            if path == "/assign":
                self._json(state.assign())
                return
            if path == "/end":
                self._json(state.end())
                return
            if path == "/vpn/start":
                self._json(state.start_vpn())
                return
            if path == "/vpn/stop":
                self._json(state.stop_vpn())
                return
            self._json({"error": "not found"}, 404)

    return Handler


def serve(
    host: str = DEFAULT_HOST,
    port: int = DEFAULT_PORT,
    *,
    fallback: bool = False,
) -> None:
    if host not in ("127.0.0.1", "localhost", "::1"):
        host = DEFAULT_HOST
    requested_port = int(port)
    httpd, _bound = bind_with_fallback(
        lambda h, p: ThreadingHTTPServer((h, int(p)), make_handler(_State())),
        host,
        int(port),
        fallback,
    )
    bound_host, bound_port = httpd.server_address[:2]
    if int(bound_port) != requested_port:
        print(
            f"Port {requested_port} is already in use (by MirageGrid or another local app); "
            f"using port {bound_port} instead.",
            flush=True,
        )
    shown = f"[{bound_host}]" if ":" in str(bound_host) else bound_host
    print(f"Open http://{shown}:{bound_port}/", flush=True)
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nConsole stopped.")
    finally:
        httpd.server_close()
