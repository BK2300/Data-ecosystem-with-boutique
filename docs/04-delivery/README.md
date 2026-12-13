# Phase 4: Delivery

The webshop at **blomsterhusetkbh.dk**: what is built, how it is deployed, tested and launched. How to build and change the code is in the [webshop README](../../apps/webshop/README.md).

| Document | Content |
| --- | --- |
| [deployment.md](deployment.md) | Cloudflare setup: database, GitHub connection, secrets, email, domain |
| [launch-checklist.md](launch-checklist.md) | Everything to do before, on and after launch day |
| [testing.md](testing.md) | The test suites, how to run them and the latest results |

## What is built (December 2026)

**For customers**
- Bouquets, wedding and funeral flowers, cards and wine; collections for occasions, seasons and holidays.
- Checkout without an account: delivery, pickup or delivery to a funeral; week calendar with full days blocked; delivery fee by postcode zone; card text and funeral ribbon.
- Several bouquets to different people in one purchase: each bouquet gets its own recipient, day and card, and becomes its own order, paid together.
- Danish and English, light and dark theme (follows the phone), large and clear text for older customers.
- Receipt by email in the customer's language, also the simplified invoice.
- Real page addresses, pages made ahead of time, sitemap, structured data and share previews for Google and social media.

**For the shop (admin, Danish)**
- Today's work list with status per order (new, made, out, delivered or picked up).
- All orders with search and filters; order details; refund; send the receipt again.
- Driving list per day; daily delivery limits with days that can be closed; wedding requests.
- Order sheet to print, laid out like the portal's order sheet the shop knows, with two slips at the bottom that go with the bouquet. It is also the shop's copy of the invoice: numbering per year, CVR and VAT, and a "printed" mark. Print from the order or from the invoice list. It always fits one A4 page: long texts make the text slightly smaller, and if an order has too many lines the last ones are left out with a note to see the order in the admin.

**Behind the scenes**
- Prices and limits checked on the server; admin login with a signed cookie and lockout after failed attempts.
- Automatic deletion of personal data (see the [data model](../03-architecture/02-data-model.md)).

## Status

The prototype is live on Cloudflare as a plain upload (no server). The full version with the server and database is tested locally and goes live when the repository is connected to Cloudflare (see [deployment.md](deployment.md)). Launch is planned around 30 December 2026.
