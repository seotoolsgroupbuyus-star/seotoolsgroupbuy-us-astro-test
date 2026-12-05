# B01 five-product combined re-audit — 5 December 2026

**Products:** QuillBot, Moz, Ubersuggest, KWFinder, Majestic. **User instruction:** audit the previous batch before B02; do not change prices, durations or checkout routes.

## Methods and independent evidence
- Reopened all five live public product pages via web retrieval on 2026-12-05 and compared visible text to the CURRENT default-branch GitHub component sources. Live retrieval identifies today's crawl, but the retrieved HTML can lag a recently pushed deployment. Direct independent cache-busted URLs were unavailable to the web retriever; remote curl from sandbox was blocked by DNS. Therefore the five HTML retrievals are useful parity observations, **not definitive evidence of Cloudflare serving an old release**.
- Read every original product JSON record and verified publish/instock/slug/metadata/current checkout field. No commercial fields were modified.
- Read `src/components/BatchProductPage.astro`, `BatchProductHero.astro`, `src/pages/[...slug].astro`, product-specific source modules, `product-priority-seo-practical.js`, curated related-product mappings, `product-logo-assets.js`, `product-card-icons.js` and exact SVG sprite IDs.
- Reused the **actual ZIP research already conducted** and documented in product reports; this combined audit focuses on current source/runtime differences, not claiming a new full read of every archived competitor HTML page.
- Verified that source Product and Breadcrumb schema helpers are wired; note that `seoSchemaForEntry` does **not** generate a product FAQPage schema, so source calls alone do not establish FAQ schema parity. This is not necessarily an error: FAQ schema is optional and rich results may be restricted by Google.

## Observations per product

| Product | Current GitHub source | Retrieved live HTML | Outstanding |
|---|---|---|---|
| QuillBot | Detailed writing modes/limits, revised audiences and workflows, 10 unique expert guides, 6 worked cases, local QuillBot wordmark, central feature matrix, suppressed generic price FAQ | Retrieved older hero sentence, 4 older audiences and duplicate hero/quick-facts price | Fresh deployment and mobile/desktop viewport checks; live access modes |
| Moz | Detailed keyword/backlink overview, separate 6 specialist advanced guides, 7 examples, 4 related, Moz local PNG, central permissions | Retrieved old generic overview, generic walkthrough introduction and extra hero price strip | Fresh deployment; source-to-live guide count; active reports |
| Ubersuggest | New Keyword Ideas/Top Pages/Site Audit/Content Ideas profile, 4 distinct audiences/workflow, 8 guides, 6 examples, newer headings, central limits | Retrieved old generic features, old audience set, no new examples and duplicate quick facts | Fresh deployment; official logo verification; features |
| KWFinder | New intent-driven 4 features, 4 audiences/workflow, 8 guides, 6 examples, limits and distinct Mangools application rules | Retrieved old generic keyword feature grid, old headings, redundant quick facts | Fresh deployment; correct official KWFinder logo; quota verification |
| Majestic | New Site Explorer/Trust Flow/Topical Flow/Fresh-Historic features, 4 audiences/workflow, 8 specialist guides, 6 examples, central terms | Retrieved old hero/feature grid and second overlapping “What's inside” card set | Fresh deployment; active index permissions; real layout |

## Cross-site corrections committed during this batch audit

1. `product-card-icons.js`: four **specific**, validated sprite-icon sequences for Moz, Ubersuggest, KWFinder and Majestic, instead of generic fallbacks. QuillBot already had its own icon set.
2. `product-logo-assets.js`: removed mapping that incorrectly represented the Mangools SVG wordmark as KWFinder's dedicated official logo. Do not replace it with a fake initial.
3. `BatchProductPage.astro`: for all B01 products, prioritize locally mapped logos in related cards instead of legacy WP thumbnails; when no verified asset exists show the product's readable brand text, not one false official-looking initial. Adjust the fallback label's CSS for readability.
4. `content/products/ubersuggest.json`: clarified report-specific meta description; price, slug, other content and checkout left intact.
5. `content/products/kwfinder.json`: replaced discount-claim SEO description and old long-dash title with a specific long-tail keyword title and description. Price, slug, older CMS HTML, durations and checkout left intact.
6. `content/products/majestic.json`: clarified Trust/Citation Flow and backlink context in meta description without altering price, slug or checkout.
7. All changes were slug-based and limited to B01-related presentation/assets/metadata; source readback checked.

## Hard blockers and nonclaims

- **Deployment parity:** the live retriever returns old content for every one of the five URLs. A successful GitHub build does not mean the latest code reached the website. Check the Cloudflare Pages project production branch, deployment status and output SHA, plus cache and HTML content, in an independent browser.
- **Visual parity:** not independently screenshot-tested at 375px/768px/1440px. Hero/logo sizing, card clipping, related fallback text, hidden scroll content and tables are unverified.
- **Brand source:** authentic KWFinder-only and Ubersuggest logo assets are still unverified; no fake logo is to be introduced.
- **Account rights:** paid reports, exports, rank tracking, saved projects and API are not verified for supplied managed sessions; never claim that all vendor modules are included.
- **FAQ schema:** product pages currently generate Product and Breadcrumb schema, not a matching FAQPage schema. Visible FAQ accuracy should be checked. Do not mark structured-data parity solely because the schema helpers are called.
- **Checkout:** user explicitly prohibited checkout/pricing edits. The original product records keep their original pricing/CTA routes. No purchase or payment test performed.
- **No false live completion:** B01 is **source audited with fixes and CI evidence**, but **five live visual sign-offs remain PENDING**.

## Signoff protocol for the next execution
1. Read back the current last content SHA and verify 5/5 GitHub Actions successful.
2. Check Cloudflare production deployment SHA/branch from deployment tooling; compare with source and public HTML instead of relying on a crawler alone.
3. Inspect five desktop/mobile renderings and compare exact first headline, feature names, number of guide/examples, hero price placement and four related tools.
4. Log every defect with URL, exact text or screenshot, severity and changed commit. **Do not start B02 as fully approved until B01 live blockers are resolved or explicitly accepted as unresolved.**
