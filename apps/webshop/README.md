# Webshop

The shop at blomsterhusetkbh.dk: one Cloudflare Worker that serves the shop pages and the API, with orders in Cloudflare D1. Why it is built this way: [docs/03-architecture](../../docs/03-architecture). How it is deployed and launched: [docs/04-delivery](../../docs/04-delivery).

## Folders

| Folder | What | Edit by hand? |
| --- | --- | --- |
| `site/template.html` | **The master shop page**: HTML, CSS, JavaScript, products, prices, texts | Yes |
| `site/i18n/en.txt` | English texts (`Danish ==> English`, one per line) | Yes |
| `site/images/`, `site/fonts/` | Photos (JPEG) and the Jost font (SIL Open Font License). Some photos are placeholders used with permission until the shop's own photos replace them; do not reuse them elsewhere | Yes |
| `src/worker.js`, `src/receipt.js` | The server: API, admin login, receipts, nightly clean-up | Yes |
| `migrations/` | Database tables, one numbered SQL file per change | Add new files only |
| `scripts/` | Build, preview, share picture, translations, local server | Yes |
| `tests/` | Browser tests for the shop, the server, the receipts and SEO | Yes |
| `public/` | **Built** site that Cloudflare serves | No: made by `scripts/build.py` |
| `src/shop.js` | **Built** copy of products and prices for the server | No: made by `scripts/build.py` |

## Set up (once)

```bash
cd apps/webshop
pip install -r requirements-dev.txt
playwright install chromium
npm install
echo "ADMIN_PASSWORD=choose-a-test-password" > .dev.vars
npx wrangler d1 migrations apply blomsterhuset_faktura --local
```

## Build

```bash
python scripts/build.py                     # public/ and src/shop.js, closed to Google
python scripts/build.py --launch            # the same, open to Google (launch day)
python scripts/build.py --prototype ../../out/upload   # without the server, for a plain upload
python scripts/build_preview.py ../../out/preview.html  # everything in one file, opens without a server
```

## Run locally

```bash
npx wrangler dev                            # shop and API on http://localhost:8787
python scripts/devserver.py public --spa    # only the pages, no API
```

Receipt emails locally: `npx wrangler dev --config wrangler.test.jsonc --var MAIL_VIA:cloudflare`. Nothing is sent; each email is saved under `.wrangler/tmp/email/`.

## Common changes

| Change | Where | Then |
| --- | --- | --- |
| A bouquet, its price or text | `const P=[...]` in `site/template.html` | Add the English name and texts to `site/i18n/en.txt`, run `python scripts/i18n_apply.py`, build |
| Any other Danish text | `site/template.html` | Add the English line to `en.txt`, run `i18n_apply.py`, build |
| A photo | `site/images/` (JPEG, same name to replace) | Build |
| A page's Google title or description | `SEO_T` in `site/template.html` | Build, run `tests/seo_check.py` |
| Delivery zones or postcodes | `ZONES` and `PNR` in `site/template.html` | Build (the server copy follows) |
| A database column | New file `migrations/000N_name.sql` | Run it in the D1 console before deploying |

`i18n_apply.py` refuses Danish texts it cannot find in the page. For texts that only appear after clicking (dialogs, errors), collect them first with `python scripts/i18n_harvest.py ../../out/preview.html`.

## Test

See [docs/04-delivery/testing.md](../../docs/04-delivery/testing.md). The quick check before a commit:

```bash
python scripts/build.py && python tests/seo_check.py public
python scripts/build_preview.py ../../out/preview.html && python tests/ui/flow.py ../../out/preview.html
```

## Deploy

Push to the main branch. Cloudflare builds from this folder and runs `npx wrangler deploy` (see [deployment.md](../../docs/04-delivery/deployment.md)). Remember to build and commit `public/` first.
