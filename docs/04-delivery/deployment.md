# Deployment

How the webshop runs on Cloudflare. The Worker is called `blomsterhuset`; the name must stay the same, because the domain and the database are attached to it.

## 1. Database (once)

The D1 database `blomsterhuset_faktura` exists; its id is in `apps/webshop/wrangler.jsonc`. Run each file in `apps/webshop/migrations/` once, in order, in the database's **Console** in the Cloudflare dashboard:

| File | What it does | Done |
| --- | --- | --- |
| `0001_start.sql` | Tables for orders, wedding requests, settings and counters | Yes (December 2026) |
| `0002_receipts.sql` | Adds `receipt_at` (when the receipt was sent) | Must be run before the server version goes live |
| `0003_groups.sql` | Adds `grp`, `grp_n`, `grp_of` (several bouquets to different people) | Must be run before the server version goes live |

## 2. Connect the repository (once)

In the Cloudflare dashboard: **Workers & Pages → blomsterhuset → Settings → Build**, connect the GitHub repository, then set:

| Setting | Value |
| --- | --- |
| Root directory | `apps/webshop` |
| Build command | (empty: `public/` is built and committed) |
| Deploy command | `npx wrangler deploy` |
| Build watch paths | include `apps/webshop/*` |

From then on every push to the main branch that changes `apps/webshop` deploys the shop. Connecting replaces the current plain upload with the full version (server and database).

## 3. Secrets and settings

Under **Settings → Variables and Secrets**:

| Name | Type | Value |
| --- | --- | --- |
| `ADMIN_PASSWORD` | Secret | The shop's admin password. Never in the repository |
| `RESEND_API_KEY` | Secret | Only if Resend sends the receipts |

Plain settings are in `wrangler.jsonc` (`vars`): `PROTOTYPE` (remove when MobilePay is connected), `ADMIN_USER`, `SITE_URL`, `MAIL_VIA`, `MAIL_FROM`, `MAIL_REPLY_TO`.

## 4. Receipts by email

Resend sends the receipts (chosen 13 December 2026, see [ADR 0004](../03-architecture/adr/0004-receipts-by-email.md)). `MAIL_VIA` is already `"resend"` in `wrangler.jsonc`, and the privacy policy names Resend.

1. Create a free account on [resend.com](https://resend.com).
2. **Domains → Add domain:** `blomsterhusetkbh.dk`. Choose **Sign in to Cloudflare**, and Resend adds its DNS records by itself. (Or copy the records by hand into Cloudflare under **DNS → Records**.) Then click **Verify DNS Records** and wait until the domain says *Verified*.
3. **API Keys → Create API key:** name it `blomsterhuset`, give it sending access for `blomsterhusetkbh.dk` only, and copy the key. Resend shows it only once.
4. In Cloudflare: **Workers & Pages → blomsterhuset → Settings → Variables and Secrets → Add**, type *Secret*, name `RESEND_API_KEY`, and paste the key.
5. When the shop's email address is decided, put it in `MAIL_REPLY_TO` in `wrangler.jsonc`, so customers can answer the receipt.

Test by placing an order with your own email address and checking the receipt (also in the spam folder) and the "Kvittering sendt" line in the admin. If the line is missing, the error is in **Workers & Pages → blomsterhuset → Logs**, and the receipt can be sent again from the order in the admin.

The other option is Cloudflare Email Service. Its free plan only sends to the account's own verified addresses, so it needs the Workers Paid plan to send to customers. To switch, remove the `//` before `"send_email"` in `wrangler.jsonc`, set `MAIL_VIA` to `"cloudflare"`, and change the privacy policy back.

## 5. Domain

- `blomsterhusetkbh.dk` and `www.blomsterhusetkbh.dk` are attached to the Worker as custom domains (December 2026). The domain is registered at GoDaddy with Cloudflare's nameservers.
- Add a **Redirect Rule** so `www` goes to `https://blomsterhusetkbh.dk` with a permanent redirect; every page's canonical address is the version without `www`.
- After launch, turn off the `workers.dev` address under **Settings → Domains & Routes**, so the shop only exists at its own domain.
