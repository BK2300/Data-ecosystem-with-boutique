# Blomsterhuset: a data ecosystem for a local flower shop

> **Public snapshot, December 2026.** The project continues in a private repository. Left out here: the shop's internal notes, the built pages and the product photos (borrowed until the shop's own photos are ready). The live site is [blomsterhusetkbh.dk](https://blomsterhusetkbh.dk).

Blomsterhuset is a family-run flower shop on Holmbladsgade, Amagerbro, Copenhagen, open for more than 28 years. Most of its online orders arrive through a flower portal that takes a share of every order and owns the customer relationship.

**Goal:** give the shop its own direct sales channel and, step by step, the data to run the business better. Customers find and order from Blomsterhuset itself, the shop keeps the margin, and every order becomes data the shop owns.

**Plan**
1. Discovery: interview the shop about its problems and wishes ([docs/01-discovery](docs/01-discovery), Danish)
2. Strategy: business case, competition and how customers find the shop on Google ([docs/02-strategy](docs/02-strategy))
3. Architecture, business processes (BPMN) and roadmap for the whole system ([docs/03-architecture](docs/03-architecture))
4. Build: the webshop at blomsterhusetkbh.dk ([apps/webshop](apps/webshop), [docs/04-delivery](docs/04-delivery))
5. Next: sales and order data, dashboards for the shop and forecasts for peak days (see the roadmap)

**Tools:** Python, JavaScript, HTML and CSS, Cloudflare Workers and D1 (SQLite), Resend for receipt emails, MobilePay, Playwright for testing, BPMN 2.0 with bpmn.io for process models, Git and GitHub. Dashboards and analytics tools are chosen in phase 5.

Built by Baki ([BK2300](https://github.com/BK2300)) as an applied data science and business project. All rights reserved.
