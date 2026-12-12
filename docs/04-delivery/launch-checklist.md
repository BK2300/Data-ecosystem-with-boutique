# Launch checklist

Planned launch: around 30 December 2026. Tick each line in a pull request or a copy of this file.

## Before launch

**With the shop**
- [ ] Discovery interview held; assumptions updated
- [ ] Bouquets, prices, texts and photos approved by the shop
- [ ] The parents have tried the admin on their own phone and computer: see an order, print an invoice, close a day
- [ ] Shop email address decided and written into the terms and privacy policy (today they say "tilføjes")
- [ ] Open points in the terms decided: cancellation rule, return of wine, the amount marked "beløb tilføjes"
- [ ] Euroflorist agreement read (rules about moving customers to the shop's own site)

**In the code** (`apps/webshop/site/template.html`, then build)
- [ ] Remove the prototype banner ("Denne side er en prototype og modtager ikke ordrer endnu.")
- [ ] Remove "Prototype." in the footer and the prototype notes on the thank-you pages
- [ ] MobilePay connected; `PROTOTYPE` removed from `wrangler.jsonc`, so the test payment window is off
- [ ] Email service chosen and switched on ([deployment.md](deployment.md), step 4); a test receipt received
- [ ] `python scripts/build.py --launch`, all tests green ([testing.md](testing.md)), commit and push

**On Cloudflare**
- [ ] Migration `0002_receipts.sql` run; `ADMIN_PASSWORD` set
- [ ] Repository connected ([deployment.md](deployment.md), step 2); the deploy succeeded

## Launch day

- [ ] https://blomsterhusetkbh.dk opens with a valid certificate; `www` redirects to it
- [ ] `/robots.txt` and `/sitemap.xml` open; the page source of a product page says `index, follow`
- [ ] A real order end to end: payment, receipt, the order in the admin, refund
- [ ] Google Search Console: add the domain (verify with a DNS record in Cloudflare), submit `https://blomsterhusetkbh.dk/sitemap.xml`, request indexing of the front page
- [ ] Google Business Profile: website link set to https://blomsterhusetkbh.dk
- [ ] `workers.dev` address turned off

## First month

- [ ] Card with web address and QR code in every bouquet the shop delivers itself
- [ ] Sign with QR code at the counter; ask happy customers for a review
- [ ] Same name, address and phone on Apple Maps, Bing Places, Krak and De Gule Sider
- [ ] First Search Console review: which searches show the shop, and which pages get clicks
- [ ] Valentinsdag: Google post and a check of the `/valentinsdag` page two to three weeks before
