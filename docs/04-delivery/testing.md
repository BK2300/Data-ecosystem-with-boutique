# Testing

All tests drive a real browser (Playwright with Chromium) or the real Worker (`wrangler dev` with a local D1 database), so they test what a customer and the shop actually see. Commands are run from `apps/webshop`.

## Test suites

| Suite | What it covers | Runs against | Command |
| --- | --- | --- | --- |
| `tests/ui/flow.py` | The order flow: basket, checkout rules, calendar, payment answers, confirmation, admin, invoices and printing, English, themes | One-file preview, or a built prototype folder served by `scripts/devserver.py` | `python tests/ui/flow.py ../../out/preview.html` |
| `tests/ui/multi.py` | Several bouquets to different people: the question, one tab per bouquet, answers kept per bouquet, cards moved, missing answers found, one payment, two orders; the order sheet and the Print button; English | One-file preview, or a served prototype folder | `python tests/ui/multi.py ../../out/preview.html` |
| `tests/ui/sheet_fit.py` | The printed order sheet always fits one A4 page: normal orders at full size, the longest texts the server accepts, nine and thirty lines in one order, funeral orders; lines that do not fit are counted on the sheet | One-file preview, or a served prototype folder | `python tests/ui/sheet_fit.py ../../out/preview.html` |
| `tests/ui/qa2.py` | Layout at 8 widths (320 to 1440 px): no sideways scrolling, nothing covering content, tap targets big enough, menus fit | One-file preview | `python tests/ui/qa2.py ../../out/preview.html [--dark] [--en]` |
| `tests/ui/sandbox.py` | The preview still works inside a sandboxed frame (as in a chat preview) | One-file preview | `python tests/ui/sandbox.py ../../out/preview.html` |
| `tests/seo_check.py` | Sitemap, robots, a file per page, unique titles and descriptions, canonical addresses, structured data, real addresses in a browser, old `#/` links, back button | Any built folder | `python tests/seo_check.py public` |
| `tests/e2e/live.py` | The server: orders priced by the server, day limits, payment, admin login and data, invoices, wedding requests, English orders, logout | `npx wrangler dev` | `python tests/e2e/live.py http://127.0.0.1:8787 TEST_PASSWORD` |
| `tests/e2e/multi_live.py` | The server side of several deliveries: one order each, prices per zone, day limits counted across the purchase, one payment, one receipt, rules (no pickup, wine age, a bouquet in each) | `wrangler dev` with `MAIL_VIA` set | `python tests/e2e/multi_live.py http://127.0.0.1:8787 TEST_PASSWORD wrangler.log` |
| `tests/e2e/mail_live.py` | Receipts: sent once after payment, resend from the admin, not for unpaid orders, English receipts, Resend headers and escaping | `wrangler dev` with `MAIL_VIA` set | see below |
| `tests/receipt_samples.mjs` | Renders sample receipts to look at | Node.js | `node tests/receipt_samples.mjs ../../out/mail` |

### Receipts against both email services

```bash
# Cloudflare Email Service: wrangler saves the emails locally instead of sending them
npx wrangler dev --config wrangler.test.jsonc --var MAIL_VIA:cloudflare > wrangler.log
python tests/e2e/mail_live.py http://127.0.0.1:8787 TEST_PASSWORD cloudflare wrangler.log

# Resend: a small stand-in server records what the Worker sends
python tests/e2e/mock_resend.py 8799 capture.jsonl &
npx wrangler dev --config wrangler.test.jsonc --var MAIL_VIA:resend --var RESEND_API_KEY:test-key \
  --var RESEND_URL:http://127.0.0.1:8799/emails --var MAIL_REPLY_TO:butik@example.com
python tests/e2e/mail_live.py http://127.0.0.1:8787 TEST_PASSWORD resend capture.jsonl
```

`wrangler.test.jsonc` is `wrangler.jsonc` plus the email binding and a test route for the nightly job. It is for local tests only.

## Latest results (13 December 2026)

| Suite | Result |
| --- | --- |
| `flow.py` on the one-file preview | 162/162 |
| `flow.py` on the prototype folder, served without a fallback (the plain-upload case) | 162/162 |
| `multi.py` on the one-file preview and on the served prototype folder | 27/27 each |
| `sheet_fit.py` on the one-file preview | 26/26 |
| `qa2.py` light theme | 1012/1012 |
| `qa2.py` dark theme | 1012/1012 |
| `qa2.py` English | 1012/1012 |
| `seo_check.py` on `public/` (prelaunch) and the prototype folder | 16/16 each |
| `live.py` | 31/31 |
| `multi_live.py` | 17/17 |
| `mail_live.py` with Resend (the stand-in server) | 20/20 |
| `mail_live.py` with Cloudflare Email Service (12 December) | 15/15 |

Tested in Chromium only. Before launch, the parents should also try the shop and the admin on their own phones.
