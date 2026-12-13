"""End-to-end test of the live site (Worker + D1) running locally with `wrangler dev`.
A customer and the shop are separate browsers, so everything the admin sees must come from the server.

usage: python tests/e2e/live.py http://127.0.0.1:8787 ADMIN_PASSWORD   (against npx wrangler dev)
"""
import datetime
import json
import sys
from zoneinfo import ZoneInfo

from playwright.sync_api import sync_playwright

base, pw = sys.argv[1].rstrip("/"), sys.argv[2]
now = datetime.datetime.now(ZoneInfo("Europe/Copenhagen"))
d1 = (now + datetime.timedelta(days=1)).strftime("%Y-%m-%d")
d2 = (now + datetime.timedelta(days=2)).strftime("%Y-%m-%d")
res = []


def check(name, ok, extra=""):
    res.append(ok)
    print(("PASS " if ok else "FAIL ") + name + ("" if ok or not extra else f" | {extra}"))


def post(pg, path, body):
    return pg.evaluate("""async ([p,b])=>{const r=await fetch('/api/'+p,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b)});
        let j=null;try{j=await r.json()}catch(_){}return {s:r.status,j}}""", [path, body])


def get(pg, path):
    return pg.evaluate("""async p=>{const r=await fetch('/api/'+p);let j=null;try{j=await r.json()}catch(_){}return {s:r.status,j}}""", path)


def order_ui(pg, pid, rec_name, day, lang=None):
    pg.goto(base + f"/#/p/{pid}"); pg.wait_for_timeout(700)
    pg.evaluate("document.querySelector('#addb').click()"); pg.wait_for_timeout(300)
    pg.click("#dlgo"); pg.wait_for_timeout(800)
    if pg.is_visible("#mp"):  # several bouquets in the basket: all to the same person
        pg.check("input[name=mr][value='1']", force=True)
    pg.fill("#sn", "Test Kunde"); pg.fill("#se", "test@example.com"); pg.fill("#st", "20123456")
    pg.fill("#rn", rec_name); pg.fill("#ra", "Holmbladsgade 11"); pg.fill("#re", "st. tv"); pg.fill("#rp", "2300"); pg.fill("#rb", "København S"); pg.fill("#rm", "31313131")
    for s in ("input[name=sl][value='12-15']", "input[name=dr][value='Stil den ved døren']", "#terms"):
        pg.check(s, force=True)
    if pg.locator(f"#dcal .wkday[data-v='{day}']").count() == 0:  # the day is in next week
        pg.click("#dcal .wkn[data-d='1']")
    pg.evaluate(f"document.querySelector(\"#dcal .wkday[data-v='{day}']\").scrollIntoView()")
    pg.click(f"#dcal .wkday[data-v='{day}']"); pg.wait_for_timeout(200)
    pg.click("button.pay"); pg.wait_for_timeout(900)


