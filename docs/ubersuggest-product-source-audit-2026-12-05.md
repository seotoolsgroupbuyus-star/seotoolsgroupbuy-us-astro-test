# Ubersuggest: B01 product 3, source-backed content work and QA

Date: 2026-12-05. URL `/ubersuggest/`. This is an internal research record. Prices are intentionally OUT OF SCOPE for this pass, per owner's instruction.

## Material inspected
- Original `content/products/ubersuggest.json`: published, in stock, existing title, SEO metadata, content and original contact/order link.
- User archive `seogruopsbuy(20261205-161017).zip` in /mnt/data; opened actual nested HTML product/guide pages from Digitavision, Faisal IT Tools, GroupBuySeoTools, GroupBuyTools, Seogroupsbuy, ToolCookies, Toolspit and ToolzBuy. NoxTools/GFXToolz captured no matching named product page; the second Seogroupsbuy archive is not an independent site.
- Previous `product-batch-five` code, including existing editorial, old generic template guides, verified included text and related products.
- Public page retrieval available through web returned a cached old version (crawl age ~3 months), not evidence of today's deployment.

## Source gap matrix and improvements

| Topic | Prior issue | Corrective work |
|---|---|---|
| Product identity | Generic headline and one-line features | Added task-specific hero profile with Keyword Ideas, Top Pages, Site Audit and Content Ideas |
| Old batch overrides | Many repeated 'choose a question and verify data' instructions | Added Ubersuggest-specific profile and editorial data with direct precedence |
| Distinct audiences | Older paragraphs reused generic freelancer/business phrasing | Added concrete new-site, local business, blog and freelancer use cases |
| Workflow | General audit/research steps repeated | Four actionable stages: market, keyword intent, competitor/site evidence, measurable improvement |
| Practical examples | No distinct applied guide series | Six written scenarios: online shop, local service, site error, content gap, four-week publishing, backlink review |
| Expert guide | Multiple generic and overlapping batch topics | Eight specific guides covering keyword mapping, SEO Difficulty, Top Pages, content ideas, crawl prioritisation, backlink inspection, measurement and tool-fit |
| Buying limitations | Risk of treating vendor modules as included | New table separates core research tasks and unverified crawl projects, rank tracking, exports and account rights |
| Comparisons | Old comparison text focused on broad price claims | Task-based Ubersuggest vs Semrush vs Ahrefs, without importing competitor prices |
| FAQ | Old paid feature or price boilerplate | Five task-specific FAQ questions; generic transactional FAQ suppressed in page template |
| Image | Existing `ubersuggest.svg` is a stylized U, authenticity not established | Used readable wordmark fallback in hero, logged logo authenticity for later verification |
| Related tools | Existing map `kwfinder,mangools,seranking,seoptimer` | Verified all four published and in stock; retained links |
| SEO | Existing SEO metadata and canonical route | No metadata, slug, pricing or CTA changes in this pass |
| Punctuation | Generic AI patterns and long dashes in new copy | New source written without long dash punctuation; readback and visual check required |

## Exact source modules
- Created `src/lib/product-ubersuggest-priority.js` with distinct hero/profile, audience, workflow, FAQ, overview and eight deep guides.
- Updated `src/lib/product-priority-seo-practical.js` with account feature matrix, six examples, comparison and buying help.
- Updated `src/components/BatchProductPage.astro` so Ubersuggest uses the dedicated editorial and guides instead of older generic batch-five overrides.
- Updated `src/components/BatchProductHero.astro` to suppress duplicate pricing strip and use a wordmark fallback instead of labeling the unverified initial icon an authentic brand logo.
- **Did not change** `content/products/ubersuggest.json` or `price` or `externalUrl`; pricing intentionally excluded.

## Remaining release gates
- Verify all five GitHub Actions on exact content SHA: Astro build, website verification, CMS integration, crawl/internal linking and offline readiness.
- Independently inspect fresh Cloudflare-deployed HTML at desktop/mobile resolutions; the available public cached result is not current.
- Confirm actual active account modules and device/usage rules; descriptions of vendor features are not service entitlements.
- Download/verify the genuine official brand logo in a separate authenticated asset pass. The existing stylized U is not accepted as proven.
- Inspect rendered Product/FAQ/Breadcrumb schema, related thumbnail assets, current canonical, internal anchors, CTA navigation and heading hierarchy.
- Do not claim full competitor parity or final visual sign-off until supported by live checks.
