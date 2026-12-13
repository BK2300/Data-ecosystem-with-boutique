# Data model

**Status:** as built, December 2026. Source of truth: [`apps/webshop/migrations/`](../../apps/webshop/migrations).

## Tables

### orders

One row per order, from checkout until it is deleted.

| Column | Meaning | Personal data |
| --- | --- | --- |
| `id` | Order number, `BH-1001` and up | |
| `created_at`, `paid_at` | When the order was made and paid (UTC) | |
| `lang` | `da` or `en`: language of the checkout and the receipt | |
| `pay` | `pending`, `paid`, `failed` or `refunded` | |
| `mp_ref` | MobilePay reference (when MobilePay is connected) | |
| `status` | The shop's work status: `ny`, `bundet`, `ude`, `leveret`, `hentet` | |
| `type` | `lev` delivery, `afh` pickup, `cer` delivery to a funeral | |
| `day`, `slot` | Delivery or pickup day, and time slot (`10-12`, `12-15`, `15-18`) | |
| `sender_name`, `sender_email`, `sender_phone` | The customer | Yes |
| `items` | JSON: the lines as the server priced them | |
| `fee`, `zone`, `total` | Delivery fee, zone and total in kroner, worked out by the server | |
| `recipient` | JSON: name, address, floor, doorbell, phone, type of place | Yes |
| `door`, `note` | What to do if nobody opens; a note for the driver | Possibly |
| `card` | JSON: the card text and whether the sender's name is on it | Possibly |
| `ceremony` | JSON: the deceased's name, church or chapel, time | Yes |
| `invoice_no` | Invoice number `YYYY-NNNN`, given when the payment is confirmed | |
| `printed_at` | When the shop printed the invoice | |
| `receipt_at` | When the receipt email was sent (empty: not sent) | |
| `wiped_at` | When the recipient details were deleted | |
| `grp`, `grp_n`, `grp_of` | Several bouquets to different people: the first order number of the purchase, this order's place in it and how many orders it has. Empty for a normal order | |

### weddings

Requests for a wedding consultation: `names`, `phone`, `wedding_day`, `message`, `sms_first` (text before calling), `status` (`ny`, `ringet`, `aftalt`, `slut`). Contains personal data.

### settings

Key-value pairs. `caps` holds the daily delivery limits: a default, per-day overrides, labels such as "Lukket for flere ordrer", and whether pickups count. Failed admin logins are counted here for 15 minutes.

### counters

`order` (the last order number) and `invoice-YYYY` (the last invoice number of each year), so numbers never repeat.

## Retention

Deletion runs every night at 03:17 UTC (`cleanup` in `src/worker.js`) and follows the privacy policy on the site.

| Data | Kept for | Why |
| --- | --- | --- |
| Recipient, card text, ribbon text, funeral details, door choice, note | 12 months after the delivery day | Needed to deliver and to handle complaints; not needed after that |
| Orders that were never paid | 30 days | Only kept to explain failed payments |
| Paid orders and invoices | Until 5 years after the end of the financial year | Danish bookkeeping act |
| Wedding requests | 12 months after the wedding | Only used to plan the wedding |
| Failed login counts | 15 minutes, and cleared every night | Protection against password guessing |

## Rules for future data

- New sources (portal orders, payments, search figures) join on the order number or the day, never on a customer's name.
- Analytics tables contain no names, addresses, phone numbers or card text. Customers are counted, not identified.
- Anything that adds personal data needs an update of the privacy policy and of this document first.
