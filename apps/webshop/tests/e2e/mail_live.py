"""Test the receipt e-mail on the live site running locally with `wrangler dev`.

usage: python tests/e2e/mail_live.py BASE_URL ADMIN_PASSWORD cloudflare WRANGLER_LOG
       python tests/e2e/mail_live.py BASE_URL ADMIN_PASSWORD resend MOCK_CAPTURE_FILE
In "cloudflare" mode wrangler dev only writes the e-mail to its log; in "resend" mode a small mock server
stands in for Resend and saves what it gets.
"""
import datetime
import json
import pathlib
import sys
import time
from zoneinfo import ZoneInfo

from playwright.sync_api import sync_playwright

base, pw, mode, evidence = sys.argv[1].rstrip("/"), sys.argv[2], sys.argv[3], pathlib.Path(sys.argv[4])
day = (datetime.datetime.now(ZoneInfo("Europe/Copenhagen")) + datetime.timedelta(days=3)).strftime("%Y-%m-%d")
res = []


def check(name, ok, extra=""):
    ok = bool(ok)
    res.append(ok)
    print(("PASS " if ok else "FAIL ") + name + ("" if ok or not extra else f" | {extra}"))


def post(pg, path, body):
    return pg.evaluate("""async ([p,b])=>{const r=await fetch('/api/'+p,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b)});
        let j=null;try{j=await r.json()}catch(_){}return {s:r.status,j}}""", [path, body])


def get(pg, path):
    return pg.evaluate("""async p=>{const r=await fetch('/api/'+p);let j=null;try{j=await r.json()}catch(_){}return {s:r.status,j}}""", path)


def order(lang, email, card=None):
    return {"lang": lang, "type": "lev", "date": day, "slot": "12-15",
            "sender": {"n": "Mette <b>Hansen</b>", "e": email, "t": "20304050"},
            "rec": {"n": "Anna Jensen", "a": "Amagerbrogade 100", "e": "3. th.", "k": "", "pc": "2300", "by": "København S",
                    "typ": "Bolig", "t": "12345678", "unk": False},
            "door": "Stil den ved døren", "note": "", "card": card, "cer": None, "age": True,
            "lines": [{"id": 1, "qty": 1, "opt": "", "band": None}, {"id": "vin1", "qty": 1, "opt": "Rød", "band": None}]}


def evidence_text():
    return evidence.read_text(encoding="utf-8", errors="replace") if evidence.exists() else ""


def wait_for(fn, secs=8):
    end = time.time() + secs
    while time.time() < end:
        v = fn()
        if v:
            return v
        time.sleep(0.3)
    return fn()


with sync_playwright() as p:
    b = p.chromium.launch()
    shop = b.new_page()
    shop.goto(base + "/")
    before = len(evidence_text())

    # 1. a Danish order, paid: the receipt goes out by itself
    r = post(shop, "orders", order("da", "kunde1@example.com", {"t": "Tillykke <3", "name": True}))
    check("order saved", r["s"] == 200 and r["j"]["id"].startswith("BH-"), r)
    oid, total = r["j"]["id"], r["j"]["total"]
    r = post(shop, f"orders/{oid}/sim", {"res": "ok"})
    check("payment ok", r["s"] == 200 and r["j"].get("inv"), r)
    inv = r["j"]["inv"]

    if mode == "cloudflare":
        new = wait_for(lambda: f"Kvittering for ordre {oid}" in evidence_text()[before:] and evidence_text()[before:]) or ""
        check("e-mail handed to the send_email binding", "send_email binding called" in new or "send_email" in new, new[-600:])
        check("subject has the order number", f"Kvittering for ordre {oid}" in new, new[-600:])
        check("sent to the customer", "kunde1@example.com" in new)
        check("sent from the shop address", "kvittering@blomsterhusetkbh.dk" in new)
        check("log names the order, not the address, on 'receipt sent'",
              any(f"receipt sent {oid} cloudflare" in ln and "@" not in ln for ln in new.splitlines()), new[-400:])
    else:
        def mails():
            t = evidence_text()
            return [json.loads(x) for x in t.splitlines() if x.strip()]
        got = wait_for(lambda: [m for m in mails() if oid in m["body"]["subject"]])
        check("Resend got the e-mail", bool(got), evidence_text()[-400:])
        m = got[0] if got else {"body": {}, "headers": {}}
        bd, hd = m["body"], {k.lower(): v for k, v in m["headers"].items()}
        check("Resend: to and from", bd.get("to") == ["kunde1@example.com"] and bd.get("from") == "Blomsterhuset <kvittering@blomsterhusetkbh.dk>", bd.get("from"))
        check("Resend: API key and idempotency key sent", hd.get("authorization") == "Bearer test-key" and hd.get("idempotency-key", "").startswith(f"receipt/{oid}/"), hd)
        check("Resend: user-agent set", bool(hd.get("user-agent")))
        check("Resend: reply-to from MAIL_REPLY_TO", bd.get("reply_to") == "butik@example.com", bd.get("reply_to"))
        html, text = bd.get("html", ""), bd.get("text", "")
        check("receipt: invoice number and total", inv in html and inv in text and f"{total:,}".replace(",", ".") in text, text[:300])
        check("receipt: no raw tag from the customer", "<b>Hansen</b>" not in html and "Tillykke &lt;3" in html, "")
        check("receipt: reply line shown", "svare på denne e-mail" in html)
        check("receipt: links to the live site", "https://blomsterhusetkbh.dk/#/handelsbetingelser" in html)

    # 2. the admin sees when the receipt was sent
    adm = b.new_page()
    adm.goto(base + "/")
    r = post(adm, "admin/login", {"u": "Tuski", "p": pw, "keep": False})
    check("admin login", r["s"] == 200, r)
    r = get(adm, "admin/data")
    o = next((x for x in r["j"]["orders"] if x["id"] == oid), None)
    check("admin data: receipt time", o and o.get("rcpt"), o and o.get("rcpt"))

    # 3. send it again from the admin
    n0 = len(evidence_text())
    r = post(adm, f"admin/orders/{oid}/receipt", {})
    check("admin: send again", r["s"] == 200 and r["j"]["ok"] and r["j"]["via"] == mode, r)
    check("admin: new time saved", r["j"].get("at") and r["j"]["at"] != o.get("rcpt"), r)
    check("second e-mail really sent", wait_for(lambda: f"for ordre {oid}" in evidence_text()[n0:]))

    # 4. an unpaid order gets no receipt, and the customer cannot ask for one
    r = post(shop, "orders", order("en", "kunde2@example.com"))
    oid2 = r["j"]["id"]
    r = post(adm, f"admin/orders/{oid2}/receipt", {})
    check("unpaid order: no receipt", r["s"] == 409 and r["j"]["error"] == "unpaid", r)
    r = post(shop, f"admin/orders/{oid}/receipt", {})
    check("customer cannot send receipts", r["s"] == 401, r)

    # 5. an English order gets an English receipt
    n0 = len(evidence_text())
    post(shop, f"orders/{oid2}/sim", {"res": "ok"})
    new = wait_for(lambda: f"Receipt for order {oid2}" in evidence_text()[n0:] and evidence_text()[n0:])
    check("English receipt", bool(new) and f"Receipt for order {oid2}" in new, (new or "")[-300:])
    if mode == "resend":
        check("English item names", "Burgundy and blue" in new and "Hygge wine" in new, "")
    b.close()

print(f"\n{sum(res)}/{len(res)} passed")
sys.exit(0 if all(res) else 1)
