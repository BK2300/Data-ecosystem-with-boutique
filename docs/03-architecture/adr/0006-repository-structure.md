# 0006: One repository with numbered documentation phases and apps

**Status:** Accepted, December 2026

## Context

The project starts with a webshop but is meant to grow into a data ecosystem with more parts (order data, dashboards, forecasts). The reasoning behind the work (interviews, strategy, architecture) matters as much as the code, both for the shop and as a portfolio piece.

## Decision

```
docs/01-discovery      interview with the shop (Danish)
docs/02-strategy       business case, competition, search and acquisition
docs/03-architecture   system overview, data model, roadmap, decision records
docs/04-delivery       deployment, launch, testing
apps/webshop           the webshop: sources, build scripts, server, tests
apps/<next part>       later parts of the ecosystem, each with its own README
tools/bpmn             checks and draws the process models in docs/03-architecture/bpmn
```

- Every app holds its own **master sources** (`site/`), the scripts that build from them, and the built output it deploys.
- Cloudflare builds the webshop from `apps/webshop` (root directory setting) and only when files there change (build watch paths), so documentation changes do not trigger a deploy.

## Consequences

- One place to read the whole story, from problem to code.
- New parts are added as new folders under `apps/` without moving the webshop.
