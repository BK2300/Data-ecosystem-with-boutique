"""The printed order sheet always fits one A4 page: normal orders at full size, the longest texts the server accepts,
many lines in one order, and funeral orders. Runs on the one-file preview or on a served prototype folder.

usage: python tests/ui/sheet_fit.py PREVIEW_HTML_OR_URL
"""
import os
import sys

from playwright.sync_api import sync_playwright

html = sys.argv[1]
url = html.rstrip("/") + "/" if html.startswith("http") else "file://" + os.path.abspath(html)
res = []


def check(name, ok, extra=""):
    ok = bool(ok)
    res.append(ok)
    print(("PASS " if ok else "FAIL ") + name + ("" if ok or extra == "" else f" | {extra}"))


def long(n, w):
    """A text of exactly n characters made of a repeated word (the server's maximum lengths are used below)."""
    return (" ".join([w] * 200))[:n]


one = [{"n": "Bordeaux og blå", "s": "", "q": 1, "p": 349}]
nine = [{"n": "Bordeaux og blå", "s": "", "q": 2, "p": 698}, {"n": "Pastel", "s": "", "q": 1, "p": 349},
        {"n": "Hvid morgen", "s": "", "q": 1, "p": 299}, {"n": "Håndskrevet kort", "s": "tillykke", "q": 2, "p": 70},
        {"n": "Sidste hilsen-kort", "s": "", "q": 1, "p": 35}, {"n": "Hyggevin", "s": "rød", "q": 1, "p": 99},
        {"n": "Hyggevin", "s": "hvid", "q": 1, "p": 99}, {"n": "Festvin", "s": "bobler", "q": 1, "p": 199},
        {"n": "Luksusvin", "s": "rosé", "q": 1, "p": 299}]
rec_ok = {"n": "Anna Andersen", "a": "Amagerbrogade 100", "e": "2. th", "k": "", "pc": "2300", "by": "København S",
          "typ": "Bolig", "t": "31313131", "unk": False}
rec_max = {"n": long(100, "Annemette Christensen"), "a": long(150, "Amagerbrogade"), "e": long(60, "3. sal th"),
           "k": long(60, "Christensen"), "pc": "2300", "by": "København S", "typ": "Bolig", "t": "31313131", "unk": False}
cases = {
    "normal order": dict(type="lev", card={"t": "Tillykke med dagen", "name": True}, note="", door="Stil den ved døren",
                         rec=rec_ok, items=one),
    "longest texts": dict(type="lev", card={"t": long(200, "tusind tak"), "name": True}, note=long(200, "ring på hos naboen"),
                          door="Tag den med tilbage til butikken", rec=rec_max, items=one),
    "nine lines": dict(type="lev", card={"t": "Hej", "name": False}, note="", door="Stil den ved døren", rec=rec_ok, items=nine),
    "longest texts and nine lines": dict(type="lev", card={"t": long(200, "tusind tak"), "name": True},
                                         note=long(200, "ring på hos naboen"), door="Stil den ved døren", rec=rec_max, items=nine),
    "thirty lines": dict(type="lev", card=None, note="", door="Stil den ved døren", rec=rec_ok,
                         items=[{"n": "Hyggevin", "s": "rød", "q": 1, "p": 99}] * 29 + one),
    "funeral, longest texts": dict(type="cer", cer={"an": long(100, "Karl Johan Andersen"), "kk": long(120, "Sankt Andreas Kirke"), "tid": "11:00"},
                                   card={"t": long(200, "vi savner dig"), "name": True}, note="", door="",
                                   rec={"n": "", "a": long(150, "Kirkevej"), "e": "", "k": "", "pc": "2500", "by": "Valby",
                                        "typ": "Kirke eller kapel", "t": "", "unk": False},
                                   items=[{"n": "Hjerte af røde roser", "s": 'Bånd: "' + long(80, "hvil i fred") + '", fra ' + long(80, "Familien Hansen"), "q": 1, "p": 1044}]),
}

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(url)
    pg.wait_for_timeout(500)
    for name, c in cases.items():
        o = {"id": "BH-9001", "ts": "2026-12-12T10:00:00Z", "pay": "paid", "paidAt": "2026-12-12T10:01:00Z", "st": "ny",
             "date": "2026-12-16", "slot": "10-12" if c["type"] == "lev" else "", "fee": 50, "zone": 1, "inv": "2026-0099",
             "sender": {"n": long(80, "Mette Hansen"), "e": "mette.hansen.med.en.meget.lang.adresse@example-firma.dk", "t": "20304050"}, **c}
        r = pg.evaluate("""o=>{const d=document.createElement('div');d.style.cssText='position:absolute;left:0;top:0';
            d.innerHTML=sheetDoc(o);document.body.appendChild(d);const os=d.querySelector('.os');fitSheet(os);
            const rows=[...os.querySelectorAll('.os-lines tbody tr:not(.os-more)')];
            const lines=os.querySelector('.os-lines').getBoundingClientRect();
            const r={fits:os.scrollHeight<=os.clientHeight+1,font:parseFloat(os.style.fontSize||'9.6'),
              more:(os.querySelector('.os-more')||{}).textContent||'',shown:rows.length,
              rowsInside:rows.every(x=>x.getBoundingClientRect().bottom<=lines.bottom+1),
              slips:os.querySelectorAll('.os-slip').length};d.remove();return r}""", o)
        check(f"{name}: one A4 page", r["fits"], r)
        check(f"{name}: every shown line is visible", r["rowsInside"], r)
        n = len(c["items"])
        if r["more"]:
            check(f"{name}: lines left out are counted", r["more"].startswith(f"+ {n - r['shown']} linje"), r["more"])
        else:
            check(f"{name}: all {n} lines shown", r["shown"] == n, r)
        if name == "normal order":
            check("normal order: full text size", r["font"] == 9.6, r["font"])
        check(f"{name}: text size not below 6.8 pt", r["font"] >= 6.8, r["font"])
    check("no page errors", not errs, errs[:2])
    b.close()

print(f"{sum(res)}/{len(res)} passed")
sys.exit(0 if all(res) else 1)
