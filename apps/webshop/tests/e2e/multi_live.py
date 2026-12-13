"""Several bouquets to different people on the live site (wrangler dev): one request makes one order per delivery,
the day limits count them all, one payment pays them all, and one receipt covers them all.

usage: python tests/e2e/multi_live.py BASE_URL ADMIN_PASSWORD WRANGLER_LOG
(run wrangler dev with --config wrangler.test.jsonc --var MAIL_VIA:cloudflare, logging to WRANGLER_LOG)
"""
import datetime
import pathlib
import sys
import time
from zoneinfo import ZoneInfo

from playwright.sync_api import sync_playwright

base, pw, log = sys.argv[1].rstrip("/"), sys.argv[2], pathlib.Path(sys.argv[3])
now = datetime.datetime.now(ZoneInfo("Europe/Copenhagen"))
d5 = (now + datetime.timedelta(days=5)).strftime("%Y-%m-%d")
d6 = (now + datetime.timedelta(days=6)).strftime("%Y-%m-%d")
res = []


def check(name, ok, extra=""):
    ok = bool(ok)
    res.append(ok)
    print(("PASS " if ok else "FAIL ") + name + ("" if ok or extra == "" else f" | {extra}"))


def post(pg, path, body):
    return pg.evaluate("""async ([p,b])=>{const r=await fetch('/api/'+p,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b)});
        let j=null;try{j=await r.json()}catch(_){}return {s:r.status,j}}""", [path, body])


def get(pg, path):
    return pg.evaluate("""async p=>{const r=await fetch('/api/'+p);let j=null;try{j=await r.json()}catch(_){}return {s:r.status,j}}""", path)


def dl(name, pc, day, lines, card=None):
    return {"type": "lev", "date": day, "slot": "12-15",
            "rec": {"n": name, "a": "Testvej 1", "e": "1. th", "k": "", "pc": pc, "by": "København", "typ": "Bolig", "t": "31313131", "unk": False},
            "door": "Stil den ved døren", "note": "", "card": card, "cer": None, "lines": lines}


def logtext():
    return log.read_text(encoding="utf-8", errors="replace") if log.exists() else ""


