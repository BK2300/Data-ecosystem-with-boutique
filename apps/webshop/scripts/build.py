"""Build the shop from its sources in site/.

  python scripts/build.py                      live site into public/ (with the server), closed to Google
  python scripts/build.py --launch             the same, open to Google (launch day)
  python scripts/build.py --prototype FOLDER   the same pages without the server, for a plain upload

What it makes:
  public/index.html          the shop (one page; photos and font as separate files, so phones load fast)
  public/<page>.html         every page made ahead of time with its own title, description and content,
                             so Google and link previews see the page without running JavaScript
  public/sitemap.xml         every page Google may show
  public/robots.txt          what search engines may visit, and where the sitemap is
  public/app.js, app.css     the shop's script and styles, shared by every page
  public/img/, public/fonts/ photos re-saved for the web, and the font
  public/og.jpg, public/apple-touch-icon.png   share picture and home-screen icon
  public/_headers            caching and safety headers
  src/shop.js                products, prices, zones and English names for the server (not with --prototype)

Needs Python 3.10+, Pillow and Playwright (pip install -r requirements-dev.txt; playwright install chromium).
"""
import argparse
import hashlib
import html as H
import io
import json
import pathlib
import re
import shutil
import subprocess
import sys

from PIL import Image

APP = pathlib.Path(__file__).resolve().parents[1]
sys.path.insert(0, str(APP / "scripts"))
import devserver  # noqa: E402

SITE = "https://blomsterhusetkbh.dk"
a = argparse.ArgumentParser()
a.add_argument("--launch", action="store_true", help="let Google index the site")
a.add_argument("--prototype", metavar="FOLDER", help="build without the server into FOLDER")
o = a.parse_args()
PROTO = bool(o.prototype)
pub = pathlib.Path(o.prototype).resolve() if PROTO else APP / "public"
tpl = (APP / "site/template.html").read_text(encoding="utf-8")

if pub.exists():
    shutil.rmtree(pub)
(pub / "img").mkdir(parents=True)
(pub / "fonts").mkdir()

# ---- photos: progressive jpeg, with a version tag in the address so browsers may keep them for a year
urls = {}
for p in sorted((APP / "site/images").glob("*.jpg")):
    im = Image.open(p).convert("RGB")
    b = io.BytesIO()
    im.save(b, "JPEG", quality=80, optimize=True, progressive=True)
    data = b.getvalue()
    (pub / "img" / p.name).write_bytes(data)
    urls[p.stem] = f"/img/{p.name}?v={hashlib.md5(data).hexdigest()[:8]}"
font = (APP / "site/fonts/jost-subset.ttf").read_bytes()
(pub / "fonts/jost.ttf").write_bytes(font)
fv = hashlib.md5(font).hexdigest()[:8]

# ---- the page
page = tpl
for x, y in [
    ("/*__SERVER__*/false", "false" if PROTO else "true"),
    ("/*__PATHS__*/false", "true"),
    ("/*__LAUNCHED__*/false", "true" if o.launch else "false"),
    ("/*__IMG__*/", ""),
    ("/*__IMGURL__*/", "Object.assign(IMG," + json.dumps(urls, separators=(",", ":")) + ");"),
    ('url(data:font/ttf;base64,/*__FONT__*/) format("truetype")', f'url(/fonts/jost.ttf?v={fv}) format("truetype")'),
]:
    assert page.count(x) == 1, x
    page = page.replace(x, y)
if o.launch:
    page = page.replace('<meta name="robots" content="noindex, nofollow">', '<meta name="robots" content="index, follow">', 1)
page = page.replace("<title>", f'<link rel="preload" href="/fonts/jost.ttf?v={fv}" as="font" type="font/ttf" crossorigin>\n<title>', 1)
# styles and script in files of their own: every page stays small, and browsers keep them between visits
m = re.search(r"<style>\n?(.*?)</style>", page, re.S)
(pub / "app.css").write_text(m.group(1), encoding="utf-8")
page = page[:m.start()] + f'<link rel="stylesheet" href="/app.css?v={hashlib.md5(m.group(1).encode()).hexdigest()[:8]}">' + page[m.end():]
i = page.index("<script>", page.index("<body"))
j = page.index("</script>", i)
js = page[i + len("<script>"):j]
(pub / "app.js").write_text(js, encoding="utf-8")
page = page[:i] + f'<script src="/app.js?v={hashlib.md5(js.encode()).hexdigest()[:8]}"></script>' + page[j + len("</script>"):]
(pub / "index.html").write_text(page, encoding="utf-8")

