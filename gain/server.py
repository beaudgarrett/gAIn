from __future__ import annotations

import json
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

from gain.modeling import train_and_evaluate
from gain.service import DEFAULT_INPUT, service

ROOT_DIR = Path(__file__).resolve().parent.parent
WEB_DIR = ROOT_DIR / "web"
OUTPUTS_DIR = ROOT_DIR / "outputs"


class GainRequestHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(WEB_DIR), **kwargs)

    def do_GET(self) -> None:
        parsed = urlparse(self.path)

        if parsed.path == "/api/default-input":
            self._send_json(DEFAULT_INPUT)
            return

        if parsed.path == "/api/metrics":
            service.ensure_ready()
            metrics_path = OUTPUTS_DIR / "model_metrics.json"
            self._send_json(json.loads(metrics_path.read_text(encoding="utf-8")))
            return

        if parsed.path == "/api/train":
            metrics, _ = train_and_evaluate()
            service.metrics = metrics
            service.reload_bundle()
            self._send_json(metrics)
            return

        return super().do_GET()

    def do_POST(self) -> None:
        parsed = urlparse(self.path)
        content_length = int(self.headers.get("Content-Length", "0"))
        body = self.rfile.read(content_length) if content_length > 0 else b"{}"
        payload = json.loads(body.decode("utf-8"))

        if parsed.path == "/api/predict":
            self._send_json(service.predict(payload))
            return

        if parsed.path == "/api/projection":
            self._send_json(service.slider_projection(payload))
            return

        self.send_error(HTTPStatus.NOT_FOUND, "Endpoint not found")

    def end_headers(self) -> None:
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def _send_json(self, payload: dict) -> None:
        encoded = json.dumps(payload).encode("utf-8")
        self.send_response(HTTPStatus.OK)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(encoded)))
        self.end_headers()
        self.wfile.write(encoded)


def run_server(host: str = "127.0.0.1", port: int = 8000) -> None:
    server = ThreadingHTTPServer((host, port), GainRequestHandler)
    print(f"gAIn server running at http://{host}:{port}")
    server.serve_forever()


if __name__ == "__main__":
    run_server()
