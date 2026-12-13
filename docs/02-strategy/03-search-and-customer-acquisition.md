# Search and customer acquisition

**Status:** strategy agreed in principle, December 2026. The technical part is built (see "Website foundation"); the rest starts at launch.

## Objective

When someone in Copenhagen looks for flowers, Blomsterhuset should be one of the first shops they see, and ordering directly from the shop should be easier than going through a portal. Success means more direct orders and fewer orders through Euroflorist (see [01-business-case.md](01-business-case.md)).

## How Google decides

Google shows local businesses in two places: the map results (from the Google Business Profile) and the normal results (from websites). For the map results, Google says that local results are mainly based on relevance, distance and prominence, that review count and review score count towards local ranking, and that prominence also uses information from across the web, such as links, articles and directories. It also states that there is no way to request or pay for a better local ranking ([Google](https://support.google.com/business/answer/7091)).

For Blomsterhuset this means:

- **Relevance** comes from a complete Google profile and a website that clearly says what the shop sells and where it delivers.
- **Distance** cannot be changed, which is why we focus on Amager and Copenhagen, not on all of Denmark.
- **Prominence** is built over time with reviews, a consistent name, address and phone number across directories, and local mentions.

## Five workstreams

### 1. Google Business Profile (the biggest lever)

The profile is what people see on Google Maps and in the map box at the top of the results. Actions, owned by the shop with Baki's help:

- Confirm the shop has a verified profile and who has access (interview question 14). Claim it if not.
- Website link to **https://blomsterhusetkbh.dk**, not to a portal page.
- Primary category florist; correct opening hours, including holidays and days the shop closes early.
- Photos of the shop front, the street, the counter and real bouquets. New photos every month.
- Products with prices for the main bouquets, linking to their pages on the site.
- A post two to three weeks before each peak day (Valentinsdag, Mors dag, Allehelgen, jul) with a link to that page.
- Answer every review, good or bad, within a few days.

### 2. Website foundation (built)

Built into the webshop in December 2026, see [ADR 0003](../03-architecture/adr/0003-prerendered-pages-and-real-addresses.md):

- **Real page addresses** such as `/baarebuketter` and `/p/1/bordeaux-og-blaa`, instead of one page with `#/` links that Google cannot tell apart.
- **Every page made ahead of time** with its own title, description and content, so Google and link previews see the page without running JavaScript.
- **sitemap.xml** with every page Google may show, and **robots.txt** that keeps the checkout, the thank-you page and the admin out.
- **Structured data:** the shop as a Florist (address, phone, opening hours, area served), each bouquet as a Product with price, and breadcrumbs.
- **Share previews** with the bouquet's own photo when a product link is shared in a text message or on Facebook.
- **Fast on phones:** a few hundred KB before the visitor scrolls (about 350 KB for the front page in our test); photos load as they come into view.

Until launch every page says `noindex`, so the prototype is not shown on Google. Launch steps are in the [launch checklist](../04-delivery/launch-checklist.md).

### 3. Content that answers real searches

The searches below are hypotheses. After launch, Google Search Console shows what people actually search for, and the map is updated every month.

| Search (Danish) | What the person wants | Page | Status |
| --- | --- | --- | --- |
| blomsterbutik amagerbro, blomsterhandler amager, blomster 2300 | A florist nearby | Home page and Google profile | Live |
| blomster levering københavn, send blomster københavn | Flowers delivered | `/buketter`, product pages | Live |
| blomster levering + postcode or area | Delivery to a specific place | New page: delivery in Copenhagen, zones and postcodes | Planned |
| bårebuket, bårebuketter københavn, blomster til begravelse | Funeral flowers | `/baarebuketter` | Live |
| tekst til sørgebånd, hvad skriver man på et sørgebånd | Help with a funeral ribbon | New guide page | Planned |
| brudebuket københavn | Wedding flowers | `/bryllup` | Live |
| fødselsdagsbuket levering | Birthday bouquet | `/foedselsdag` | Live |
| valentinsbuket, blomster mors dag, allehelgen dekoration | Seasonal | `/valentinsdag`, `/mors-dag`, `/allehelgen`, `/jul` | Live, refresh before each season |
| blomster til virksomheder, blomster til kontoret | Business customers | `/erhverv` | Live |

Rules for new content: written for the customer first, in plain Danish, with the shop's own photos; one page per need, never several pages about the same thing.

### 4. Moving existing customers to the direct channel

The cheapest new direct customer is one the shop already serves.

- **A card in every bouquet the shop delivers itself** with the web address and a QR code ("Bestil direkte hos os næste gang").
- **At the counter:** a small sign with the QR code, and a line for the phone ("Du kan også bestille på blomsterhusetkbh.dk").
- **Business customers:** a short email with the new site and the invoice option.

Before any of this is used on portal orders, read the Euroflorist partner agreement: it may limit marketing to customers who ordered through the portal (risk in the business case, interview question 8).

### 5. Reviews and directories

- Ask happy customers for a Google review: a QR code at the counter, and later a link on the thank-you page and in the receipt. Never pay for or filter reviews.
- Use exactly the same name, address and phone number everywhere: Google, Apple Maps (Apple Business Connect), Bing Places, Krak and De Gule Sider, Facebook and Instagram.

## Measurement

| What | Tool | How often |
| --- | --- | --- |
| Searches, clicks and position per page | Google Search Console | Monthly |
| Calls, route requests and website clicks from the profile | Google Business Profile performance | Monthly |
| Direct orders, revenue, share of all online orders | Webshop admin (later: the dashboard in phase 5) | Weekly |
| Reviews: count, average, unanswered | Google Business Profile | Weekly |

## First 90 days

| When | What |
| --- | --- |
| Before launch | Confirm the Google profile and access; collect shop photos; read the portal agreement |
| Launch day | Remove `noindex`, submit the sitemap in Search Console, set the profile's website link, redirect www to the main address |
| Weeks 1-4 | Cards in bouquets, counter sign, first review requests, directories updated |
| Months 2-3 | Delivery page and funeral ribbon guide; first Search Console review and keyword map update; Valentinsdag post |

## Sources

- Google Business Profile Help, How to improve your local ranking on Google: https://support.google.com/business/answer/7091
