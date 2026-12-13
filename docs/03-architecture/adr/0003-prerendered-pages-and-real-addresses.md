# 0003: One shop page, with real addresses and pages made ahead of time

**Status:** Accepted, December 2026. Replaces the first version, which used `#/` addresses only.

## Context

The shop is one page of plain HTML, CSS and JavaScript that draws each view itself. The first version used addresses like `blomsterhusetkbh.dk/#/baare`. Search engines ignore everything after `#`, so Google could only see the front page, and every shared link showed the same preview. Being found on Google is a main goal of the project (see the search strategy).

## Decision

- The live site uses real addresses: `/baarebuketter`, `/p/1/bordeaux-og-blaa`. The page rewrites its internal `#/` links to real addresses and uses the browser's history, so moving between pages stays instant.
- The build (`scripts/build.py`) opens every page that Google may show in a headless browser and saves it as its own HTML file with the page's title, description, canonical address, structured data and content. Cloudflare serves `/buketter` from `buketter.html`.
- The build writes `sitemap.xml` and `robots.txt`. Checkout, thank-you and admin pages say `noindex`.
- Old `#/` links (bookmarks, shared links) are moved to the real address when the page opens.
- The one-file preview (`scripts/build_preview.py`) keeps `#/` addresses, because it runs without a server.
- Styles and script are separate, cached files, so each page is small.

## Consequences

- Google and link previews see every page, with its own text, without running JavaScript.
- The build needs Playwright and Chromium. `public/` is committed, so Cloudflare does not have to run the build.
- When products or texts change, the site must be built again before it is deployed.
- Prices and descriptions in the prerendered HTML are as of the build; the page redraws itself with the same data when it opens.
