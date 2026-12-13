# Roadmap

**Status:** December 2026. Phases 5 and later are proposals; their scope is set after the discovery interview.

```mermaid
gantt
    dateFormat  YYYY-MM-DD
    axisFormat  %b %Y
    section Foundation
    1 Discovery interview            :active, d1, 2026-12-01, 2027-01-31
    2 Strategy                       :active, d2, 2026-12-01, 2027-02-15
    3 Architecture                   :done,   d3, 2026-11-15, 2026-12-10
    section Webshop
    4 Build and prototype            :done,   w1, 2026-11-14, 2026-12-10
    4 Launch                         :milestone, w2, 2026-12-30, 0d
    5 MobilePay and go-live hardening:        w3, 2027-01-01, 2027-02-28
    section Data
    6 One order book                 :        a1, 2027-02-01, 2027-03-31
    7 Dashboard                      :        a2, 2027-03-01, 2027-05-31
    8 Peak-day forecast              :        a3, 2027-09-01, 2027-12-31
```

| Phase | Deliverables | Status |
| --- | --- | --- |
| 1. Discovery | Interview guide; interview with the shop; confirmed assumptions | Guide done; interview open |
| 2. Strategy | Business case; competition; search and customer acquisition plan | Draft |
| 3. Architecture | System overview; data model; decision records; business process model (BPMN, as-is and to-be); this roadmap | Done for the webshop; target ecosystem proposed |
| 4. Webshop | Shop with cart and checkout, Danish and English, light and dark theme; admin with work list, orders, driving list, daily limits, wedding requests, invoices and printing; receipts by email; real page addresses, prerendered pages, sitemap and structured data; automatic deletion; tests | Built; prototype live; launch planned around 30 December 2026 |
| 5. Go-live hardening | MobilePay instead of the test window (payment callback, refunds); email receipts switched on; Google profile and Search Console; review of the admin with the parents | Next |
| 6. One order book | Portal, phone and counter orders registered in the admin, so all sales are in one place | Proposal |
| 7. Dashboard | Sales by day, channel and bouquet; share of direct orders; search figures; tool chosen in this phase | Proposal |
| 8. Peak-day forecast | Expected orders per day before peak days, to plan purchasing and daily limits; needs one season of data | Proposal |

## Next three things to do

1. Hold the discovery interview and update [kendte-indsigter.md](../01-discovery/kendte-indsigter.md).
2. Choose the email service and switch receipts on (see [deployment.md](../04-delivery/deployment.md)).
3. Go through the [launch checklist](../04-delivery/launch-checklist.md) with the shop.
