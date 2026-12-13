# 0004: Receipts by email through a replaceable email service

**Status:** Accepted, December 2026. On 13 December 2026 Resend was chosen: its free plan (3,000 emails a month, 100 a day) is far more than the shop needs, while Cloudflare's free plan only sends to the account's own addresses.

## Context

The terms on the site promise an order confirmation by email, and a receipt is also the shop's simplified invoice. Two services fit a Cloudflare Worker: Cloudflare Email Service, which needs the Workers Paid plan to send to any address, and Resend, which has a free plan limited to 100 emails a day.

## Decision

- The Worker sends the receipt when the payment is confirmed, in the background, in the customer's language. It doubles as the simplified invoice: shop name, address, CVR, invoice number, date, items, total and VAT.
- `src/receipt.js` builds the email; the setting `MAIL_VIA` chooses the service (`cloudflare` or `resend`). Without it, nothing is sent.
- The order is claimed in the database before sending, so a receipt is never sent twice by accident; if sending fails, it stays open, and the shop can send it again from the admin.

## Consequences

- Switching service is a setting, not a code change.
- Logs contain the order number only, never the email address.
- The privacy policy lists Cloudflare as the processor that sends emails; if Resend is chosen, the policy must name Resend.
