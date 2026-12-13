# Business process model

**Status:** December 2026. The as-is model is built from what we know before the discovery interview (assumptions A1-A26 in [kendte-indsigter.md](../01-discovery/kendte-indsigter.md)). The to-be models show the webshop as built. All models are checked again after the interview.

## Why model the processes

The webshop changes how work moves through the shop, not only where orders come from. The models answer three questions:

1. **Where is value lost today?** Which steps in the portal flow cost money, time or failed deliveries.
2. **What changes with the webshop, and who does what?** Which steps the system takes over, and which stay with people in the shop.
3. **What becomes data?** Every event in a process is a moment the system can record. That list is the starting point for the order data, dashboards and forecasts in the later phases of the roadmap.

## Method

- **Notation:** BPMN 2.0, the standard notation for business processes (OMG, also ISO/IEC 19510). The models are BPMN 2.0 XML files, so they open in any modelling tool. How to read the symbols: [bpmn/README.md](bpmn/README.md).
- **Levels:** level 0 is the process landscape, level 1 shows one order from start to end, level 2 shows the detail of one part.
- **As-is and to-be:** BP-01 shows the portal order today. BP-02 to BP-05 show the direct order through the webshop.
- **Choices:** the customer, the portal, MobilePay and the email service are separate pools, because the shop does not control their work. In BP-03 the customer gets their own steps, because the checkout is where the customer does the work. Inside Blomsterhuset, the lanes follow the work and not named people: who does what is a question for the interview (question 2).
- **Quality:** every model passes the recommended rules of bpmnlint (`npm run lint` in [tools/bpmn](../../tools/bpmn)), and the pictures are drawn from the files with bpmn-js, so the two cannot disagree.

## Process landscape (level 0)

![Process landscape](bpmn/process-landscape.svg)

| Model | Name | Level | Covers |
| --- | --- | --- | --- |
| [BP-01](bpmn/bp-01-portal-order-as-is.bpmn) | Portal order (as-is) | 1 | C2-C4 today |
| [BP-02](bpmn/bp-02-direct-order-to-be.bpmn) | Direct order (to-be) | 1 | C2-C4 with the webshop |
| [BP-03](bpmn/bp-03-order-and-pay-online.bpmn) | Order and pay online | 2 | C2, C5 (receipt), S1, S3 |
| [BP-04](bpmn/bp-04-prepare-and-deliver.bpmn) | Prepare and deliver | 2 | C3, C4 |
| [BP-05](bpmn/bp-05-cancel-and-refund.bpmn) | Cancel and refund | 2 | C5, S1 |

Not modelled yet: being found on Google (covered by the [search strategy](../02-strategy/03-search-and-customer-acquisition.md)), planning bouquets, prices and capacity, buying flowers, and the nightly deletion of personal data (covered by the [data model](02-data-model.md)).

## BP-01 Portal order (as-is)

![BP-01 Portal order, as-is](bpmn/bp-01-portal-order-as-is.svg)

The customer orders and pays on the portal. The portal sends the order to a local florist and waits for a confirmation. If none comes in time, the order goes to another florist (A8). The shop confirms at once, prints the portal's order sheet, binds the bouquet in the morning (A3) and drives it out in the time slot.

| Pain point | Source | What it costs |
| --- | --- | --- |
| About 30 % of the order value stays with the portal | A6 | Margin on most online orders |
| The order must be confirmed at once, also while customers are in the shop | A8 | Interruptions; lost orders when nobody answers in time |
| Customers often type the address, floor or phone number wrong | A7 | Extra calls; failed or late deliveries |
| The customer remembers the portal, not the shop | [Business case](../02-strategy/01-business-case.md) | Customers who come back order through the portal again |

## BP-02 Direct order (to-be, end to end)

![BP-02 Direct order, to-be](bpmn/bp-02-direct-order-to-be.svg)

The customer orders and pays on blomsterhusetkbh.dk (detail in BP-03). If the payment is not approved within 20 minutes, the order expires and the place on the day is free again. When it is paid, the customer gets one receipt for the whole purchase. In the evening the shop goes through the new orders and prints one sheet per delivery. On the delivery day the bouquets are bound and delivered or handed over (detail in BP-04).

| Today (BP-01) | With the webshop | Sources |
| --- | --- | --- |
| The portal keeps about 30 % | The order comes straight to the shop; only the payment fee is left | A6, A10, ADR 0002 |
| Confirm at once | Paid orders wait in the admin until the evening; no confirmation step | A8, A20 |
| Delivery details often wrong | Every field is checked; the postcode sets the zone and the price; the customer is warned when the recipient's phone number is unknown | A7, A14, A25 |
| One portal sheet per order | One order and one sheet per recipient, so the slips follow each bouquet; one sheet when several bouquets go to one person | A21, A23, A24, ADR 0007 |
| Too many orders on peak days | A daily limit; full days are closed in the checkout | A4, A16 |
| The portal owns the order data | The orders are in the shop's own database | ADR 0001 |

## BP-03 Order and pay online

![BP-03 Order and pay online](bpmn/bp-03-order-and-pay-online.svg)

