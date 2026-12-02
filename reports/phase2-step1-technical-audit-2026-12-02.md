# Phase 2 — SEO Step 1: Technical Foundation, Indexing & Rendering Audit

Site: https://seotoolsgroupbuy.us/
Date: 2026-12-02
Basis: "AI Website Build & Semantic SEO Master Playbook", Phase 2, SEO Step 1 (PDF pages 6–7)
Repository: seotoolsgroupbuyus-star/seotoolsgroupbuy-us-astro-test

## Scope and verified results
- Local production build successfully generated **205 HTML pages**.
- Current sitemap lists **201 URLs**. Built-page audit found **zero** indexable canonical mismatches, missing sitemap entries or H1-count errors.
- **322** generated 301 redirect rules: local graph contains **zero detected chains or loops**. Seven representative production 301 routes returned their expected destinations in a prior live smoke test; the remaining routes were NOT all tested over HTTP.
- Generated HTML scan found **zero broken internal navigation-link candidates** (asset links checked separately).
- Four intentionally excluded/noindex routes: **/access-tools/**, **/cart/**, **/checkout/**, **/my-account/**. These correspond to existing site crawl/index rules; do not change without the owner's decision.
- Schema scan identified 175 Product pages, 11 BlogPosting, 3 Article, 2 ItemList, 1 FAQPage and additional common JSON-LD; **zero BreadcrumbList coverage**.
- Prior product-specific verifier reported **175/175 rendered products passed** H1, canonical and JSON-LD tests. Previous browser interaction run passed **13/13**; representative 320px/390px mobile checks reported no horizontal overflow.
- Confirmed image errors remain **23 unique live HTTP 404 image URLs** across **3 pages**, with originals not found in checked repository/media source.

## P0/P1/P2 prioritization (exact URLs and actions)
| Priority | Issue | Affected URLs | Exact action |
| --- | --- | --- | --- |
| P1 | 23 confirmed missing legacy content images, not merely crawler false positives | /access-tools/ (16), /how-seotoolsgroupbuy-us-works/ (2), /seo-group-buy-tools-vs-free-seo-tools-which-one-is-worth-it/ (5) | Recover/verify genuine image originals or acquire owner-approved replacements for their exact sections; preserve text and all prices. /access-tools/ is already intentionally noindex. Do not generate unrelated substitutes. |
| P1 | No BreadcrumbList JSON-LD in the generated page corpus | Product pages and content pages where visible navigation actually supports breadcrumbs | First map real visible navigation hierarchy, then add truthful BreadcrumbList structured data only where the breadcrumb UI/hierarchy is consistent. Do not invent category hierarchy or unrelated schema. |
| P1 — data needed | Google's index coverage and "Crawled - currently not indexed" are not established by local build tests | All indexable canonical URLs | Compare GSC Page Indexing export with sitemap and rendered canonical URLs before marking Google indexing as clean. |
| P1 — data needed | Real-user LCP, INP and CLS cannot be inferred from Astro build or responsive screenshot tests | Core landing/money pages | Use PageSpeed Insights/CrUX and/or GSC Core Web Vitals export to identify specific failing templates and elements. |
| P2 — continued QA | JS raw-vs-rendered comparison not exhaustively established | Homepage/shop/product representative templates | Compare raw HTML with browser DOM; preserve static H1/description/main links and test filters & menu. Existing 13/13 interactivity smoke checks cover behavior but not exhaustive search-bot rendering. |
| P2 — continued QA | Representative, not exhaustive, live HTTP redirect sampling | Remaining 315 of 322 generated rules | Run a rate-limited complete live HEAD/GET redirect check and inspect exceptions before altering rules. |

No arbitrary ranking keyword, unseen GSC result, Core Web Vitals value or Google indexing status has been invented.

## Hold / safety
- Product content and FAQ rewrites are explicitly on hold.
- Approved prices, Buy Now/payment links, plans, existing status monitoring and site configuration remain untouched.
- Google Search Console, Screaming Frog CSV and CrUX/PSI measured CWV were not provided/connected as primary evidence.
- The lack of BreadcrumbList schema alone does not justify an unreviewed mass addition.

## Pass gate
**Technical static-site checks passed; Phase 2 Step 1 is PARTIALLY COMPLETE, pending GSC indexing evidence, real CWV metrics, and unresolved media/schema reviews.** The next playbook step is SEO Step 2, Source Context, Central Entity & Core/Outer Topical Map, but any full Step 1 sign-off must keep the above exceptions.

## Evidence
- New Phase 2 technical run: https://github.com/seotoolsgroupbuyus-star/seotoolsgroupbuy-us-astro-test/actions/runs/46777415929
- Product website verification: https://github.com/seotoolsgroupbuyus-star/seotoolsgroupbuy-us-astro-test/actions/runs/46776406305
- Browser UX checks: https://github.com/seotoolsgroupbuyus-star/seotoolsgroupbuy-us-astro-test/actions/runs/46775622063
- Confirmed 404 images: https://github.com/seotoolsgroupbuyus-star/seotoolsgroupbuy-us-astro-test/actions/runs/46776406339
- Live redirect samples: https://github.com/seotoolsgroupbuyus-star/seotoolsgroupbuy-us-astro-test/actions/runs/46776999190

## Follow-up: Breadcrumbs, GSC and measured performance (2026-12-02)

### Breadcrumb schema — completed and verified
- Product URL hierarchy: Home > Shop > Product. Article hierarchy: Home > Blog > Article.
- Rendered visible navigation is emitted alongside schema; no nonexistent category paths are generated.
- New technical build reports **186 BreadcrumbList JSON-LD pages** and **zero breadcrumb UI/schema mismatch, canonical, H1 or sitemap problems** across **205 built pages**.
- Evidence: https://github.com/seotoolsgroupbuyus-star/seotoolsgroupbuy-us-astro-test/actions/runs/46778403084

### GSC indexing — Google account-level data still needed
- Existing GitHub/static checks verify robots, sitemap and canonical output but **do not reveal actual indexed/not-indexed counts or Google's Crawled/Discovered statuses**.
- An SEO account connector was requested and user connected it, but this session has not received an actionable Search Console indexing export/result for this property. Do not state a percentage indexed or an absence of indexing problems.
- Need GSC Page Indexing report (at least indexed count, reason-by-reason exclusions, relevant exact URLs) associated with https://seotoolsgroupbuy.us/.

### Core Web Vitals — lab measurements obtained; field INP pending
- PageSpeed Insights API yielded 429 daily quota exceeded on both tested URLs (mobile/desktop); **no Google field CrUX readings** from API.
- Independent Lighthouse lab audit succeeded for 4 configurations:
  - Homepage mobile: performance 92/100; LCP 1842 ms; CLS 0; TBT 298 ms.
  - Homepage desktop: performance 100/100; LCP 660 ms; CLS 0.0032; TBT 0 ms.
  - Ahrefs mobile: performance 94/100; LCP 2920 ms; CLS 0; TBT 0 ms.
  - Ahrefs desktop: performance 99/100; LCP 861 ms; CLS 0.0229; TBT 0 ms.
- **Lighthouse does not measure real-user INP**. No INP value is asserted; requires GSC CWV / CrUX field source.
- Note Ahrefs 2.92 sec mobile lab LCP is slower than 2.5 sec target; perform element-specific LCP audit before changing hero image/layout. Run-to-run lab variance exists.
- Evidence: https://github.com/seotoolsgroupbuyus-star/seotoolsgroupbuy-us-astro-test/actions/runs/46778157838

### Protected areas
The breadcrumb change does not edit pricing, purchase destinations, product content, live status monitoring or previously-deferred missing images. Product/blog breadcrumb visual row is new but narrow and scoped.

**Status: Breadcrumb schema completed, Lighthouse lab data completed. Search Console indexing and real-user INP still pending reliable connected site data.**