# ---- share picture and home-screen icon
subprocess.run([sys.executable, str(APP / "scripts/og_image.py"), str(pub)], check=True, stdout=subprocess.DEVNULL)

# ---- caching and safety headers. Before launch, every answer also says "not for search engines"
(pub / "_headers").write_text("""/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
""" + ("" if o.launch else "  X-Robots-Tag: noindex\n") + """/img/*
  Cache-Control: public, max-age=31536000, immutable
/app.js
  Cache-Control: public, max-age=31536000, immutable
/app.css
  Cache-Control: public, max-age=31536000, immutable
/fonts/*
  Cache-Control: public, max-age=31536000, immutable
""")

# ---- make every page ahead of time: open it in a browser, keep its title, description and content
from playwright.sync_api import sync_playwright  # noqa: E402

READ = """() => {
 const g = (q, a) => { const e = document.head.querySelector(q); return e ? e.getAttribute(a) : null };
 const ld = document.getElementById('ldp');
 return {title: document.title, desc: g('meta[name=description]', 'content'), robots: g('meta[name=robots]', 'content'),
  canon: g('link[rel=canonical]', 'href'), ogt: g('meta[property="og:title"]', 'content'), ogd: g('meta[property="og:description"]', 'content'),
  ogu: g('meta[property="og:url"]', 'content'), ogi: g('meta[property="og:image"]', 'content'),
  ld: ld ? ld.textContent : '', main: document.getElementById('m').innerHTML};
}"""

def split_body(h):
    """the page's own markup, and the script after it"""
    i = h.index("<script", h.index("<body"))
    return h[:i], h[i:]


srv, base = devserver.start(pub, spa=True)
pages, shells, links = {}, {}, {}
with sync_playwright() as pw:
    br = pw.chromium.launch()
    ctx = br.new_context(locale="da-DK", timezone_id="Europe/Copenhagen", color_scheme="dark")
    ctx.route(re.compile(r"^https?://(?!127\.0\.0\.1).*"), lambda r: r.abort())  # nothing from outside (maps)
    pg = ctx.new_page()
    errors = []
    pg.on("pageerror", lambda e: errors.append(str(e)))
    pg.goto(base + "/")
    pg.wait_for_function("document.getElementById('m').children.length > 0")
    seo_pages, app_pages = pg.evaluate("[seoPages(), appPages()]")
    # the links written into the page itself (header, footer), as real addresses
    static = sorted(set(re.findall(r'href="(#/[^"$]*)"', split_body(page)[0])))
    links = dict(zip(static, pg.evaluate("hs => hs.map(pathOf)", static)))
    for path in seo_pages + app_pages:
        pg.goto(base + path)
        pg.wait_for_function("document.getElementById('m').children.length > 0")
        pg.wait_for_timeout(60)  # let the link rewriting run
        (pages if path in seo_pages else shells)[path] = pg.evaluate(READ)
    br.close()
srv.shutdown()
assert not errors, errors


