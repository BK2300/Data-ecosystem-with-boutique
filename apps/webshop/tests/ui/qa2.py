"""Layout checks for v2: no sideways scrolling, footer trees never over content, tabs fit on phones,
tap targets big enough, sticky buy bar on phones, text-size button.

usage: python tests/ui/qa2.py PREVIEW_HTML [--dark] [--en]
"""
import os
import sys

from playwright.sync_api import sync_playwright

url = "file://" + os.path.abspath(sys.argv[1])
EN = "--en" in sys.argv  # run everything with the English texts
DARK = "--dark" in sys.argv  # phone set to dark mode
res, errs = [], []


def check(name, cond, extra=""):
    res.append(bool(cond))
    if not cond:
        print("FAIL " + name + (" | " + str(extra) if extra != "" else ""))


import datetime as _dt
ADM_INV = f"#/admin/faktura/{_dt.date.today().year}-0005"
ROUTES = ["#/", "#/handelsbetingelser", "#/privatliv", "#/admin", "#/admin/ordrer", "#/admin/levering", "#/admin/bryllup", "#/admin/fakturaer", "#/admin/koreliste/", ADM_INV, "#/bryllup-snak", "#/p/8", "#/gaver", "#/faq", "#/populaere", "#/kaerlighed", "#/hojtider", "#/saeson", "#/vinter", "#/om", "#/erhverv", "#/buketter", "#/bryllup", "#/baare", "#/p/1", "#/p/12", "#/p/10", "#/kasse"]
WIDTHS = [320, 360, 390, 414, 768, 1024, 1100, 1440]

OVERLAP_JS = """() => {
  const fel = document.querySelector('.fedge');
  if (!fel.offsetParent && getComputedStyle(fel.parentElement).display === 'none') return [-1, 'footer hidden'];
  const fe = fel.getBoundingClientRect();
  let worst = -1e9, who = '';
  for (const el of document.querySelectorAll('main *')) {
    const cs = getComputedStyle(el);
    if (cs.position === 'absolute' || cs.position === 'fixed' || el.closest('.hero') ) continue;
    const d = el.closest('details'); if (d && !d.open && !el.closest('summary') && el !== d) continue;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    if (r.bottom - fe.top > worst) { worst = r.bottom - fe.top; who = el.tagName + '.' + el.className; }
  }
  return [worst, who];
}"""