| Business rule | Where in the model | Where in the code | Source |
| --- | --- | --- | --- |
| With two or more bouquets for delivery, the checkout asks if they go to one person or several, before the recipient details | Customer, first choice | `site/template.html` (checkout) | A23, ADR 0007 |
| If the recipient's phone number is unknown, the customer sees a warning that the delivery may fail | Customer, second choice | `site/template.html` (checkout) | A25 |
| Prices, zone and every field are worked out and checked on the server | Webshop, first task | `src/worker.js`, `src/shop.js` | Architecture principle 4 |
| The day limit is counted across all deliveries in the purchase; a full day is refused | Webshop, "Room on the day?" | `src/worker.js` | A16 |
| One order per delivery, one payment and one receipt for the purchase | Webshop, save and receipt | `src/worker.js`, `src/receipt.js` | ADR 0007 |
| An unpaid order holds its place for 20 minutes | Timer on "Wait for the answer" | `PEND_MIN` in `src/worker.js` | |
| Each paid order gets its own invoice number | Webshop, "Mark as paid" | `src/worker.js` | |

## BP-04 Prepare and deliver

![BP-04 Prepare and deliver](bpmn/bp-04-prepare-and-deliver.svg)

The model follows the statuses in the admin: **ny** (new), **bundet** (bound), **ude** (out for delivery), **leveret** (delivered), and **hentet** (picked up) for pickup orders. The order sheet always fits one A4 page and has two slips at the bottom that go with the bouquet. Funeral bouquets follow the delivery path, to the church or chapel before the ceremony.

## BP-05 Cancel and refund

![BP-05 Cancel and refund](bpmn/bp-05-cancel-and-refund.svg)

The customer calls the shop, as the receipt tells them to. The rule was decided on 13 December 2026 (A27, terms section 9): a customer who calls the day before at the latest gets the money back, and for bridal bouquets the deadline is 2 days before. Later than that, the shop decides, and a refund is not guaranteed. In the admin, "Cancel the order and refund" marks the order as refunded. When MobilePay is connected, the webshop will ask MobilePay to pay the money back; until then it is done by hand in MobilePay.

## Gaps found while modelling

| No. | Gap | Model | Next step | When |
| --- | --- | --- | --- | --- |
| G1 | The shop gets no notice when an order comes in | BP-02 | One summary email to the shop in the evening would fit A20. Ask interview question 26 first | Phase 5 |
| G2 | Pickup orders have no slip with the customer's name | BP-04 | Add a pickup slip with name, order number and day | Small change in the webshop |
| G3 | No status for "taken back", and no step for a second delivery try | BP-04 | Ask interview question 9, then add the status and the step | After the interview |
| G4 | One payment covers the whole purchase, but refunds are made per delivery | BP-05 | When MobilePay is connected, check that one payment can be refunded in parts | Phase 5 |
| G5 | No credit note when a paid order is refunded | BP-05 | Part of the invoice rules that were put on hold | With the invoice rules |
| G6 | The cancellation rule was not decided | BP-05 | Decided 13 December 2026 (A27) and written into the terms | Done |
| G7 | Portal, phone and counter orders are not in the same order book | BP-01, landscape | Register them in the admin | Phase 6 |
| G8 | A test payment window instead of MobilePay | BP-03 | Connect MobilePay | Phase 5 |
| G9 | Status changes and refunds are saved without a time | Data, below | Save every status change as an event with a time | Before phase 7 |

## From process to data

Each event in the models is a moment the webshop can record. This table shows what is recorded today and what it can answer. It is the input for the dashboard in phase 7 of the [roadmap](03-roadmap.md).

| Event | Model | Recorded today | Can answer |
| --- | --- | --- | --- |
| Order saved | BP-03 | `orders.created_at` | Orders per day and hour; demand before peak days |
| Paid | BP-03 | `orders.paid_at`, `pay = 'paid'` | Share of checkouts that end in a payment |
| Declined | BP-03 | `pay = 'failed'` (no time) | How often payments are declined |
| Expired | BP-03 | Still `pending` after 20 minutes (worked out, not saved) | How often customers leave during payment |
| Invoice number given | BP-03 | `orders.invoice_no` | Invoices per year, numbering without gaps |
| Receipt sent | BP-03 | `orders.receipt_at` | Receipts that were not sent |
| Order sheet printed | BP-04 | `orders.printed_at` | Time from payment to print |
| Bound, out, delivered, picked up | BP-04 | `orders.status`, the latest value only | Nothing over time yet (G9) |
| Refunded | BP-05 | `pay = 'refunded'`, no time | How many, but not when (G9) |
| Recipient details deleted | Data model | `orders.wiped_at` | That the deletion runs on time |

With G9 fixed, the same data gives an event log per order: order, payment, print, bound, out, delivered. That makes it possible to measure the time from order to delivery, see where orders wait, and compare peak days with normal days. This is process mining, done on the shop's own data.

## Sources

- [BPMN 2.0.2 specification, Object Management Group](https://www.omg.org/spec/BPMN/2.0.2/)
- [bpmn.io and bpmn-js](https://bpmn.io/), used to draw the diagrams
- [bpmnlint](https://github.com/bpmn-io/bpmnlint), used to check the models
- [kendte-indsigter.md](../01-discovery/kendte-indsigter.md) (A1-A26) and [interviewguide.md](../01-discovery/interviewguide.md)
- The webshop code in [apps/webshop](../../apps/webshop) and the decision records in [adr](adr)
