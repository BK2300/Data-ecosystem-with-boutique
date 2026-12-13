# Business case

**Status:** draft, December 2026. To be updated with the shop's own numbers after the discovery interview.

## Problem

Blomsterhuset gets most of its online orders through a large flower portal (A5). The portal keeps a large share of each order, about 30 % according to the owner's family (A6), and it owns the customer: the customer remembers the portal, not the shop, and orders again through the portal. Orders also arrive with wrong delivery details (A7) and must be confirmed at once or they go to another florist (A8), which adds stress on busy days.

In short: the shop does the work, the portal keeps the customer and a large part of the margin.

## Objective

Give the shop a direct channel that customers prefer, so that over time a growing share of online orders comes directly to Blomsterhuset, and every order becomes data the shop owns.

Objectives for the first 12 months after launch:

1. **Direct channel live** with ordering, payment, receipts and an admin the parents are comfortable with.
2. **Customers find the shop first** when they search for flowers on Amager and in Copenhagen (see [03-search-and-customer-acquisition.md](03-search-and-customer-acquisition.md)).
3. **A growing share of direct orders** compared with portal orders. The target is set after the interview, once the current volume per channel is known.
4. **Less admin and fewer errors:** fewer wrong addresses and missing phone numbers, orders reviewed in the evening instead of during the day (A20).

## Value

The value of one order moved from the portal to the direct channel is roughly:

```
value per moved order = order value x portal share - direct costs per order
```

Illustration only, using assumption A6: a 400 kr. order with a 30 % portal share means about 120 kr. more for the shop, minus the payment fee and running costs. The real figure depends on the portal agreement and the MobilePay terms, both confirmed in the interview (questions 8 and 20-21).

**Running costs** are small. The webshop runs on Cloudflare, and the domain is the main cost. Receipts go through Resend's free plan: 3,000 emails a month and at most 100 a day, far more than the shop sends. Cloudflare Email Service would need the Workers Paid plan, where 3,000 emails a month are included and further emails cost $0.35 per 1,000 ([Cloudflare](https://developers.cloudflare.com/email-service/platform/pricing/)).

**Non-financial value:** the shop owns its customer list (within GDPR), can see what sells and when, and is less dependent on one partner.

## Key performance indicators

| KPI | Source | Why |
| --- | --- | --- |
| Direct orders per week, and as a share of all online orders | Webshop database, portal statements | The main goal |
| Revenue and average order value, direct channel | Webshop database | Value of the channel |
| Searches showing the shop, clicks, calls and route requests | Google Search Console, Google Business Profile | Are customers finding the shop? |
| Google reviews: count and average | Google Business Profile | Trust and local ranking |
| Orders with delivery problems (wrong address, nobody home) | Admin notes | Quality of the order form |
| Days the shop had to close for orders | Admin daily limits | Capacity on peak days |

## Assumptions and risks

| Risk | Effect | Response |
| --- | --- | --- |
| The portal agreement limits moving customers to the shop's own site | The acquisition plan must change | Read the agreement before any customer-facing campaign (interview question 8) |
| Customers keep using the portal out of habit | Slow growth of direct orders | Card in every bouquet, in-shop signs, Google profile pointing to the webshop |
| The shop finds the admin hard to use | Orders are missed or handled late | Test with the parents before launch; keep the admin Danish and simple |
| Peak days overload the shop | Late deliveries, bad reviews | Daily delivery limits; days can be closed for new orders |
| MobilePay limit is reached (A11) | Payments stop | Confirm the limit with MobilePay before launch |
