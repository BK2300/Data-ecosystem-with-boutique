# Phase 3: Architecture and roadmap

| Document | Content |
| --- | --- |
| [01-system-overview.md](01-system-overview.md) | The webshop as built today, how an order flows through it, and the proposed target ecosystem |
| [02-data-model.md](02-data-model.md) | Tables, personal data and how long each kind of data is kept |
| [03-roadmap.md](03-roadmap.md) | Phases, deliverables and what is done |
| [adr/](adr) | Architecture decision records: one short file per important decision |

## Principles

1. **Simple to run for a small shop.** No servers to patch, no monthly bills that grow by themselves, one place to log in.
2. **The shop owns its data.** Orders and customers live in the shop's own database, not in a third party's system.
3. **Collect little, delete on time.** Only the data needed to make, deliver and pay for an order, deleted automatically when it is no longer needed.
4. **The server is the authority.** Prices, delivery days and limits are always checked on the server, never trusted from the browser.
5. **Build in steps that each work on their own.** Every phase leaves the shop with something it can use.