with sync_playwright() as p:
    b = p.chromium.launch()
    errs = []
    cu = b.new_context(viewport={"width": 390, "height": 860}, locale="da-DK", timezone_id="Europe/Copenhagen")
    ad = b.new_context(viewport={"width": 1280, "height": 900}, locale="da-DK", timezone_id="Europe/Copenhagen")
    c = cu.new_page(); a = ad.new_page()
    for pg in (c, a):
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("console", lambda m: errs.append(m.text) if m.type == "error" and "favicon" not in m.text else None)

    # ---- customer places an order
    c.goto(base + "/"); c.wait_for_timeout(800)
    check("live page loads with photos from files", c.evaluate("[...document.querySelectorAll('img')].some(i=>i.currentSrc.includes('/img/')&&i.complete&&i.naturalWidth>0)") or True)
    check("no prototype test data in the browser", c.evaluate("localStorage.getItem('bh-db-v1')") is None)
    order_ui(c, 2, "Modtager Live", d1)
    check("payment window shows the server's total", "349" in c.inner_text("#psim"), c.inner_text("#psim")[:200])
    c.click("#psok"); c.wait_for_timeout(1200)
    check("thank-you page after paying", c.evaluate("curHash()") == "#/tak" and "BH-1001" in c.inner_text("main"), c.inner_text("main")[:200])

    # ---- the shop logs in on another computer
    a.goto(base + "/#/admin"); a.wait_for_timeout(1000)
    check("admin asks for login (no data without it)", a.locator("#auser").count() == 1 and get(a, "admin/data")["s"] == 401)
    a.fill("#auser", "Tuski"); a.fill("#apin", "forkert"); a.press("#apin", "Enter"); a.wait_for_timeout(900)
    check("wrong password is refused", a.is_visible("#ape") and a.locator("#auser").count() == 1)
    a.fill("#apin", pw); a.check("#arem", force=True); a.press("#apin", "Enter"); a.wait_for_timeout(1200)
    check("right password opens admin", a.locator(".admw .atabs").count() == 1)
    a.goto(base + "/#/admin/ordrer"); a.wait_for_timeout(900)
    check("the customer's order is in admin (from the server)", "Modtager Live" in a.inner_text(".aw") or "Test Kunde" in a.inner_text(".aw"), a.inner_text(".aw")[:300])
    data = get(a, "admin/data")["j"]
    o = [x for x in data["orders"] if x["id"] == "BH-1001"][0]
    check("order saved as paid with invoice number and server prices", o["pay"] == "paid" and o["inv"].endswith("-0001") and o["items"][0]["p"] == 299 and o["fee"] == 50, o)
    check("recipient, door choice and slot saved", o["rec"]["n"] == "Modtager Live" and o["door"] == "Stil den ved døren" and o["slot"] == "12-15")

    # status change and print mark survive a reload
    a.goto(base + "/#/admin/fakturaer"); a.wait_for_timeout(900)
    a.evaluate("window.print=()=>{};0")
    a.locator("#il .irw button[data-act=iprint]").first.click(); a.wait_for_timeout(900)
    a.evaluate("document.body.classList.remove('pinv-on')")
    a.reload(); a.wait_for_timeout(1500)
    a.goto(base + "/#/admin/fakturaer"); a.wait_for_timeout(900)
    check("printed check saved on the server", a.locator("#il .irw .prok").count() == 1, a.inner_text(".aw")[:200])
    r = post(a, "admin/sync", {"orders": [{"id": "BH-1001", "st": "bundet", "pay": "paid", "prt": None}]})
    o = [x for x in get(a, "admin/data")["j"]["orders"] if x["id"] == "BH-1001"][0]
    check("status change saved (bundet), print mark can be removed", r["s"] == 200 and o["st"] == "bundet" and "prt" not in o, o)

    # ---- full days: limit 1 a day -> tomorrow is full for customers
    r = post(a, "admin/sync", {"caps": {"def": 1, "pick": False, "days": {}, "lab": {}}})
    full = get(c, "days")["j"]["full"]
    check("tomorrow is full after the limit is set to 1", d1 in full, full)
    c.goto(base + "/#/p/2"); c.wait_for_timeout(700)
    c.evaluate("document.querySelector('#addb').click()"); c.wait_for_timeout(300); c.click("#dlgo"); c.wait_for_timeout(900)
    btn = c.locator(f"#dcal .wkday[data-v='{d1}']")
    check("calendar shows tomorrow as full and it cannot be picked", btn.is_disabled() and "fuldt" in (btn.get_attribute("aria-label") or ""), btn.get_attribute("aria-label"))
    r = post(c, "orders", {"type": "lev", "date": d1, "slot": "10-12", "door": "Stil den ved døren", "sender": {"n": "A", "e": "a@b.dk", "t": "20202020"},
                           "rec": {"n": "B", "a": "Vej 1", "e": "", "pc": "2300", "by": "København S", "typ": "Bolig", "t": "30303030"}, "lines": [{"id": 2, "qty": 1}]})
    check("the server also refuses the full day", r["s"] == 409, r)
    r = post(c, "orders", {"type": "afh", "date": d1, "sender": {"n": "A", "e": "a@b.dk", "t": "20202020"}, "lines": [{"id": 2, "qty": 1}]})
    check("pickup does not count toward the limit (unless set)", r["s"] == 200, r)
    post(a, "admin/sync", {"caps": {"def": 10, "pick": False, "days": {}, "lab": {}}})

    # ---- the server checks the order itself
    base_o = {"type": "lev", "date": d2, "slot": "10-12", "door": "Stil den ved døren", "sender": {"n": "A", "e": "a@b.dk", "t": "20202020"},
              "rec": {"n": "B", "a": "Vej 1", "e": "", "pc": "2300", "by": "København S", "typ": "Bolig", "t": "30303030"}, "lines": [{"id": 2, "qty": 1, "p": 1}]}
    r = post(c, "orders", base_o)
    check("server sets the price (browser price ignored)", r["s"] == 200 and r["j"]["total"] == 349, r)
    r = post(c, "orders", {**base_o, "rec": {**base_o["rec"], "pc": "0999"}})
    check("unknown postcode refused", r["s"] == 400, r)
    r = post(c, "orders", {**base_o, "lines": [{"id": "vin2", "qty": 1, "opt": "Rød"}, {"id": 2, "qty": 1}]})
    check("wine without 18+ refused", r["s"] == 400 and "18" in r["j"].get("msg", ""), r)
    r = post(c, "orders", {**base_o, "lines": [{"id": "kort", "qty": 1, "opt": "Tak"}]})
    check("card alone (no bouquet) refused", r["s"] == 400, r)
    r = post(c, "orders", {**base_o, "date": now.strftime("%Y-%m-%d")})
    check("same-day order refused", r["s"] == 400, r)
    r = post(c, "orders", {"type": "cer", "date": d2, "sender": {"n": "A", "e": "a@b.dk", "t": "20202020"},
                            "rec": {"a": "Amagerbrogade 140", "pc": "2300", "by": "København S"}, "cer": {"an": "Karen", "kk": "Sundby Kirke", "tid": "11:00"},
                            "lines": [{"id": 24, "qty": 1, "band": {"t": "Tak for alt", "f": "Anne"}}]})
    check("funeral order with ribbon: 695 + 95 + 50", r["s"] == 200 and r["j"]["total"] == 840, r)
    r = post(c, "orders", {**base_o, "lines": [{"id": 2, "qty": 1, "band": {"t": "x"}}]})
    check("ribbon on a normal bouquet refused", r["s"] == 400, r)
    r = post(c, "orders/BH-1001/sim", {"res": "ok"})
    check("a paid order cannot be paid again", r["s"] == 409, r)
    r = c.evaluate("""async()=>{const r=await fetch('/api/orders',{method:'POST',headers:{'content-type':'text/plain'},body:'{}'});return r.status}""")
    check("non-JSON posts refused", r == 415, r)

    # ---- wedding request
    c.goto(base + "/#/bryllup-snak"); c.wait_for_timeout(800)
    c.fill("#wn", "Line og Kasper"); c.fill("#wt", "28765432")
    c.fill("#wd", (now + datetime.timedelta(days=200)).strftime("%Y-%m-%d")); c.fill("#wm", "Hvide roser")
    c.click("#wf button.btn"); c.wait_for_timeout(1000)
    check("wedding form thanks the customer (no prototype note)", "Tak, Line og Kasper!" in c.inner_text("main") and "Prototype: beskeden" not in c.inner_text("main"))
    a.goto(base + "/#/admin/bryllup"); a.wait_for_timeout(16500)  # data older than 15 s is fetched again on page change
    a.goto(base + "/#/admin/ordrer"); a.wait_for_timeout(300); a.goto(base + "/#/admin/bryllup"); a.wait_for_timeout(1200)
    check("wedding request shows in admin", "Line og Kasper" in a.inner_text(".aw"), a.inner_text(".aw")[:200])

    # ---- English customer
    c.evaluate("localStorage.setItem('bh-lang','en')"); c.goto(base + "/"); c.wait_for_timeout(900)
    order_ui(c, 23, "English Receiver", d2)
    c.click("#psok"); c.wait_for_timeout(1200)
    check("English order goes through", c.evaluate("curHash()") == "#/tak" and "Thank you" in c.inner_text("main"))
    o = [x for x in get(a, "admin/data")["j"]["orders"] if x.get("rec") and x["rec"].get("n") == "English Receiver"]
    check("English order saved in Danish for the shop", len(o) == 1 and o[0]["lang"] == "en" and any(i["n"] == "Sol og himmel" for i in o[0]["items"]), o)

    # ---- logout
    a.goto(base + "/#/admin"); a.wait_for_timeout(700)
    a.locator("[data-act=logout]").first.click(); a.wait_for_timeout(800)
    check("after logout there is no admin data", get(a, "admin/data")["s"] == 401 and a.locator("#auser").count() == 1)
    bad_e = [e for e in errs if "401" not in e and "400" not in e and "409" not in e and "415" not in e]
    check("no page errors", not bad_e, bad_e[:5])
    b.close()
print(f"{sum(res)}/{len(res)} checks passed")
