"""Serve only the demo dashboard assets on the local development interface."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent
PUBLIC_PATHS = {
    "/", "/index.html", "/dashboard.css", "/dashboard.js",
    "/public/images/car-main.jpg", "/public/images/car-second.jpg",
    "/public/images/car-third.jpg",
}


class DashboardHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        if urlsplit(self.path).path not in PUBLIC_PATHS:
            self.send_error(404)
            return
        super().do_GET()

    def do_HEAD(self):
        if urlsplit(self.path).path not in PUBLIC_PATHS:
            self.send_error(404)
            return
        super().do_HEAD()


if __name__ == "__main__":
    handler = partial(DashboardHandler, directory=str(ROOT))
    with ThreadingHTTPServer(("127.0.0.1", 4173), handler) as server:
        print("Dashboard available at http://localhost:4173/", flush=True)
        server.serve_forever()
