# 0007: Several bouquets to different people: one order per delivery, one payment

**Status:** Accepted, December 2026

## Context

A customer can put several bouquets in the basket. Until now the checkout assumed they all went to one address. The
shop works from one printed sheet per delivery, and the slips at the bottom of the sheet go with the bouquet
(assumptions A23 and A24), so bouquets for different people must arrive as separate orders.

## Decision

- With two or more bouquets and delivery chosen, the checkout asks clearly, before the recipient: all to the same
  person, or to different people. The question must be answered.
- Different people: the form is filled in once per bouquet (recipient, day, time, door, card). Cards and wine are
  placed with a bouquet. Pickup and several deliveries are not combined; a pickup is its own purchase.
- The server makes one order per delivery, with its own number, delivery fee, day limit check and invoice number.
  The orders share a group (`grp`, `grp_n`, `grp_of`), are paid with one payment, and get one receipt by email.
- The admin shows each delivery as its own order, says which orders belong together, and prints one sheet each.
- Same person: one order and one sheet; with several bouquets the sheet shows no photo and points to the admin.

## Consequences

- The shop's daily routine is unchanged: one order, one sheet, one delivery.
- Each delivery has its own invoice number, all paid by one payment and listed in one receipt.
- A refund in the admin refunds one delivery at a time.
