"""Build the one-file preview: the whole shop in a single HTML file, with the photos and the font inside it.
It opens from a disk or a chat without a server, so it uses #/ addresses and keeps everything in the browser.

usage: python scripts/build_preview.py OUT_HTML
"""
import base64
import json
import pathlib
import sys

APP = pathlib.Path(__file__).resolve().parents[1]
out = pathlib.Path(sys.argv[1])
tpl = (APP / "site/template.html").read_text(encoding="utf-8")
assert "/*__IMG__*/" in tpl and "/*__FONT__*/" in tpl, "placeholders missing in the template"

font = base64.b64encode((APP / "site/fonts/jost-subset.ttf").read_bytes()).decode()
imgs = {p.stem: base64.b64encode(p.read_bytes()).decode() for p in sorted((APP / "site/images").glob("*.jpg"))}
body = ",".join(f"{json.dumps(k)}:{json.dumps(v)}" for k, v in imgs.items())
html = tpl.replace("/*__FONT__*/", font).replace("/*__IMG__*/", body)

out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(html, encoding="utf-8")
print(out, round(len(html) / 1024), "KB,", len(imgs), "photos")
