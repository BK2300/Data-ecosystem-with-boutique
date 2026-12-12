# 0001: Cloudflare Workers, static assets and D1 as the platform

**Status:** Accepted, December 2026

## Context

The shop needs a website that takes orders and stores them safely. Nobody in the shop maintains servers, the budget is small, and orders come in bursts around holidays. The domain's DNS was already moved to Cloudflare.

## Decision

Run the whole webshop as one Cloudflare Worker: the shop's files as static assets, the API in the Worker, and the orders in Cloudflare D1 (SQLite). A nightly Cron Trigger deletes old personal data.

## Consequences

- No servers to patch; scales with peak days without changes; low running cost.
- One account and one dashboard for domain, site, database and email.
- D1 is SQLite: fine for the shop's volume, and easy to export for analytics later.
- The shop depends on one provider. Mitigated by keeping the code plain (standard JavaScript, SQL migrations) so it can move.
