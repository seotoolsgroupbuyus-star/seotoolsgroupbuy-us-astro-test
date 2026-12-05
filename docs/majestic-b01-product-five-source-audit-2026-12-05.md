# Majestic: B01 product 5, independent source and second-pass QA

Date: 2026-12-05. Product `/majestic/`, published/in stock, current listed price $10. **Explicit instruction: do not modify prices, durations or checkout.** Original `content/products/majestic.json` remains unchanged.

## Source evidence and topic comparison

Read the actual Majestic-relevant HTML inside the user-supplied `/mnt/data/seogruopsbuy(20261205-161017).zip`. Dedicated Majestic product pages appeared in five independent website captures:
- `digitavision.com-html.zip`: `tool__majestic--ef874b0dc890.html` and a Majestic-vs-Ahrefs editorial comparison.
- `groupbuyseotools.org-html.zip`: `seo-tools__majestic-group-buy--86db97a7955a.html`.
- `seogroupsbuy.com-html.zip`: `majestic-group-buy--7d7aeb70a2f5.html`.
- `toolspit.com-html.zip`: `product__majestic-group-buy--c191d7e3364e.html`.
- `toolzbuy.com-html.zip`: `tool__majestic-group-buy--1080d4230ec7.html`.

The additional `seogroupsbuy.zip` capture is an identical site duplicate, not a sixth independent source. Relevant HTML includes Trust Flow and Citation Flow, Topical Trust Flow, Fresh/Historic indexes, link placement, referring domains, competitor analysis, access conditions and comparison. Vendor product definitions were checked with Majestic's own help centre. Competitor-specific uptime/refunds/payments/prices and unlimited access were **not** imported.

The original legacy product HTML includes Trust Flow, Citation Flow, Topical Trust Flow, Visibility Flow, Flow Metric scores, affiliate-program uses and generic marketing claims. New page is organised around specific backlink decisions and preserves useful metric concepts without reproducing unrelated/promotional legacy sections.

## Per-product outcome

| Quality gate | Implementation and evidence | Status |
|---|---|---|
| Identity and price | Published Majestic; original $10 and contact/order link unchanged | Preserved |
| Hero | Specific link research tagline; concise features | Source updated |
| Overview | Trust/Citation/Topical metrics and independent link validation | Source updated |
| Four audiences | Link specialists, agencies, site owners, digital PR | Source updated |
| Four ordered workflows | Index choice, metric review, actual linking pages, practical next step | Source updated |
| Feature matrix | Site Explorer, indexes, Link Context, exports and account rights separated by availability | Source updated |
| Practical examples | Six scenarios: sitewide links, topical relevance, lost citation, competitor outreach, historic trend, client review | Source updated |
| Deep guides | Eight unique specialist link contexts, no stacked old generic batch guide for Majestic | Source updated |
| Comparisons | Majestic vs Ahrefs vs Moz by relevant task | Source updated |
| FAQs | Five distinct link-research buyer questions; generic generated price/order questions suppressed | Source updated |
| Related links | Ahrefs, Moz, Semrush, SpyFu all independently checked published and in stock | Source updated |
| Authentic image | Local Majestic SVG has labelled Majestic graphic; configured for hero | Source, live visual pending |
| Icons | Current sprite selection applies to feature and guide headings; build and viewport inspection required | Source |
| Copy/duplication | No repetitive template patterns in new Majestic editorial; older batch guides excluded via slug-level deep guides | Source |
| SEO | Existing route provides canonical slug, Product and Breadcrumb schema helper; emitted HTML check remains | Source only |
| Checkout | No change to prices, original URL, slug or publication state | Preserved |
| GitHub build | Confirm on exact latest content SHA | Pending at initial report creation |
| Live visuals | Mobile, desktop, logo dimensions, table overflow, FAQs and production content parity | **PENDING** |
| Entitlements | Historic Index, Link Context, API and exports are vendor options, not verified in managed session | **PENDING** |

## Source modules

- Created `src/lib/product-majestic-priority.js` for main profile, audiences/workflow, insight, FAQ, overview and eight curated guides.
- Updated `src/lib/product-priority-seo-practical.js` for account capabilities, six worked examples, comparison and buying assistance.
- Modified `src/components/BatchProductPage.astro` with scoped Majestic overrides for real rendered content; preserved unrelated products.
- Modified `src/components/BatchProductHero.astro` to show local Majestic graphic and avoid duplicate hero price strip without modifying any amount.
- Updated `src/lib/product-priority-six.js` for four relevant published related URLs.
- No modifications to `content/products/majestic.json`.

## Sign-off rule

**B01 is now five source-reviewed products, not five fully live-approved products.** Keep individual live visual and service-entitlement flags open. Do not advance a batch as final-Done until every record passes its applicable QA gates. B02 starts at Serpstat.
