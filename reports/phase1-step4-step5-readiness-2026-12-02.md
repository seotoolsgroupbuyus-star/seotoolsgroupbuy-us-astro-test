# Phase 1 Step 4 – Quality Gate & Step 5 Deployment Readiness

Date: 2026-12-02
Site: https://seotoolsgroupbuy.us/
Source checklist: AI Website Build & Semantic SEO Master Playbook, page 5 (Step 4) and page 6 (Step 5)
Repo: seotoolsgroupbuyus-star/seotoolsgroupbuy-us-astro-test

## Step 4: Provisional scorecard (not final sign-off)

| Playbook criterion | Points awarded | Maximum | Verified evidence and caveat |
| --- | ---: | ---: | --- |
| Google Policy & E-E-A-T Alignment | 20 | 30 | Policy and support pages exist; some offer/account and external trust assertions have not been independently validated. No claim of complete policy compliance. |
| User Decision & UX Utility | 23 | 30 | 13/13 live browser interactions pass; 320px/390px/desktop representative layout checks pass; 23 images are live 404s on 3 pages. Checkout/price variants intentionally excluded from changes by user, so this item is not fully audited against the playbook's picker requirements. |
| Anti-Duplication & Information Gain | 9 | 25 | 80 thin-content pages, 78 H2 flags and 128 FAQ-review flags remain. User explicitly deferred content updates. These are heuristic overlapping flags, not additive page counts. |
| On-Page Structure & Build Hygiene | 12 | 15 | 175/175 rendered products pass H1, canonical and schema; missing metadata and leftover editor markup scans empty, build succeeds; 322 redirect rules generated. 23 confirmed 404 image URLs remain; redirects checked by build, not individually exercised end-to-end. |
| **Provisional total** | **64** | **100** | Editorial assessment, not Lighthouse or official Google score. |

**Final Step 4 status: NOT SIGNED OFF.** Do not report the build as error-free from a user-experience standpoint while the 23 broken image URLs remain. This provisional score is based on currently verified tests and the user-approved exclusions; it should not be compared as a measured objective score.

## Verified pass tests

- Workflow run 46776406305: overall website verification successful.
- Build generated 205 HTML pages, 175 published rendered product pages verified with zero reported H1/canonical/JSON-LD issues.
- No duplicate published slugs and no missing metadata in automated product scan; redirect generation includes 322 rules.
- Workflow run 46775622063: 13/13 live UX functional checks pass (search, search empty state, filter, homepage/shop load more, shop ordering, shop filter, mobile menu).
- Workflow run 46773651871: selected 320px, 390px and desktop routes exhibited no document-wide overflow after targeted correction.
- Workflow run 46776406339: 23 unique rendered broken-image URLs returned HTTP 404 on site AND on legacy app host; no exact filename replacement in repository.

## Outstanding issues, explicitly deferred / protected

1. 23 confirmed image 404s: /access-tools/ (16), /how-seotoolsgroupbuy-us-works/ (2), and /seo-group-buy-tools-vs-free-seo-tools-which-one-is-worth-it/ (5). No verified exact originals exist in checked repository or app host. **Do not invent replacements or rewrite the pages without approval.**
2. Thin content and FAQs are **deferred by the user** and should remain reported, not silently counted as fixed.
3. Price, Buy Now, payment flows and live status monitoring are **protected as working per user direction**. They were not edited in the latest repair work, and untested details should not be represented as verified.
4. A complete live 301 crawl and all-device visual examination are not established by the available automation.

## Step 5: Deployment readiness (adapted to actual stack)

The playbook describes uploading dist/ to cPanel and protecting PHP/.htaccess. This site is instead configured for **Astro static output with Cloudflare Workers Static Assets**; do not run the cPanel steps or overwrite existing account/payment infrastructure.

- wrangler.jsonc: assets.directory=./dist, name=seotoolsgroupbuy-us-astro-test
- npm build: materialize legacy media, generate redirects and run Astro build.
- public/_redirects: 322 generated 301 rules; verification workflow checks consistency.
- public/_headers: static media/CSS/JS caching guidance.
- public/robots.txt: references https://seotoolsgroupbuy.us/sitemap.xml; cart, checkout, my-account and access-tools disallowed.
- src/pages/sitemap.xml.js: emits published canonical URLs while excluding account pages and access-tools.
- Existing login/join/payment destination is https://pay.seotoolsgroupbuy.us; do not change or independently assert checkout completion.
- GitHub Actions verifies build; a production deployment workflow is **not proven by these checks**. Verify the actual Cloudflare Worker deployment trigger/production domain and published commit in Cloudflare separately.

**Step 5 current result: BUILD/STATIC-SEO READINESS PASS; PRODUCTION DEPLOYMENT SIGN-OFF PENDING.** Do not change hosting or pricing merely to satisfy cPanel-specific playbook examples.

## Evidence

- https://github.com/seotoolsgroupbuyus-star/seotoolsgroupbuy-us-astro-test/actions/runs/46776406305
- https://github.com/seotoolsgroupbuyus-star/seotoolsgroupbuy-us-astro-test/actions/runs/46775622063
- https://github.com/seotoolsgroupbuyus-star/seotoolsgroupbuy-us-astro-test/actions/runs/46776406339

## Step 5 live smoke test follow-up (2026-12-02)

**Confirmed read-only live test: 12/12 passed, 0 failed.** GitHub Actions run 46776999190 used actual HTTP responses from the production domain (not only a generated _redirects file).

- 5 canonical/SEO endpoints returned HTTP 200: homepage, /ahrefs/, /shop/, /sitemap.xml and /robots.txt; sitemap contained expected canonical products, robots referenced the sitemap.
- Seven representative historical URLs returned HTTP 301 with correct Location targets:
  - /ahrefs-group-buy/ to /ahrefs/
  - /semrush/ to /semrush-group-buy/
  - /canva-group-buy/ to /canva/
  - /screaming-frog to /screaming-frog-group-buy/
  - /blog/ to /category/seo-tools-blog/
  - /product-tag/buy-cheap-ahrefs/ to /ahrefs/
  - /product/ahref-group-buy/ to /ahrefs/
- All 322 redirect rules are generated and build-verified. **Only these 7 redirects have been exercised in the live smoke test**, not the full 322-route mapping.
- Cloudflare account-side deployment trigger, linked production worker/environment, and commit-to-live release provenance are still not directly visible in this test. Avoid reporting that verification as complete.
- The 23 broken image URLs and deferred content issues remain open and do not affect the above pass results.

Test: https://github.com/seotoolsgroupbuyus-star/seotoolsgroupbuy-us-astro-test/actions/runs/46776999190
