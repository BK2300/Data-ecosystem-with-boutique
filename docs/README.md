# Documentation

The project follows four phases. Each phase has its own folder, numbered in the order the work is done, so the reasoning can be followed from the shop's problems to the code.

| Phase | Folder | Language | What it answers | Status (December 2026) |
| --- | --- | --- | --- | --- |
| 1. Discovery | [01-discovery](01-discovery) | Danish | What are the shop's problems, and what does it want solved? | Interview guide ready, interview not held yet |
| 2. Strategy | [02-strategy](02-strategy) | English | Is it worth it, who do we compete with, and how do customers find us? | Draft, to be updated after the interview |
| 3. Architecture | [03-architecture](03-architecture) | English | How is the system built, how does the work flow through the shop, what data does it hold, and what comes next? | Webshop architecture in place; business processes modelled (as-is and to-be); target ecosystem proposed |
| 4. Delivery | [04-delivery](04-delivery) | English | How is the webshop deployed, tested and launched? | Prototype live, launch planned around 30 December 2026 |

Discovery is written in Danish because the interview is held in Danish with the shop. Everything else is in English.

## Conventions

- **Facts and assumptions are kept apart.** Anything not yet confirmed by the shop is marked as an assumption (A1, A2, ...) and listed in [01-discovery/kendte-indsigter.md](01-discovery/kendte-indsigter.md), where the interview confirms or rejects it.
- **Decisions are recorded once** as architecture decision records in [03-architecture/adr](03-architecture/adr): the context, the decision and what it costs.
- **The code is the source of truth for how the shop works.** The documents explain why; the [webshop README](../apps/webshop/README.md) explains how to build and change it.
- Sources are listed at the end of each document.
- **The shop's internal notes stay private.** Interview minutes, the shop's own figures and details about its partners are kept outside this repository. The documents here use assumptions and neutral names, such as "the portal".
