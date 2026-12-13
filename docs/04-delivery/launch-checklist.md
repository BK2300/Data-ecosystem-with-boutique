# Launch checklist

Planned launch: around 30 December 2026. Tick each line in a pull request or a copy of this file.

## Before launch

**With the shop**
- [ ] Discovery interview held; assumptions updated
- [ ] Bouquets, prices, texts and photos approved by the shop
- [x] The parents have tried the admin and are happy with it; the order sheet was the only thing missing, and it is made (A29)
- [ ] Shop email address decided and written into the terms and privacy policy (today they say "tilføjes")
- [x] Cancellation rule decided and written into the terms (A27)
- [ ] Open points in the terms decided: return of wine, the amount marked "beløb tilføjes"
- [x] Euroflorist agreement: the shop decided it does not need to be read before launch (A28)

**In the code** (`apps/webshop/site/template.html`, then build)
- [ ] Remove the prototype banner ("Denne side er en prototype og modtager ikke ordrer endnu."). **Only when Baki says the final version is ready**
- [ ] Remove "Prototype." in the footer and the prototype notes on the thank-you pages
- [ ] MobilePay connected; `PROTOTYPE` removed from `wrangler.jsonc`, so the test payment window is off
- [x] Email service chosen: Resend ([ADR 0004](../03-architecture/adr/0004-receipts-by-email.md)); `MAIL_VIA` is `"resend"`
- [ ] Domain verified in Resend and `RESEND_API_KEY` set ([deployment.md](deployment.md), step 4); a test receipt received
- [ ] `MAIL_REPLY_TO` set to the shop's email address, when it is decided
- [ ] `python scripts/build.py --launch`, all tests green ([testing.md](testing.md)), commit and push

**On Cloudflare**
- [ ] Migrations `0002_receipts.sql` and `0003_groups.sql` run; `ADMIN_PASSWORD` set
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
