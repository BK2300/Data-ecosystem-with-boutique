# Architecture decision records

One file per decision that is expensive to change. Each record says what the situation was, what was decided, and what it costs. A decision is never edited afterwards; if it changes, a new record replaces it and the old one is marked "Superseded".

| No. | Decision | Status |
| --- | --- | --- |
| [0001](0001-cloudflare-workers-and-d1.md) | Cloudflare Workers, static assets and D1 as the platform | Accepted |
| [0002](0002-mobilepay-only-in-v1.md) | MobilePay as the only payment method in version 1 | Accepted |
| [0003](0003-prerendered-pages-and-real-addresses.md) | One shop page, with real addresses and pages made ahead of time | Accepted |
| [0004](0004-receipts-by-email.md) | Receipts by email through a replaceable email service | Accepted |
| [0005](0005-data-minimisation-and-deletion.md) | Collect little and delete automatically | Accepted |
| [0006](0006-repository-structure.md) | One repository with numbered documentation phases and apps | Accepted |
| [0007](0007-one-order-per-delivery.md) | Several bouquets to different people: one order per delivery, one payment | Accepted |
