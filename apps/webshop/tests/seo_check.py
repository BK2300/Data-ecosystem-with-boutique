"""Checks what search engines and link previews get from a built site: every page in the sitemap exists, has its own
title, description, canonical address and content, the robots rules are right, product facts parse, and the
addresses work in a browser (links, back button, old #/ links).

usage: python tests/seo_check.py BUILT_FOLDER [--launched]
"""
import json
import pathlib
import re
import sys

from playwright.sync_api import sync_playwright

APP = pathlib.Path(__file__).resolve().parents[1]
sys.path.insert(0, str(APP / "scripts"))
import devserver  # noqa: E402

pub = pathlib.Path(sys.argv[1])
LAUNCHED = "--launched" in sys.argv
SITE = "https://blomsterhusetkbh.dk"
res = []


def check(name, ok, extra=""):
    res.append(bool(ok))
    print(("PASS " if ok else "FAIL ") + name + ("" if ok or extra == "" else f" | {extra}"))


def file_for(url):
    p = url[len(SITE):]
    return pub / ("index.html" if p == "/" else p.lstrip("/") + ".html")


def meta(h, pat):
    m = re.search(pat, h)
    return m.group(1) if m else None


# ---- files
robots = (pub / "robots.txt").read_text()
check("robots.txt points to the sitemap and keeps checkout and admin out",
      f"Sitemap: {SITE}/sitemap.xml" in robots and all(f"Disallow: {x}" in robots for x in ("/api/", "/admin", "/kasse")))
urls = re.findall(r"<loc>([^<]+)</loc>", (pub / "sitemap.xml").read_text())
check("sitemap lists the shop's pages", len(urls) > 30 and urls[0] == SITE + "/" and len(set(urls)) == len(urls), len(urls))
titles, descs, bad = {}, {}, []
for u in urls:
    f = file_for(u)
    if not f.exists():
        bad.append((u, "no file")); continue
    h = f.read_text(encoding="utf-8")
    head = h.split("</head>")[0]
    t = meta(head, r"<title>([^<]*)</title>")
    d = meta(head, r'<meta name="description" content="([^"]*)">')
    c = meta(head, r'<link rel="canonical" href="([^"]*)">')
    r = meta(head, r'<meta name="robots" content="([^"]*)">')
    m = re.search(r'<main id="m">(.*?)</main>', h, re.S)
    main = m.group(1) if m else ""
    body = h.split("<body", 1)[1].split("<script", 1)[0]
    if c != u: bad.append((u, "canonical", c))
    if not d or not 50 <= len(d) <= 165: bad.append((u, "description length", len(d or "")))
    if r != ("index, follow" if LAUNCHED else "noindex, nofollow"): bad.append((u, "robots", r))
    if "<h1" not in main: bad.append((u, "no h1 in the content"))
    if 'href="#/' in body: bad.append((u, "#/ link in the markup"))
    if meta(head, r'<meta property="og:url" content="([^"]*)">') != u: bad.append((u, "og:url"))
    titles.setdefault(t, []).append(u); descs.setdefault(d, []).append(u)
    for ld in re.findall(r'<script type="application/ld\+json"[^>]*>(.*?)</script>', head, re.S):
        try:
            data = json.loads(ld.replace("<\\/", "</"))
        except ValueError:
            bad.append((u, "JSON-LD does not parse")); continue
        items = data if isinstance(data, list) else [data]
        for it in items:
            if it.get("@type") == "Product" and not (it["offers"]["price"] and it["offers"]["priceCurrency"] == "DKK" and it.get("image")):
                bad.append((u, "product facts incomplete"))
check("every sitemap page: own file, canonical, description, robots, h1, real links, valid facts", not bad, bad[:5])
dup_t = {t: v for t, v in titles.items() if len(v) > 1}
dup_d = {d: v for d, v in descs.items() if len(v) > 1}
check("every page has its own title", not dup_t, list(dup_t.items())[:3])
check("every page has its own description", not dup_d, list(dup_d.items())[:3])
prod = [u for u in urls if "/p/" in u]
check("product pages have names in the address", prod and all(re.search(r"/p/\d+/[a-z0-9-]+$", u) for u in prod), prod[:3])
ph = file_for(prod[0]).read_text(encoding="utf-8")
check("product page: Product and breadcrumb facts, product photo for sharing",
      '"@type":"Product"' in ph and '"@type":"BreadcrumbList"' in ph and re.search(r'og:image" content="https://blomsterhusetkbh.dk/img/', ph))
for p in ("kasse", "tak", "admin", "admin/ordrer"):
    h = (pub / f"{p}.html").read_text(encoding="utf-8")
    if 'content="noindex, nofollow"' not in h or f"{SITE}/{p}" in robots:
        bad.append(p)
check("checkout, thank-you and admin pages exist and say noindex", all(
    'content="noindex, nofollow"' in (pub / f"{p}.html").read_text(encoding="utf-8") for p in ("kasse", "tak", "admin", "admin/ordrer")))
hdr = (pub / "_headers").read_text()
check("prelaunch: every answer says noindex" if not LAUNCHED else "launched: no noindex header", ("X-Robots-Tag: noindex" in hdr) != LAUNCHED)

# ---- in a browser, served like a plain upload (no fallback): the hard case
srv, base = devserver.start(pub, spa=False)
with sync_playwright() as pw:
    b = pw.chromium.launch()
    ctx = b.new_context(locale="da-DK")
    ctx.route(re.compile(r"^https?://(?!127\.0\.0\.1).*"), lambda r: r.abort())
    pg = ctx.new_page()
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(base + "/baarebuketter"); pg.wait_for_timeout(500)
    check("a page opened directly shows its own content", "Bårebuketter" in pg.inner_text("h1") and pg.title().startswith("Bårebuketter"), pg.title())
    first = pg.locator("main a[href^='/p/']").first
    href = first.get_attribute("href")
    first.click(); pg.wait_for_timeout(500)
    check("clicking a bouquet changes the address and the title, without reloading",
          pg.evaluate("location.pathname") == href and pg.evaluate("document.querySelector('link[rel=canonical]').href") == SITE + href
          and "kr. |" in pg.title(), (pg.evaluate("location.pathname"), pg.title()))
    pg.go_back(); pg.wait_for_timeout(500)
    check("back button returns to the list", pg.evaluate("location.pathname") == "/baarebuketter" and "Bårebuketter" in pg.inner_text("h1"))
    pg.goto(base + "/#/baare"); pg.wait_for_timeout(500)
    check("old #/ link moves to the real address", pg.evaluate("location.pathname") == "/baarebuketter" and pg.evaluate("location.hash") == "")
    pg.goto(base + "/p/1/bordeaux-og-blaa"); pg.wait_for_timeout(500)
    pg.click(".hr .lang button[data-lang=en]"); pg.wait_for_timeout(400)
    check("English on a real address: same address, English title", pg.evaluate("location.pathname") == "/p/1/bordeaux-og-blaa"
          and pg.title().startswith("Burgundy and blue"), pg.title())
    pg.click(".hr .lang button[data-lang=da]"); pg.wait_for_timeout(300)
    pg.goto(base + "/kasse"); pg.wait_for_timeout(400)
    check("checkout opened directly works and is noindex", pg.locator("main").count() == 1
          and pg.evaluate("document.querySelector('meta[name=robots]').content").startswith("noindex"))
    check("no page errors", not errs, errs[:3])
    b.close()
srv.shutdown()
print(f"\n{sum(res)}/{len(res)} passed")
sys.exit(0 if all(res) else 1)