with sync_playwright() as p:
    b = p.chromium.launch()
    for w in WIDTHS:
        mobile = w < 700
        # reduced motion: no page-in slide or reveal offset, so positions are final positions
        ctx = b.new_context(color_scheme="dark" if DARK else "light", viewport={"width": w, "height": 860}, is_mobile=mobile, has_touch=mobile,
                            locale="da-DK", timezone_id="Europe/Copenhagen", reduced_motion="reduce")
        if EN:
            ctx.add_init_script("try{localStorage.setItem('bh-lang','en')}catch(_){}")
        pg = ctx.new_page()
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
        pg.goto(url + "#/p/2")
        pg.wait_for_timeout(500)
        pg.evaluate("sessionStorage.setItem('bh-adm','1')")
        pg.evaluate("document.querySelector('#addb').click()")
        pg.wait_for_timeout(200)
        pg.evaluate("document.querySelector('#dl').close()")
        for ts in (0, 2):
            pg.evaluate(f"localStorage.setItem('bh-ts','{ts}')")
            pg.evaluate(f"setTS({ts})")
            for r in ROUTES:
                pg.evaluate(f"location.hash='{r}'")
                pg.wait_for_timeout(250)
                sw = pg.evaluate("document.documentElement.scrollWidth")
                check(f"no sideways scroll w={w} ts={ts} {r}", sw <= w, sw)
                worst, who = pg.evaluate(OVERLAP_JS)
                check(f"footer trees below content w={w} ts={ts} {r}", worst <= 0.5, (worst, who))
            pg.evaluate("location.hash='#/'")
            pg.wait_for_timeout(200)
            fit = pg.evaluate("(()=>{const n=document.querySelector('#tabs');return [n.scrollWidth,n.clientWidth]})()")
            check(f"menu bar fits w={w} ts={ts}", fit[0] <= fit[1] + 1, fit)
            vis = pg.evaluate("[...document.querySelectorAll('#tabs .t1')].filter(a=>a.offsetParent).map(a=>a.textContent.trim())")
            hw = pg.evaluate("[document.querySelector('header.top').getBoundingClientRect().width, innerWidth]")
            check(f"header spans the full width w={w}", abs(hw[0]-hw[1]) < 20, hw)
            ch = pg.evaluate("getComputedStyle(document.querySelector('.hero .chips')).columnGap")
            check(f"hero chips keep their spacing w={w}", ch == "24px", ch)
            if w <= 1080:
                check(f"Menu + 2 shortcuts on small screens w={w}", len(vis) == 3 and vis[0] == "Menu", vis)
                pg.click("#mbtn")
                pg.wait_for_timeout(450)
                check(f"drawer opens w={w}", pg.evaluate("document.querySelector('#drw').open"))
                pg.click("#drw details:first-of-type summary")
                pg.wait_for_timeout(200)
                pg.click("#drw a[href$='/kaerlighed']")
                pg.wait_for_timeout(400)
                check(f"drawer link routes and closes w={w}", pg.inner_text("h1") == ("Love bouquets" if EN else "Kærlighedsbuketter") and not pg.evaluate("document.querySelector('#drw').open"), pg.inner_text("h1"))
            else:
                check(f"8 menu items on wide screens w={w}", len(vis) == 8 and vis[-1] == ("Gifts and cards" if EN else "Gaver og kort"), vis)
                pg.hover("#tabs .t1[data-k=saeson]")
                pg.wait_for_timeout(500)
                check(f"season dropdown shows 4 seasons on hover w={w}", pg.locator("#tabs .seas a").evaluate_all("e=>e.filter(x=>x.getBoundingClientRect().height>0&&getComputedStyle(x.closest('.mm')).visibility=='visible').length") == 4)
                pg.click("#tabs .seas a[href$='/vinter']")
                pg.wait_for_timeout(500)
                check(f"dropdown link routes and closes w={w}", pg.inner_text("h1") == ("Winter bouquets" if EN else "Vinterbuketter") and pg.evaluate("getComputedStyle(document.querySelector('#tabs .seas').closest('.mm')).visibility") == "hidden", pg.inner_text("h1"))
                pg.mouse.move(5, 600)
        # tap targets on phones
        if mobile:
            pg.evaluate("setTS(0)")
            small = []
            for r, sel in (("#/", "header a, header button, #tabs a, .btn, .pick"),
                           ("#/buketter", ".card .go2, .card, .subnav a"),
                           ("#/p/1", ".sizes label, .acc summary, .th button, #bb button"),
                           ("#/kasse", ".q button, .opt label, .ch, .pay, .panel input[type=text]:not(.vh), .panel select, .wkday, .wkn"),
                           ("#/admin", ".adayh button, .oc button, .aact a, .atabs a, .abr a, .abr button"),
                           ("#/admin/levering", ".capset button, .ca button, .hchips button, .sdf input, .sdf .btn"),
                           ("#/admin/ordrer", ".orow, #aq, #af")):
                pg.evaluate(f"location.hash='{r}'")
                pg.wait_for_timeout(250)
                small += pg.evaluate(f"""[...document.querySelectorAll('{sel}')].filter(e=>e.offsetParent)
                    .map(e=>{{const b=e.getBoundingClientRect();return [e.tagName+'.'+(e.className||e.id),Math.round(b.width),Math.round(b.height)]}})
                    .filter(x=>x[1]<44||x[2]<44)""")
            check(f"tap targets >= 44px w={w}", not small, small[:6])
            # buy bar
            pg.evaluate("location.hash='#/p/1'")
            pg.wait_for_timeout(300)
            check(f"buy bar visible on product page w={w}", pg.is_visible("#bb"))
            before = pg.inner_text("#cc")
            pg.click("#bba")
            pg.wait_for_timeout(250)
            check(f"buy bar adds to cart w={w}", pg.evaluate("document.querySelector('#dl').open") and pg.inner_text("#cc") != before)
            pg.evaluate("document.querySelector('#dl').close()")
            pg.evaluate("location.hash='#/buketter'")
            pg.wait_for_timeout(250)
            check(f"buy bar hidden off product page w={w}", not pg.is_visible("#bb"))
        else:
            pg.evaluate("location.hash='#/p/1'")
            pg.wait_for_timeout(300)
            check(f"no buy bar on wide screens w={w}", not pg.is_visible("#bb") or w <= 900)
        ctx.close()

    b.close()

print("page errors:", errs if errs else "none")
print(f"{sum(res)}/{len(res)} layout checks passed")
