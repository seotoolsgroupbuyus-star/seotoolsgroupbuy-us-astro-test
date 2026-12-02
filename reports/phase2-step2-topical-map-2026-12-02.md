# Phase 2 — SEO Step 2: Source Context, EAV & Core / Outer Topical Map
Date: 2026-12-02
Site: https://seotoolsgroupbuy.us/
Basis: AI Website Build & Semantic SEO Master Playbook, Phase 2 SEO Step 2 (page 8)
Mode: **AUDIT ONLY** — no categories/content/prices/URLs changed.

## 1. Source context & entity definition

**Business as published:** A group-buy access provider for SEO, content writing, design, AI, Amazon research and related premium digital tools, promoting lower-cost access to marketers, freelancers and businesses.
**Homepage evidence:** H1 "SEO Tools Group Buy — Access to 90+ Tools"; intro lists "SEO, content writing, designer, Amazon, streaming, and spy tools"; home SEO description describes keyword, backlink, content and competitor analysis.
**Source-context conclusion:** SEO-tool access is the clear central commercial intent. The catalogue also explicitly markets non-SEO categories, so those listings are not hidden or necessarily accidental, but streaming/entertainment listings increase topical radius compared with the primary search intent.

**Central entity:** SEO Tools Group Buy (the website's product-access service).
**Related entities:** Ahrefs, SEMrush, Moz, Canva, Envato, keyword tools, backlink analysis tools, AI writing software, design assets, e-commerce tools.
**Audience:** marketers, freelancers and businesses (as stated on homepage); Amazon sellers/designers/writers are secondary service-specific audiences inferred from catalogue categories.

### EAV (Entity–Attribute–Value) map

| Entity | Attribute | Current verified value or evidence | Missing/needs validation |
| --- | --- | --- | --- |
| Website access service | Core offer | Group buy access to premium tools | Precise per-tool access limits are not consistently corroborated |
| Website access service | Audience | Marketers, freelancers and businesses in homepage | Buyer-type paths could be clearer; preserve approved copy |
| Website access service | Pricing | Home and product pages show price offerings | **User has approved existing prices; do not change them** |
| Website access service | Product range | Home claims 90+ tools; published catalogue has 175 product records | Claim is not a product-count error because "90+" can be true with 175 |
| Website access service | Access and purchase | Existing product links and pay subdomain | Do not alter user-approved Buy Now or checkout |
| Products | Tool capability/use case | Product names/categories, some descriptions | Classifications include suspect mismatches |
| Products | Category | 32 distinct product_cat labels, often overlapping | Category cleanup review only, avoid ungrounded mergers |
| Support / trust | How it works, FAQ, privacy, refund | Existing pages and posts | Business-policy factual verification remains independent |

## 2. Core versus Outer topical map

| Level | Existing URLs / topical clusters | Role | Recommendation |
| --- | --- | --- | --- |
| Central hub | / | SEO tools group buy and entry point to offers | Keep |
| Core commerce | /shop/ and /single-tools-list/ | Browse and compare products | Keep, already tested |
| Core commerce | /pricing-plans/ | Plan information | Keep approved pricing |
| Core product | /ahrefs/, /semrush-group-buy/, /moz/, /ubersuggest/, /surfer-seo/, /spyfu/ | High-intent SEO research / optimization tools | Keep individual offer pages |
| Adjacent supporting commercial tools | /canva/, /envato-elements/, AI writing/video, Amazon/e-commerce/ad-spy tools | Different tool category buyer intents inside existing broader offer | Keep, but clarify relationships through existing accurate categories |
| Outer educational hub | /category/seo-tools-blog/ | Guides/archive | Keep |
| Outer informational | /how-seotoolsgroupbuy-us-works/, /step-by-step-guide-joining-a-group-buy-for-seo-tools/ | Process and onboarding | Keep, bridge to current product/shop pages |
| Outer comparative | /seo-group-buy-tools-vs-free-seo-tools-which-one-is-worth-it/, /group-buy-vs-standard-subscriptions-for-seo-tools-which-is-right-for-you/ | Buyer decision / comparisons | Keep, link naturally to relevant offers |
| Outer trust | /are-group-buy-seo-tools-safe/, /frequently-asked-questions-faqs-for-an-seo-group-buy/, /refund-policy/, /privacy-policy/, /terms-conditions/, /contact/ | Address risk, support and terms | Keep, avoid unsupported claims |
| Outer review | /ahrefs-review/, /seotooladda-review/ | Review/comparison content | Keep separate from offer page if intent/value genuinely differs; don't auto-merge |
| Radius review | /netflix/, /prime-video/, /chaupal-tv/, /crunchyroll/ | Entertainment/streaming access distinct from central SEO needs | Owner decision: keep if intentional product strategy, or separate topical presentation; **no automatic pruning** |

**Important:** Product category memberships overlap, so the category counts below do NOT sum to 175.

## 3. Published category inventory: dominant labels

| Imported product category | Published products |
| --- | ---: |
| SEO TOOLS | 79 |
| Writing Tools | 47 |
| designing tools | 41 |
| Ai tools | 32 |
| AI Technology | 25 |
| Ai writer | 24 |
| Graphic Designing tools | 16 |
| AI Content tools | 14 |
| Animations tools | 13 |
| Ai video maker | 12 |
| Videos Tools | 10 |
| Marketing tools | 9 |
| ebay tools / Ecom tools / ecommerce tools | 8 / 8 / 8 |
| keyword tools | 8 |
| Streaming | 7 |
| Amazon tools | 6 |
| adspy tools | 6 |

Full inventory (all 32 labels and existing product URLs): [Phase 2 Step 2 topical inventory JSON](../phase2-step2-topical-inventory.json).

## 4. Specific misclassification / topical-radius candidates — review required

| Priority | URL | Actual imported category evidence | Proposed action (NOT executed) |
| --- | --- | --- | --- |
| P1 | /crunchyroll/ | Anime tools + **keyword tools** + Streaming | Review keyword-tools membership: entertainment content does not establish SEO keyword research |
| P1 | /midjourney/ | Listed under Anime tools in inventory examples | Review Anime tools assignment against actual service functionality; do not invent another category |
| P1 | /turnitin/ | SEO TOOLS + Streaming + Writing Tools | Review whether Streaming is appropriate for text similarity/plagiarism service |
| P1 | /coursera/ | online courses tools + SEO TOOLS | Review whether SEO TOOLS membership is useful or noisy |
| P1 | /skillshare/ | SEO TOOLS + Streaming | Review relation to learning/courses and whether either classification is intentional |
| P1 | /udemy/ | SEO TOOLS | Check whether learning/courses category is intended |
| P2 | /netflix/, /prime-video/, /chaupal-tv/ | Streaming | Intentional commercial stock but topically distant from SEO; decide on separation/presentation, not deletion |
| P2 | SEO/Ai writer/AI Content/AI Technology labels | 32 overlapping category labels, some semantically near-duplicates | Map intended primary vs secondary labels and category routing **before** editing taxonomy |

These are **classification review candidates**, not proof that the underlying products should be removed, and not grounds for live 301 redirects.

## 5. Site focus and radius

- Central intent communicated on homepage: group-buy access to SEO tools with secondary creation/research tool coverage.
- Topical radius broadens to educational subscriptions and entertainment streaming. This is a strategic coherence issue, not necessarily a technical SEO failure.
- **No numeric "siteFocusScore" can be verified from source code**; no arbitrary metric assigned.
- No real GSC query impressions, SERP results or transaction segmentation available to judge the traffic/revenue tradeoffs of pruning.
- Preserve existing URLs and internal links until the owner decides taxonomy/navigation strategy.

## 6. Step 2 status and next gate

**Source context, EAV and current Core/Outer topical map: COMPLETED AS AUDIT.** Category cleanup and radius decisions require approval; no product-page content rewrites are proposed or authorized. Next playbook step is **SEO Step 3: Cannibalization, SERP Overlap & Query Deserves a Page**, for which GSC Queries+Pages export would be strong evidence; static title/intent overlaps can be inventoried meanwhile.

**Protected:** Approved prices, Buy Now, pay subdomain, live tool-status monitoring, FAQs/product content (on hold), and 23 image restorations (deferred).

Audit run: https://github.com/seotoolsgroupbuyus-star/seotoolsgroupbuy-us-astro-test/actions/runs/46779039048
