"""Several bouquets to different people, the order sheet and the print button. Runs on the one-file preview or on a
served prototype folder.

usage: python tests/ui/multi.py PREVIEW_HTML_OR_URL
"""
import datetime
import os
import sys
from zoneinfo import ZoneInfo

from playwright.sync_api import sync_playwright

html = sys.argv[1]
url = html.rstrip("/") + "/" if html.startswith("http") else "file://" + os.path.abspath(html)
now = datetime.datetime.now(ZoneInfo("Europe/Copenhagen"))
d1 = (now + datetime.timedelta(days=1)).strftime("%Y-%m-%d")
d2 = (now + datetime.timedelta(days=2)).strftime("%Y-%m-%d")
res = []


def check(name, ok, extra=""):
    ok = bool(ok)
    res.append(ok)
    print(("PASS " if ok else "FAIL ") + name + ("" if ok or extra == "" else f" | {extra}"))


errs = []
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_context(viewport={"width": 1280, "height": 900}, locale="da-DK", timezone_id="Europe/Copenhagen").new_page()
    pg.on("pageerror", lambda e: errs.append(str(e)))

    def chk(sel, on=True):
        pg.eval_on_selector(sel, "e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        (pg.check if on else pg.uncheck)(sel, force=True)

    def add(pid):
        pg.goto(url + f"#/p/{pid}"); pg.wait_for_timeout(400)
        pg.click("#addb"); pg.wait_for_timeout(300)
        pg.keyboard.press("Escape"); pg.wait_for_timeout(200)

    def fill_delivery(name, street, pc, day, slot, card=""):
        pg.fill("#rn", name); pg.fill("#ra", street); pg.fill("#re", "2. th"); pg.fill("#rp", pc)
        pg.fill("#rm", "31313131")
        chk(f"input[name=sl][value='{slot}']"); chk("input[name=dr][value='Stil den ved døren']")
        if pg.locator(f"#dcal .wkday[data-v='{day}']").count() == 0:
            pg.click("#dcal .wkn[data-d='1']")
        pg.click(f"#dcal .wkday[data-v='{day}']")
        if card:
            chk("#kc"); pg.fill("#kt", card)

    pg.goto(url); pg.evaluate("localStorage.clear()")
    # one bouquet: no question
    add(2)
    pg.goto(url + "#/kasse"); pg.wait_for_timeout(500)
    check("one bouquet: no question about who gets it", not pg.is_visible("#mp"))
    chk("#ru")
    check("unknown recipient number: clear warning that delivery can be hard", pg.is_visible("#w1") and "Vi gør vores bedste" in pg.inner_text("#w1"))
    chk("#ru", False)

    # two different bouquets and a handwritten card
    add(1)
    pg.goto(url + "#/gaver"); pg.wait_for_timeout(400)
    pg.click(".acard[data-a=kort]"); pg.wait_for_timeout(300)
    pg.click(".seg[data-o='Tillykke']"); pg.click("#aok"); pg.wait_for_timeout(300)
    pg.keyboard.press("Escape")
    pg.goto(url + "#/kasse"); pg.wait_for_timeout(600)
    check("two bouquets: the question is shown before the recipient", pg.is_visible("#mp") and not pg.is_visible("#mtabs"))
    chk("input[name=md][value=afh]")
    check("pickup: no question", not pg.is_visible("#mp"))
    chk("input[name=md][value=lev]")
    chk("input[name=mr][value='n']")
    check("different people: one tab per bouquet", pg.is_visible("#mtabs") and pg.locator("#mtl .mtab").count() == 2, pg.locator("#mtl .mtab").count())
    check("the card can be moved to another bouquet", pg.locator("#mtal select").count() == 1)
    check("legends name the bouquet", "til buket 1" in pg.inner_text("#rlg") and "Buket 1 af 2" in pg.inner_text("#mth"), (pg.inner_text("#rlg"), pg.inner_text("#mth")))

    pg.fill("#sn", "Mette Hansen"); pg.fill("#se", "mette@example.dk"); pg.fill("#st", "20123456")
    fill_delivery("Anna Andersen", "Amagerbrogade 100", "2300", d1, "10-12", "Til Anna")
    check("bouquet 1 marked as filled in", "Udfyldt" in pg.inner_text("#mtl .mtab:nth-child(1)"), pg.inner_text("#mtl"))
    pg.click("#mtl .mtab:nth-child(2)"); pg.wait_for_timeout(300)
    check("bouquet 2 starts empty", pg.input_value("#rn") == "" and not pg.is_checked("#kc"), pg.input_value("#rn"))
    fill_delivery("Bente Berg", "Toftegårds Allé 5", "2500", d2, "15-18")
    pg.click("#mtl .mtab:nth-child(1)"); pg.wait_for_timeout(300)
    check("back to bouquet 1: its own answers are kept", pg.input_value("#rn") == "Anna Andersen" and pg.input_value("#kt") == "Til Anna"
          and pg.is_checked("input[name=sl][value='10-12']") and pg.get_attribute("#dcal .wkday.on", "data-v") == d1, pg.input_value("#rn"))
    summ = pg.inner_text("#sm")
    check("summary lists both deliveries and both delivery fees", "Anna Andersen" in summ and "Bente Berg" in summ and "50 kr." in summ and "75 kr." in summ, summ)
    total = pg.inner_text("#tt")
    pg.select_option("#mtal select", "1"); pg.wait_for_timeout(200)
    check("moving the card keeps the total", pg.inner_text("#tt") == total, (total, pg.inner_text("#tt")))

    # missing answer on bouquet 2 is found
    pg.click("#mtl .mtab:nth-child(2)"); pg.wait_for_timeout(200)
    pg.fill("#rn", "")
    pg.click("#mtl .mtab:nth-child(1)"); pg.wait_for_timeout(200)
    chk("#terms")
    pg.click("button.pay"); pg.wait_for_timeout(600)
    check("pay with a missing name on bouquet 2: switches to bouquet 2 and marks it", "til buket 2" in pg.inner_text("#rlg") and pg.locator("#rn.bad").count() == 1,
          (pg.inner_text("#rlg"), pg.locator("#f .err").count()))
    pg.fill("#rn", "Bente Berg")
    pg.click("button.pay"); pg.wait_for_timeout(500)
    check("payment window shows the total for both", pg.evaluate("document.querySelector('#psim').open") and total.replace(" kr.", "") in pg.inner_text("#psim"), pg.inner_text("#psim") if pg.is_visible("#psim") else "-")
    pg.click("#psok"); pg.wait_for_timeout(700)
    rc = pg.inner_text("main")
    check("thank-you page: both order numbers and both recipients", "Dine ordrenumre er" in rc and "Anna Andersen" in rc and "Bente Berg" in rc and "buket 2 af 2" in rc.lower(), rc[:500])
    ids = pg.evaluate("JSON.parse(localStorage.getItem('bh-last')).parts.map(x=>x.no)")
    check("two orders were made", len(ids) == 2 and ids[0] != ids[1], ids)

    # admin: two orders, each with its own sheet
    pg.goto(url + "#/admin"); pg.wait_for_timeout(400)
    pg.fill("#auser", "Tuski"); pg.fill("#apin", "1234"); pg.press("#apin", "Enter"); pg.wait_for_timeout(500)
    o = pg.evaluate(f"(()=>{{const d=JSON.parse(localStorage.getItem('bh-db')||'null')||DB;return d.orders.filter(x=>x.grp=='{ids[0]}').map(x=>[x.id,x.grpN,x.grpOf,x.pay,x.inv,x.rec.n,x.fee,x.items.map(i=>i.n).join('+')])}})()")
    check("both orders paid, each with an invoice number, in the same group", len(o) == 2 and all(x[3] == "paid" and x[4] for x in o), o)
    check("the card went with bouquet 2", "Håndskrevet kort" in o[1][7] and "Håndskrevet kort" not in o[0][7], o)
    pg.evaluate(f"openOrder('{ids[0]}')"); pg.wait_for_timeout(300)
    dlg = pg.inner_text("#odl")
    check("order details: says it is bouquet 1 of 2 and links to the other order", "buket 1 af 2" in dlg.lower() and ids[1] in dlg, dlg[:300])
    pg.evaluate("window.__pc=0;window.print=()=>{window.__pc++;window.__pinv=document.querySelector('#pinv .os')?document.querySelector('#pinv').textContent:''};0")
    pg.click("#odl button[data-act=iprint]"); pg.wait_for_timeout(800)
    printed = pg.evaluate("window.__pinv") or ""
    check("Print in the order details prints that order's sheet", pg.evaluate("window.__pc") == 1 and "Anna Andersen" in printed and "Bente Berg" not in printed, printed[:200])
    check("printed sheet has the bouquet photo, slips and invoice number", pg.locator("#pinv .os-img img").count() == 1 and pg.locator("#pinv .os-slip").count() == 2 and o[0][4] in printed)
    pg.evaluate("document.body.classList.remove('pinv-on')")
    pg.keyboard.press("Escape")
    pg.goto(url + f"#/admin/faktura/{o[1][4]}"); pg.wait_for_timeout(500)
    sh = pg.inner_text(".os")
    check("sheet for bouquet 2: its own recipient, zone 2 fee and the card", "Bente Berg" in sh and "75,00 DKK" in sh and "Håndskrevet kort" in sh and "Samme bestilling" in sh, sh[:400])
    check("no 'Begivenhed', product number or discount on the sheet", "Begivenhed" not in sh and "Produktkode" not in sh and "Rabat" not in sh)
    w = pg.evaluate("[document.querySelector('.oswrap').clientWidth, document.querySelector('.os').getBoundingClientRect().width]")
    check("sheet fits the page on a computer", w[1] <= w[0] + 1, w)
    pg.set_viewport_size({"width": 360, "height": 800}); pg.wait_for_timeout(300)
    check("sheet fits a phone (shrunk, no sideways scrolling)", pg.evaluate("document.documentElement.scrollWidth") <= 360)
    pg.set_viewport_size({"width": 1280, "height": 900})
    pg.emulate_media(media="print")
    pg.pdf(path="/tmp/multi_sheet.pdf", format="A4", margin={"top": "10mm", "bottom": "10mm", "left": "10mm", "right": "10mm"}, print_background=True)
    pg.emulate_media(media="screen")

    # English shop: the tabs are translated
    pg.goto(url + "#/"); pg.wait_for_timeout(300)
    add(3); add(4)
    pg.goto(url + "#/kasse"); pg.wait_for_timeout(500)
    pg.click(".hr .lang button[data-lang=en]"); pg.wait_for_timeout(400)
    chk("input[name=mr][value='n']"); pg.wait_for_timeout(300)
    check("English: question and tabs translated", "Who are the bouquets for?" in pg.inner_text("#mp") and pg.inner_text("#mth").startswith("Bouquet 1 of 2"), (pg.inner_text("#mp")[:60], pg.inner_text("#mth")))
    pg.click(".hr .lang button[data-lang=da]"); pg.wait_for_timeout(300)
    b.close()

check("no page errors", not errs, errs[:3])
print(f"\n{sum(res)}/{len(res)} passed")
sys.exit(0 if all(res) else 1)
