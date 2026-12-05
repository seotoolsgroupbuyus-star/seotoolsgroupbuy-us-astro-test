# B07 five-product full source/content/technical audit

Date: 2026-12-06. Scope: `ad-ecommerce`, `adheart-me`, `adobe-creative-cloud`, `adspy`, `advertsuite`. This is an **internal QA report** and is not part of published product-page copy.

## Existing business invariants, read directly from JSON

| Product | Existing status | Existing commercial price | Checkout |
|---|---|---|---|
| Ad Ecommerce | publish, instock | **$10**, regular $10, sale $10 | Existing `externalUrl` contact and public `purchaseLink()` payment subdomain, unchanged |
| Adheart.me | publish, instock | **$5**, regular $10, sale $5 | Same, unchanged |
| Adobe Creative Cloud | publish, instock | **$10**, regular $10, no sale | Same, unchanged |
| AdSpy | publish, instock | **$10**, regular $10, no sale | Same, unchanged |
| AdvertSuite | publish, instock | **$5**, regular $10, sale $5 | Same, unchanged |

All five original JSON slugs, status/stock, `regularPrice`, `salePrice`, `price`, `externalUrl`, and all payment and activation source code are preserved. **Corrected one material title/metadata typo:** the `adobe-creative-cloud` slug and its long original HTML explicitly discuss Adobe Creative Cloud Photoshop, Illustrator, Premiere, After Effects and cloud apps, but the imported CMS title/SEO fields incorrectly named **Adobe Stock**. The product title and SEO metadata were corrected to Adobe Creative Cloud (not a different slug or price) to avoid presenting premium Stock licensing as included. The original legacy HTML is retained for audit, not rendered by winning B07 template.

## Actual reference archive readback

Uploaded user archive `seogruopsbuy(20261205-184628).zip` was opened. Matched individual product HTML in nested ZIPs, parsed H1/H2/H3 plus body paragraphs and compared against owner CMS content:

| Product | Actual product HTML and topics | Correctly preserved / excluded |
| --- | --- | --- |
| Ad Ecommerce | `groupbuyseotools.org-html.zip/groupbuyseotools.org/html/seo-tools__ad-ecommerce--63a20c3b154d.html`: ecommerce, Shopify/affiliate product research, ads, offers and landing pages | Product/offer search, landing comparison, ad research and buyer-use workflows; exclude "best products", profit, indefinite access, third-party price |
| Adheart.me | `groupbuyseotools.org-html.zip/.../seo-tools__adheart-me-group-buy--4201583678f7.html`: Meta creatives, large database, creative research, audiences, daily competitor audits, campaign funnels | Meta ad creative, GEO, format, date and advertiser research; exclude made-up campaign ROAS, claimed unlimited coverage and competitor $6.95 price |
| Adobe Creative Cloud | `groupbuyseotools.org-html.zip/.../seo-tools__adobe--2b2c4c013439.html`: Photoshop, Illustrator, Premiere Pro, Creative Cloud apps, licensing and account-type caveats; original owner HTML also contains long Creative Cloud app sections | Four named app categories, distinct design/video/editing deliverables, clear **Adobe Stock separate** and Firefly/license conditional wording; exclude competitor all-app guarantees and $4.95 price |
| AdSpy | `groupbuyseotools.org-html.zip/.../seo-tools__adspy-group-buy--936a2965acf6.html` and `digitavision.com-html.zip/.../tool__adspy--2c0fc07c1a52.html`: ad copy/comment search, competitor monitoring, demographics, affiliate/offer ID filters, landing analysis | Official AdSpy current comment/advertiser search, country/date, affiliate and landing-page research; exclude exact profit/budget/savings claims and copy reuse |
| AdvertSuite | `groupbuyseotools.org-html.zip/.../seo-tools__advertsuite--fd17421ae446.html` and `groupbuytools.org-html.zip/.../group-buy-tools__advertsuite-group-buy--84372734c1c4.html`: advertiser creatives, ecommerce product filters, landing pages, niche and demographic filters. A separate ZIP page incorrectly calls AdvertSuite an SEO keyword/rank platform. | Fact-based Meta/ecommerce research, Ecom Search, time windows and funnel evaluation; **reject** misleading third-party claims about SEO rank tracking, guaranteed profits, uptime, discounts and seller-specific logins |

## Current vendor documentation used only to verify vendor product category

- Adheart official home/guide: https://adheart.me/en and https://chatwoot.adheart.me/hc/faq/articles/1766991792-main-guide-en . Current Facebook/Instagram/Threads and conditional extended vendor tool catalog; never infer all vendor modules are included in this managed session.
- AdSpy official: https://www.adspy.com/ . Searches ad text, comments, landing URLs, advertisers, affiliate network and offer IDs across Facebook and Instagram.
- AdvertSuite source website: https://advertsuite.co/ and https://advertsuite.com/sales/ . Explains Ecom Search and current/past Meta ad creatives, but sales hype and guaranteed "winning" conversions must not become publisher facts.
- Adobe official: https://helpx.adobe.com/stock/web/common-questions/faq.html and https://helpx.adobe.com/uk/creative-cloud/help/faq-creative-cloud-all-apps-plan.html . Adobe Stock premium asset licensing is distinct from Creative Cloud app licensing and Firefly credits.

## Implementation and section-level content duties

