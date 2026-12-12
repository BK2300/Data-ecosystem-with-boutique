# 0002: MobilePay as the only payment method in version 1

**Status:** Accepted, December 2026

## Context

Most customers are private Danes who already use MobilePay. The owner wants to avoid payment providers that take a large share of online sales (assumption A10). Card payments add a provider, fees and more checkout steps.

## Decision

Version 1 accepts MobilePay only. Until the MobilePay integration is built, the prototype uses a test payment window (`/api/orders/{id}/sim`), which is switched off by removing the `PROTOTYPE` setting. Business customers keep paying by invoice, as today.

## Consequences

- A short, familiar checkout for the main customer group.
- Customers without MobilePay (for example abroad) must call the shop. Revisit after launch.
- The MobilePay agreement's limit (assumption A11) must be confirmed before launch.
- The order is only marked as paid when the payment provider confirms it, never by the browser.
