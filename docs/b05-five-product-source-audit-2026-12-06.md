# B05: five-product source content and quality audit

Batch B05, 2026-12-06: **Helium 10, Jungle Scout, BuzzSumo, vidIQ, Midjourney**. One-by-one source implementation under `src/lib/product-b05-priority.js` and `src/lib/product-b05-copy-quality.js`. This report is an internal audit only, not public site copy.

## Original records and commercial invariants

| Product | Original source JSON status | Existing price preserved | Original customer-facing checkout |
| --- | --- | --- | --- |
| `helium-10` | publish / instock | $5 sale, $10 regular | Shared site purchase-link resolver preserved; original JSON externalUrl `/contact/` preserved |
| `jungle-scout` | publish / instock | $5 sale, $10 regular | Same |
| `buzzsumo` | publish / instock | $5 sale, $10 regular | Same |
| `vidiq` | publish / instock | $5 sale, $10 regular | Same |
| `midjourney` | publish / instock | **$10** (no sale) | Same |

No product commercial JSON, slug, price, sale value, stock status, renewal duration, payment base URL or checkout logic was edited. **Midjourney must not be reduced to $5**. No unauthorized payment/login was performed.

## Real uploaded archive evidence

Actual product HTML (not filenames alone) was read from the user's `seogruopsbuy(20261205-184628).zip`, including nested independent exports:

| Product | Actual archive pages opened and headings compared | Unique substantive coverage used |
| --- | --- | --- |
| Helium 10 | `digitavision.com-html.zip/tool__helium10--57b025856b59.html`; `groupbuytools.org-html.zip/group-buy-tools__helium10--ce3c9ef7fd42.html`; `seogroupsbuy.com-html.zip/helium-10-group-buy--34379221d2e0.html`; `toolcookies.com-html.zip/tools__helium-10-group-buy--1530be75500c.html` | Black Box niche filtering; Cerebro competitor ASINs; Magnet keyword expansion; Xray research; listing relevance, estimates vs costs, account permissions |
| Jungle Scout | `digitavision.com-html.zip/tool__junglescout--8124cdc2f8b2.html`; `groupbuyseotools.org-html.zip/seo-tools__jungle-scout-group-buy--d3fdc179e612.html`; `seogroupsbuy.com-html.zip/jungle-scout-group-buy--c402059f5384.html` | Product Database, Opportunity Finder, Product Tracker, Keyword Scout, demand validation, seller economics |
| BuzzSumo | `digitavision.com-html.zip/tool__buzzsumo--e70a1ef92479.html`; `groupbuyseotools.org-html.zip/how-to-use-buzzsumo--93175b9a0d37.html`; `seogroupsbuy.com-html.zip/buzzsumo-group-buy--3f4662f81f3d.html`; `toolcookies.com-html.zip/tools__buzzsumo-group-buy--53ee0b19cc36.html` | Content Analyzer engagement, trending, questions, publisher/influencer discovery, monitoring, avoid engagement=conversions |
| vidIQ | `digitavision.com-html.zip/tool__vidiq--3e68b72d2bfb.html`; `faisalitebtools.com-html.zip/vidiq-group-buy--633fb5a3c662.html`; `groupbuyseotools.org-html.zip/seo-tools__vidiq--b60d78ccf746.html`; `toolcookies.com-html.zip/tools__vidiq-group-buy--0334a11b1e3b.html` | YouTube keywords, Daily Ideas, competitors, title/metadata, channel analytics, AI and private channel access limits |
| Midjourney | `digitavision.com-html.zip/tool__midjourney-ai--b5ec4fe8d993.html`; `groupbuyseotools.org-html.zip/seo-tools__midjourney-group-buy--7f67c1960abf.html`; `groupbuytools.org-html.zip/group-buy-tools__midjourney-group-buy--e4477c775455.html`; `toolspit.com-html.zip/product__midjourney-group-buy--c2f092da34f4.html` | Image prompts, style references, variation/edit, image rights, GPU/plan quotas, private mode |

ZIP-specific trial periods, fake guarantees, discounted amounts, unlimited credits, named model tiers, testimonials and seller support promises were NOT imported as our business facts. Documented vendor capability is distinct from the exact entitlements of the offered managed account.

## Implementation and full page architecture

Each B05 record has a dedicated 4-feature profile, product-specific overview, **4 distinct audiences**, **4 consecutive workflow steps**, four-row access/permissions checks, eight practical guides, five matched FAQs and unique buying review/first-use guidance. Included/capability sections avoid repeating each other. Existing shared compact hero, SEO slug and core design preserved.

- `src/lib/product-b05-priority.js` includes the five specific sets of content and sections.
- `src/lib/product-b05-copy-quality.js` supplies product-specific practical introductions, user habit, buyer steps, guide intros and two-line shop summaries to avoid generic shared copy.
- `src/components/BatchProductPage.astro` selects B05 ahead of legacy batch modules. Older CMS HTML (such as vidIQ's irrelevant `Placeit` featured JPG) is not the winning source for the new product template.
- `src/components/BatchProductHero.astro` displays local authentic-looking brand SVG files instead of legacy featured JPGs for all five, with one authoritative price and one hero CTA.
- `src/pages/[...slug].astro` routes B05 into the compact product template, selects four related published and in-stock products, and generates FAQPage structured data from the five actual FAQ entries.
- Shop and related cards show local branded assets and a distinct meaningful two-line summary.

### Four individually checked active related records

| Product | Related records |
| --- | --- |
| Helium 10 | Jungle Scout, Viral Launch, SellerAmp, AMZ Trackers |
| Jungle Scout | Helium 10, Viral Launch, SellerAmp, AMZ Trackers |
| BuzzSumo | TopicMojo, Exploding Topics, Similarweb, SpyFu |
| vidIQ | TubeRanker, Pictory, InVideo, CapCut |
| Midjourney | Leonardo AI, Freepik, Canva, Creative Fabrica |

The named related slugs were checked against existing published/instock JSON records. User-facing links remain slug-only.

## Compliance and additional verification

- All five new content modules avoid fabricated sales/profit, guaranteed engagement/view counts, misleading Midjourney “unlimited” or private-history assumptions.
- Original 5 vs $10 amounts are unchanged; `midjourney` must stay $10 in the current catalog.
- Original logos exist as `public/assets/images/product-logos/{helium-10,jungle-scout,buzzsumo,vidiq,midjourney}.svg`. File existence and browser loading still require visual fidelity review before treating every logo as authenticated by its actual vendor.
- B05 19-point QA: commit-based source CI (five checks), browser responsive render at 375/768/1440, five shop searches/brand assets, FAQ schema, canonical, headings, 4 features/8 guides/5 FAQs/4 related tools, exact paragraph duplicates, cross-product generic text, price correctness and true paid activation should be tracked separately.
- Payment and activation were previously confirmed by site owner as functional; do not alter or independently claim a test of checkout completion. Account-level features remain not independently verified.

**Status:** SOURCE CONTENT / RENDERER IMPLEMENTED; final build, live responsive and account entitlement proof must be checked before claiming 19/19 sign-off.
