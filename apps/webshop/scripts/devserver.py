"""A small local web server that serves a built site the way Cloudflare does:
/buketter -> buketter.html, /p/1/navn -> p/1/navn.html, / -> index.html.

usage: python scripts/devserver.py FOLDER [--port 8790] [--spa]
  --spa   unknown addresses get index.html (like the live Worker). Without it they get 404,
          like a plain upload without the Worker, which is the harder case to test.
"""
import argparse
import functools
import http.server
import pathlib
import threading
import urllib.parse


class Handler(http.server.SimpleHTTPRequestHandler):
    spa = False

    def send_head(self):
        path = urllib.parse.unquote(urllib.parse.urlsplit(self.path).path)
        root = pathlib.Path(self.directory)
        rel = path.lstrip("/")
        f = root / rel
        if path.endswith("/") and (f / "index.html").is_file():
            self.path = path + "index.html"
        elif not f.is_file() and (root / (rel + ".html")).is_file():
            self.path = "/" + rel + ".html"
        elif not f.exists() and self.spa and not rel.startswith(("api/", "img/", "fonts/")):
            self.path = "/index.html"
        return super().send_head()

    def log_message(self, *args):
        pass


def start(folder, port=0, spa=False):
    """start in the background; returns (server, base url)"""
    handler = functools.partial(type("H", (Handler,), {"spa": spa}), directory=str(folder))
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", port), handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, f"http://127.0.0.1:{srv.server_address[1]}"


if __name__ == "__main__":
    a = argparse.ArgumentParser()
    a.add_argument("folder")
    a.add_argument("--port", type=int, default=8790)
    a.add_argument("--spa", action="store_true")
    o = a.parse_args()
    srv, url = start(o.folder, o.port, o.spa)
    print("serving", o.folder, "on", url, "(spa)" if o.spa else "")
    try:
        threading.Event().wait()
    except KeyboardInterrupt:
        srv.shutdown()
