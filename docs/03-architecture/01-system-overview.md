# System overview

**Status:** current state as built in December 2026; the target ecosystem at the end is a proposal to be validated in discovery.

## Current state: the webshop

```mermaid
flowchart LR
    C[Customer<br>phone or computer] -->|blomsterhusetkbh.dk| CF
    A[Shop admin<br>parents] -->|/admin| CF
    subgraph CF[Cloudflare]
        direction TB
        S[Static pages<br>public/: shop, prerendered pages,<br>photos, sitemap] 
        W[Worker<br>src/worker.js<br>/api/*]
        D[(D1 database<br>blomsterhuset_faktura)]
        CR[Nightly job<br>03:17 UTC clean-up]
        W --> D
        CR --> D
    end
    W -.->|planned| MP[MobilePay]
    W -->|receipts| RS[Resend<br>email]
    G[Google Search] -->|sitemap.xml, pages| S
```

| Part | What it does | Where |
| --- | --- | --- |
| Shop page | One page with plain HTML, CSS and JavaScript (no framework): products, cart, checkout, Danish and English, light and dark theme | `apps/webshop/site/template.html` |
| Prerendered pages | Every page Google may show, made ahead of time with its own title, description, content and structured data | Made by `scripts/build.py` into `public/` |
| Worker | The server: `/api/*` for orders, payments, wedding requests, admin login and data; everything else is served from `public/` | `apps/webshop/src/worker.js` |
| Receipts | Builds the receipt email (HTML and text, Danish or English) and hands it to Resend (Cloudflare Email Service is the other option; one setting) | `apps/webshop/src/receipt.js` |
| Database | Cloudflare D1 (SQLite): orders, wedding requests, settings, counters | `apps/webshop/migrations/` |
| Nightly job | Deletes personal data that is no longer needed (see [02-data-model.md](02-data-model.md)) | `scheduled` in `worker.js` |
| Domain and DNS | blomsterhusetkbh.dk, registered at GoDaddy, DNS at Cloudflare | Cloudflare dashboard |

### API

| Method and path | Who | What |
| --- | --- | --- |
| `GET /api/days` | Customer | Which days are fully booked (only the answer, never the numbers) |
| `POST /api/orders` | Customer | Checks the order, works out the price on the server, saves it as waiting for payment. With `deliveries` (several bouquets to different people) every delivery becomes its own order |
| `POST /api/orders/{id}/sim` | Customer | Prototype only: the test payment window; pays all orders of the purchase. Replaced by the MobilePay callback |
| `POST /api/weddings` | Customer | A request for a wedding consultation |
| `POST /api/admin/login`, `/logout` | Shop | Login with a signed, HttpOnly cookie; 8 failed attempts lock for 15 minutes |
| `GET /api/admin/data` | Shop | Orders, wedding requests and daily limits for the admin |
| `POST /api/admin/sync` | Shop | Status changes, refunds, printed invoices, daily limits |
| `POST /api/admin/orders/{id}/receipt` | Shop | Send the receipt again |

### An order, step by step

```mermaid
sequenceDiagram
    actor K as Customer
    participant P as Shop page
    participant W as Worker
    participant D as D1
    participant M as MobilePay (planned)
    participant E as Email service
    K->>P: Chooses bouquet, day, address
    P->>W: POST /api/orders
    W->>W: Check fields, price from shop.js, day limit
    W->>D: Save order (waiting for payment, holds the day for 20 min)
    W-->>P: Order number and server price
    K->>M: Approves payment in the app
    M->>W: Payment confirmed (today: the test window)
    W->>D: Paid, invoice number
    W-)E: Receipt in the background
    E-)K: Receipt and simplified invoice
    Note over W,D: The shop sees the order in the admin in the evening
```

### Security in short

- Prices, delivery zones and products are recalculated on the server from `src/shop.js`, which the build generates from the shop page, so the two can never disagree.
- Every field is validated on the server; requests from other sites are refused.
- The admin password is a Cloudflare secret, never in the repository; the login cookie is signed, HttpOnly, Secure and SameSite=Strict.
- Logs contain order numbers, never email addresses.

## Target state: the data ecosystem (proposal)

The webshop is the first building block. The proposal below shows where it can lead; each step becomes its own decision record once discovery has confirmed the need.

```mermaid
flowchart LR
    subgraph Sources
        WS[Webshop orders<br>D1]
        PO[Portal and phone orders<br>entered in the admin]
        MP[MobilePay<br>payments]
        GS[Google Search Console<br>and Business Profile]
        BK[Bookkeeping system<br>to be confirmed]
    end
    subgraph Platform
        EX[Nightly export]
        ST[(Analytics storage)]
        SM[Clean, joined tables<br>one row per order]
    end
    subgraph Use
        DB[Dashboard for the shop<br>sales, channels, peak days]
        FC[Forecast<br>orders per day before peak days]
        IN[Invoices to bookkeeping]
    end
    WS --> EX
    PO --> WS
    MP --> WS
    GS --> EX
    EX --> ST --> SM
    SM --> DB
    SM --> FC
    WS --> IN --> BK
```

| Step | What the shop gets | Depends on |
| --- | --- | --- |
| One order book | Portal, phone and counter orders registered in the same admin, so all sales are in one place | Interview: how orders arrive today |
| Real payments | MobilePay instead of the test window; refunds from the admin | MobilePay agreement and limit (A11) |
| Dashboard | Sales per day, channel and bouquet; share of direct orders; search and Google profile figures | Enough orders to be useful |
| Peak-day forecast | Expected orders per day before Mors dag, Valentinsdag and the like, to plan purchasing and daily limits | One season of order history |
| Bookkeeping link | Invoices exported to the shop's bookkeeping system | Interview question 22 |

Tooling for the analytics part is decided in phase 5 (see [03-roadmap.md](03-roadmap.md)). The constraint is the same as for the webshop: cheap and simple for a small shop to keep running.