def fill(info, main=True):
    """the page with this page's head and (for real pages) its content"""
    h = page
    for x, (pat, val) in {
        "title": (r"<title>[^<]*</title>", f"<title>{H.escape(info['title'], quote=False)}</title>"),
        "desc": (r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{H.escape(info["desc"] or "")}">'),
        "robots": (r'<meta name="robots" content="[^"]*">', f'<meta name="robots" content="{H.escape(info["robots"] or "noindex")}">'),
        "canon": (r'<link rel="canonical" href="[^"]*">', f'<link rel="canonical" href="{H.escape(info["canon"])}">'),
        "ogt": (r'<meta property="og:title" content="[^"]*">', f'<meta property="og:title" content="{H.escape(info["ogt"] or "")}">'),
        "ogd": (r'<meta property="og:description" content="[^"]*">', f'<meta property="og:description" content="{H.escape(info["ogd"] or "")}">'),
        "ogu": (r'<meta property="og:url" content="[^"]*">', f'<meta property="og:url" content="{H.escape(info["ogu"] or "")}">'),
        "ogi": (r'<meta property="og:image" content="[^"]*">', f'<meta property="og:image" content="{H.escape(info["ogi"] or SITE + "/og.jpg")}">'),
    }.items():
        h, n = re.subn(pat, lambda m, v=val: v, h, count=1)
        assert n == 1, x
    if info["ogi"] and not info["ogi"].endswith("/og.jpg"):
        # a product photo is not 1200x630, and the text describes the shared picture only
        h = re.sub(r'<meta property="og:image:(width|height|alt)" content="[^"]*">\n', "", h)
    if info["ld"]:
        h = h.replace("</head>", '<script type="application/ld+json" id="ldp">' + info["ld"].replace("</", "<\\/") + "</script>\n</head>", 1)
    if main:
        assert h.count('<main id="m"></main>') == 1
        h = h.replace('<main id="m"></main>', '<main id="m">' + info["main"] + "</main>")
    return h


def with_links(h):
    """real addresses in the links written into the page (the script keeps its own #/ links)"""
    head, rest = split_body(h)
    for k, v in links.items():
        head = head.replace(f'href="{k}"', f'href="{v}"')
    return head + rest


def save(path, h):
    f = pub / ("index.html" if path == "/" else path.lstrip("/") + ".html")
    f.parent.mkdir(parents=True, exist_ok=True)
    f.write_text(with_links(h), encoding="utf-8")


for path, info in pages.items():
    save(path, fill(info))
for path, info in shells.items():  # checkout, admin and the like: no content, never for Google
    save(path, fill(dict(info, robots="noindex, nofollow"), main=False))

# ---- sitemap and robots.txt
(pub / "sitemap.xml").write_text(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + "".join(f"  <url><loc>{H.escape(SITE + p)}</loc></url>\n" for p in pages)
    + "</urlset>\n", encoding="utf-8")
(pub / "robots.txt").write_text(f"""# Blomsterhuset, {SITE}
User-agent: *
Disallow: /api/
Disallow: /admin
Disallow: /kasse
Disallow: /tak

Sitemap: {SITE}/sitemap.xml
""", encoding="utf-8")

size = round(sum(f.stat().st_size for f in pub.rglob("*") if f.is_file()) / 1024)
print(f"{'prototype' if PROTO else 'public'}: {size} KB, {len(urls)} photos, {len(pages)} pages for Google, "
      f"{len(shells)} app pages, {'OPEN to Google' if o.launch else 'closed to Google (prelaunch)'}")
if PROTO:
    sys.exit(0)

# ---- the server's copy of products, add-ons, ribbon price, delivery zones and English names
def grab(pat):
    m = re.search(pat, tpl, re.S | re.M)
    assert m, pat
    return m.group(0)


parts = [
    grab(r"^const ZONES=.*?;$"),
    grab(r"^const PNR=\{\};.*?$"),
    grab(r"^function city\(pc\)\{.*?$"),
    grab(r"^function zone\(pc\)\{\n.*?\n\}$"),
    grab(r"^const P=\[\n.*?\n\];$"),
    grab(r"^const ADD=\[\n.*?\n\];$"),
    grab(r"^const BAND_P=\d+,BANDT=\[.*?\];$"),
]
i = tpl.index("/*EN<*/") + len("/*EN<*/")
en_all = json.JSONDecoder().raw_decode(tpl[i:])[0]
names = set(re.findall(r"\bn:'([^']+)'", parts[4] + parts[5]))
for x in re.findall(r"\bo:\[([^\]]*)\]", parts[5]):
    names.update(re.findall(r"'([^']+)'", x))
en_n = {k: en_all[k] for k in sorted(names) if k in en_all}
missing = sorted(names - set(en_n))
assert not missing, f"no English name for: {missing}"
parts.append("const EN_N=" + json.dumps(en_n, ensure_ascii=False, separators=(",", ":")) + ";")
(APP / "src/shop.js").write_text(
    "/* Made by scripts/build.py from the shop page (products, add-ons, ribbon price, delivery zones, English names).\n"
    "   Do not edit by hand: change site/template.html and build again, so the shop and the server always agree on prices. */\n"
    + "\n".join(parts) + "\nexport { P, ADD, BAND_P, ZONES, PNR, EN_N, city, zone };\n", encoding="utf-8")
print("src/shop.js written")
