"""The picture shown when a link to the shop is shared (1200x630) and the home-screen icon (180x180).

usage: python scripts/og_image.py OUT_FOLDER"""
import pathlib
import sys

from PIL import Image, ImageDraw, ImageFont

APP = pathlib.Path(__file__).resolve().parents[1]
out = pathlib.Path(sys.argv[1])
out.mkdir(parents=True, exist_ok=True)
GREEN, CREAM, BROWN, MUT = (18, 38, 29), (244, 239, 229), (201, 160, 115), (192, 211, 200)


def font(size, weight):
    f = ImageFont.truetype(str(APP / "site/fonts/jost-subset.ttf"), size)
    f.set_variation_by_axes([weight])
    return f


def spaced(d, xy, text, f, fill, track):
    """text with letter spacing, like the logo on the page"""
    x, y = xy
    for ch in text:
        d.text((x, y), ch, font=f, fill=fill)
        x += d.textlength(ch, font=f) + track
    return x


# ---------- share picture: photo on the left, name and promise on the right
W, H = 1200, 630
im = Image.new("RGB", (W, H), GREEN)
ph = Image.open(APP / "site/images/buket-bordeaux.jpg").convert("RGB")   # 1000x1250
pw = 504
ph = ph.resize((pw, round(ph.height * pw / ph.width)), Image.LANCZOS)
top = max(0, (ph.height - H) // 2)
im.paste(ph.crop((0, top, pw, top + H)), (0, 0))
d = ImageDraw.Draw(im)
x0 = pw + 64
d.line([(x0, 150), (x0 + 46, 150)], fill=BROWN, width=2)
spaced(d, (x0, 176), "BLOMSTERHUSET", font(46, 300), CREAM, 9)
spaced(d, (x0 + 2, 240), "KØBENHAVN", font(20, 500), BROWN, 11)
d.text((x0, 312), "Friske buketter,", font=font(44, 300), fill=CREAM)
d.text((x0, 364), "bundet i hånden", font=font(44, 300), fill=CREAM)
d.text((x0, 444), "Levering fra i morgen eller afhentning", font=font(24, 400), fill=MUT)
d.text((x0, 478), "Holmbladsgade 11 · Amagerbro", font=font(24, 400), fill=MUT)
im.save(out / "og.jpg", "JPEG", quality=86, optimize=True, progressive=True)

# ---------- home-screen icon: the sprig from the page's tab icon, drawn by the browser for smooth lines
from playwright.sync_api import sync_playwright
SVG = """<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='180' height='180'><rect width='32' height='32' fill='#0b1813'/>
<g transform='translate(16 16) scale(.72) translate(-16 -16)' fill='none' stroke='#c9a073' stroke-width='1.6' stroke-linecap='round'>
<path d='M16 27C15 20 17 12 16 5'/><path d='M16 22c-5-1-8-4-8-8 5 0 8 3 8 8zM16 16c5-1 8-4 8-8-5 0-8 3-8 8z'/></g></svg>"""
with sync_playwright() as pw:
    b = pw.chromium.launch(); pg = b.new_page(viewport={"width": 180, "height": 180})
    pg.set_content("<html><body style='margin:0'>" + SVG + "</body></html>")
    pg.screenshot(path=str(out / "apple-touch-icon.png"), clip={"x": 0, "y": 0, "width": 180, "height": 180})
    b.close()
print("ok")
