# 0005: Collect little and delete automatically

**Status:** Accepted, December 2026

## Context

Orders contain personal data about two people: the customer and the recipient, and for funerals also the deceased. The shop must keep invoices for five years under the Danish bookkeeping act, but has no reason to keep a recipient's address after the delivery.

## Decision

- No customer accounts, no tracking, no advertising cookies.
- A nightly job deletes recipient and card details 12 months after delivery, unpaid orders after 30 days, wedding requests 12 months after the wedding, and all orders five years after the end of the financial year. Details in the [data model](../02-data-model.md).
- Future analytics use no names, addresses, phone numbers or card text.

## Consequences

- Less data to protect and a short, honest privacy policy.
- Some analysis (for example repeat customers over many years) is not possible by design.
