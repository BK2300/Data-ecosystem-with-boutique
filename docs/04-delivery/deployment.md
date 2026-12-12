# Deployment

How the webshop runs on Cloudflare. The Worker is called `blomsterhuset`; the name must stay the same, because the domain and the database are attached to it.

## 1. Database (once)

The D1 database `blomsterhuset_faktura` exists; its id is in `apps/webshop/wrangler.jsonc`. Run each file in `apps/webshop/migrations/` once, in order, in the database's **Console** in the Cloudflare dashboard:

| File | What it does | Done |
| --- | --- | --- |
| `0001_start.sql` | Tables for orders, wedding requests, settings and counters | Yes (December 2026) |
| `0002_receipts.sql` | Adds `receipt_at` (when the receipt was sent) | Must be run before the server version goes live |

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

Choose one (see [ADR 0004](../03-architecture/adr/0004-receipts-by-email.md)):

- **Cloudflare Email Service** (needs the Workers Paid plan). Add the domain for email sending in the dashboard and add the DNS records it asks for. In `wrangler.jsonc`, remove the `//` before `"send_email"` and set `MAIL_VIA` to `"cloudflare"`.
- **Resend** (free plan: 100 emails a day). Add the domain in Resend and copy its DNS records into Cloudflare DNS, add the secret `RESEND_API_KEY`, and set `MAIL_VIA` to `"resend"`. Update the privacy policy to name Resend.

Test by placing an order and checking the receipt and the "Kvittering sendt" line in the admin.

## 5. Domain

- `blomsterhusetkbh.dk` and `www.blomsterhusetkbh.dk` are attached to the Worker as custom domains (December 2026). The domain is registered at GoDaddy with Cloudflare's nameservers.
- Add a **Redirect Rule** so `www` goes to `https://blomsterhusetkbh.dk` with a permanent redirect; every page's canonical address is the version without `www`.
- After launch, turn off the `workers.dev` address under **Settings → Domains & Routes**, so the shop only exists at its own domain.