with sync_playwright() as p:
    b = p.chromium.launch()
    shop = b.new_page(); shop.goto(base + "/")
    adm = b.new_page(); adm.goto(base + "/")
    check("admin login", post(adm, "admin/login", {"u": "Tuski", "p": pw, "keep": False})["s"] == 200)

    sender = {"n": "Mette Hansen", "e": "kunde-multi@example.com", "t": "20304050"}
    body = {"lang": "da", "sender": sender, "age": True, "deliveries": [
        dl("Anna Andersen", "2300", d5, [{"id": 1, "qty": 1, "opt": "", "band": None}, {"id": "kort", "qty": 1, "opt": "Tillykke", "band": None}], {"t": "Til Anna", "name": True}),
        dl("Bente Berg", "2500", d6, [{"id": 2, "qty": 1, "opt": "", "band": None}, {"id": "vin1", "qty": 1, "opt": "Rød", "band": None}]),
    ]}
    r = post(shop, "orders", body)
    check("two deliveries: one request, two orders", r["s"] == 200 and len(r["j"]["orders"]) == 2, r)
    o1, o2 = r["j"]["orders"]
    check("server prices each delivery with its own zone", o1["fee"] == 50 and o2["fee"] == 75 and r["j"]["total"] == o1["total"] + o2["total"], (o1, o2))
    check("first order number leads the purchase", r["j"]["id"] == o1["id"])

    before = len(logtext())
    r = post(shop, f"orders/{o1['id']}/sim", {"res": "ok"})
    check("one payment pays both, each gets an invoice number", r["s"] == 200 and len(r["j"]["invs"]) == 2 and r["j"]["invs"][0] != r["j"]["invs"][1], r)

    data = get(adm, "admin/data")["j"]
    a1 = next(x for x in data["orders"] if x["id"] == o1["id"])
    a2 = next(x for x in data["orders"] if x["id"] == o2["id"])
    check("admin sees two paid orders in one group", a1["pay"] == a2["pay"] == "paid" and a1["grp"] == a2["grp"] == o1["id"] and (a1["grpN"], a2["grpN"]) == (1, 2) and a1["grpOf"] == 2, (a1.get("grp"), a2.get("grp")))
    check("each order keeps its own recipient, day and items", a1["rec"]["n"] == "Anna Andersen" and a2["rec"]["n"] == "Bente Berg" and a1["date"] == d5 and a2["date"] == d6
          and any(i["n"] == "Håndskrevet kort" for i in a1["items"]) and any(i["n"] == "Hyggevin" for i in a2["items"]))

    end = time.time() + 8
    while time.time() < end and f"for ordre {o1['id']}, {o2['id']}" not in logtext()[before:]:
        time.sleep(0.3)
    new = logtext()[before:]
    check("one receipt covers both orders", f"Kvittering for ordre {o1['id']}, {o2['id']}" in new and new.count("send_email binding called") == 1, new[-500:])
    check("log names both orders, no e-mail address", any(f"receipt sent {o1['id']},{o2['id']}" in ln and "@" not in ln for ln in new.splitlines()))

    before = len(logtext())
    r = post(adm, f"admin/orders/{o2['id']}/receipt", {})
    check("send again from the second order sends the whole receipt", r["s"] == 200 and r["j"]["ok"], r)
    time.sleep(1.5)
    check("  ...with both orders", f"Kvittering for ordre {o1['id']}, {o2['id']}" in logtext()[before:])

    # the day limit counts every delivery in the purchase
    caps = data["caps"]; caps["days"][d5] = 1  # day 5 already has Anna's delivery
    r0 = post(adm, "admin/sync", {"orders": [], "wed": [], "caps": caps})
    body2 = {"lang": "da", "sender": sender, "age": False, "deliveries": [
        dl("Carl", "2300", d6, [{"id": 3, "qty": 1, "opt": "", "band": None}]),
        dl("Dorte", "2300", d5, [{"id": 4, "qty": 1, "opt": "", "band": None}]),
    ]}
    r = post(shop, "orders", body2)
    check("a full day in any delivery stops the purchase and names the day", r0["s"] == 200 and r["s"] == 409 and r["j"]["error"] == "full" and r["j"]["day"] == d5, (r0, r))
    caps["days"][d6] = get(adm, "admin/data")["j"]["caps"]["def"]
    caps["days"].pop(d5, None)

    # rules
    r = post(shop, "orders", {**body2, "deliveries": body2["deliveries"][:1]})
    check("one delivery in 'deliveries' is refused", r["s"] == 400)
    bad = {**body2, "deliveries": [dict(body2["deliveries"][0], type="afh"), body2["deliveries"][1]]}
    check("pickup is not allowed in several deliveries", post(shop, "orders", bad)["s"] == 400)
    wine = {"lang": "da", "sender": sender, "age": False, "deliveries": [dl("E", "2300", d6, [{"id": 5, "qty": 1}, {"id": "vin1", "qty": 1, "opt": "Rød"}]), dl("F", "2300", d6, [{"id": 6, "qty": 1}])]}
    check("wine still needs the age check", post(shop, "orders", wine)["s"] == 400)
    nob = {"lang": "da", "sender": sender, "age": True, "deliveries": [dl("G", "2300", d6, [{"id": 5, "qty": 1}]), dl("H", "2300", d6, [{"id": "kort", "qty": 1, "opt": "Tak"}])]}
    check("every delivery needs a bouquet", post(shop, "orders", nob)["s"] == 400)

    # declined payment fails the whole purchase
    r = post(shop, "orders", {"lang": "da", "sender": sender, "age": False, "deliveries": [dl("I", "2300", d6, [{"id": 7, "qty": 1}]), dl("J", "2300", d6, [{"id": 8, "qty": 1}])]})
    ids = [x["id"] for x in r["j"]["orders"]]
    post(shop, f"orders/{ids[0]}/sim", {"res": "no"})
    st = {x["id"]: x["pay"] for x in get(adm, "admin/data")["j"]["orders"] if x["id"] in ids}
    check("declined payment fails both orders", st == {ids[0]: "failed", ids[1]: "failed"}, st)
    b.close()

print(f"\n{sum(res)}/{len(res)} passed")
sys.exit(0 if all(res) else 1)