- `src/lib/product-b07-priority.js`: each of the **five** products has a detailed original overview, **4** distinct features, **4** real audiences, **4** sequential workflows, **2** tool-specific editorial caveats, **5** product-matched buyer FAQs, **4** account-permission checks and **8** unique task-oriented guides. Avoid repetitive user-facing explanations of prices, license entitlements or abstract benefits.
- `src/lib/product-b07-copy-quality.js`: separate actual input-first how-to intros, practical habits, guide descriptions, purchase review, post-purchase first-use and two-line shop card summaries for every tool. New content modules do not reference any competitor site/ZIP or include em/en long dashes.
- `src/components/BatchProductPage.astro`: B07 profiles selected ahead of older batches, exactly five B07 editorial FAQs rendered. Existing approved compact layout/sections preserved with no second hero price or CTA.
- `src/pages/[...slug].astro`: five correct B07 custom routes, **four** related active published/instock tool slugs each, B07 FAQPage JSON-LD derived from the exact five questions.
- `src/lib/seo-schema.js`: removed outdated source-only “contact-only” exclusions for Ad Ecommerce, Adobe Creative Cloud and AdvertSuite. These records are `publish + instock` and public Order Now remains valid. Product schema now exists without any change to payment.
- `src/components/ToolsMarketplace.astro` and `src/components/RelatedProducts.astro`: distinct 2-line briefs. Adheart logo from its **official brand-guide page**, AdSpy recognizable original logo sourced from an independent published brand-logo capture, Adobe original existing red A vector. **No original brand files were found for Ad Ecommerce and AdvertSuite**: instead of inventing icons/initials, the two product pages/shop cards render legible **brand-name text fallbacks**, pending a verified official mark. Five social previews are locally generated 1200x630 PNGs, using actual logos where sourced and honest text where unavailable.

### Four verified related tools per product

| Product | Related catalog slugs |
|---|---|
| Ad Ecommerce | Adheart.me, AdSpy, AdvertSuite, BigSpy |
| Adheart.me | Ad Ecommerce, AdSpy, AdvertSuite, BigSpy |
| Adobe Creative Cloud | Canva, Freepik, Envato Elements, Creative Fabrica |
| AdSpy | Adheart.me, AdvertSuite, BigSpy, Ad Ecommerce |
| AdvertSuite | AdSpy, Adheart.me, Ad Ecommerce, BigSpy |

All related source JSON records checked as published + in stock. No redirects or original checkout routes modified.

## Before/after editorial corrections

| Product | Earlier weakness | New action and factual distinction |
|---|---|---|
| Ad Ecommerce | General claims about winning products and best ads | Pick one ecommerce niche, compare ad offers and destinations, confirm shipping/product proof, then test original positioning |
| Adheart.me | Unverified billions of profitable creatives and universal access | Use an advertiser or phrase plus current GEO, language, format and launch-date filters; check saved research rights separately |
| Adobe Creative Cloud | Mislabelled **Adobe Stock** H1/SEO even though real page described Creative Cloud applications | Correct title; separate app roles, premium Stock licenses, Firefly credits and installed app entitlements, with $10 price unchanged |
| AdSpy | Boilerplate Facebook ad spying with shallow features | Use actual official ad-copy/comment, affiliate and advertiser filters; translate viewer comments into an evidence-backed original creative |
| AdvertSuite | Third-party ZIP incorrectly claims SEO/rank-tracking and guaranteed profit | Describe actual vendor Ecom Search, Facebook ad creatives, time windows and ecommerce funnels; no ROAS guarantee |

## Full 19-point audit status

| # | Quality gate | Verified scope / status |
|---|---|---|
| 1 | Five publish/nonretired and original slugs/order links | PASS source |
| 2 | Matching actual archived product HTML read | PASS: five actual pages found |
| 3 | Original CMS valuable fact parity | PASS specific source comparison, Adobe mislabel corrected |
| 4 | Original natural accurate language and no competitor notes | PASS new source modules |
| 5 | Compact approved hero and required sections | Source wired, awaiting final live readback |
| 6 | Distinct data/examples and semantic dedup | PASS editorial source audit; live exact repeated paragraph test pending |
| 7 | Vendor feature currency and active products | PASS checked current official docs; unknown reseller entitlements conditional |
| 8 | Local genuine logo and visual inspection | **PARTIAL**: official Adheart, recognized AdSpy, Adobe A; honest text fallback pending actual verified Ad Ecommerce + AdvertSuite logos |
| 9 | SVG feature and audience icons resolve | Pending live |
| 10 | 4 related published/in-stock, checkout unchanged | PASS source; awaiting live |
| 11 | Correct original $5/$10 amounts, no contradictions | PASS source; awaiting live |
| 12 | Natural punctuation, no unusual dash | PASS B07-specific source |
| 13 | SEO H1/H2, canonical, breadcrumb/Product/FAQ schema, images | Source wired, awaiting live |
| 14 | FAQ uniqueness/privacy/terms | 5 matched per product; awaiting live schema parity |
| 15 | One-to-one JSON/editorial/guides route | PASS source; awaiting live |
| 16 | Assets, schema, redirects, source leaks | Source verified, awaiting live |
| 17 | Five CI checks | Must be confirmed on current source SHA |
| 18 | Live mobile/desktop and public buying route | Must be confirmed on fresh site, actual paid transaction not attempted |
| 19 | Action-driven English and page-level semantic scope | PASS source + before/after; live exact-duplicate proof pending |

**Status cannot be 19/19 independently PASS while two official brand marks remain unverified and latest production screenshots/CI run have not succeeded.** When browser evidence is available update this report and the master batch ledger. User-confirmed payment/activation is kept separate from an independently executed paid transaction.
