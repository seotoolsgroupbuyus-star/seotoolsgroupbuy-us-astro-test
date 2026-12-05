# KWFinder: B01 product 04, exact-source and original-content audit

**Product:** `/kwfinder/`, published/in-stock. **Owner instruction:** prices, billing periods and checkout routes must **not** be edited in this workstream.

## Source evidence inspected

Outer file `/mnt/data/seogruopsbuy(20261205-161017).zip`, with nested HTML site captures. Actual named KWFinder product pages were read from:
- `digitavision.com-html.zip/digitavision.com/html/tool__kwfinder--1cb678b74b77.html`
- `groupbuyseotools.org-html.zip/groupbuyseotools.org/html/seo-tools__kwfinder-group-buy--88298f326e18.html`
- `seogroupsbuy.com-html.zip/seogroupsbuy.com/html/kwfinder-group-buy--be4a7687cf39.html`
- `toolspit.com-html.zip/toolspit.com/html/product__kwfinder-group-buy--c9d874a97c45.html`

Also read competitor comparison `digitavision.com/html/blog__ahrefs-vs-kwfinder--661ff3c08916.html` as an ancillary source. The second `seogroupsbuy.zip/kwfinder-group-buy/index.html` is a duplicate capture of Seogroupsbuy and **not** an additional competitor. No additional named KWFinder product HTML page was found in the other nested captures, though tag pages/related pages exist. This report does not claim that all sites independently reviewed the product.

## Original record and comparison
- Read `content/products/kwfinder.json` and its original rich HTML (27,731 characters) including product definition, Mangools relationship, keyword filters, difficulty thresholds, autocomplete, questions, local targeting, competitor comparisons, old promotions and a lengthy misc SEO/VPS section.
- Retained correct functional ideas and the original approved product facts. Outdated coupon promises, exact third-party vendor-package quotas, claims of unlimited access or unrelated VPS services **were not adopted** into new rendered copy.
- Existing older Astro profile and guides in `product-batch-one*.js` were generalized and repeat keywords, difficulty and SERP advice. New KWFinder-only modules take precedence, rather than appending more repeated guides on top.

## Gap coverage and implementation

| Section | New distinct value | Source |
|---|---|---|
| Hero & overview | Explain Mangools relationship and keyword-to-page research | `product-kwfinder-priority.js` |
| Features (4) | Long-tail ideas, Keyword Difficulty, local/language filters, SERP overview | same |
| Audiences (4) | Local services, niche publishers, SEO consultants, ecommerce teams with different tasks | same |
| Workflow (4) | Page goal → variations → SERP investigation → mapping and later validation | same |
| Feature/limits table | Core KWFinder tasks versus unverified export, query caps, private lists, and other Mangools apps | `product-priority-seo-practical.js` |
| Practical scenarios (6) | Electrician, camping cluster, misleading low KD, shop category, two cities, Search Console results | same |
| Deep guides (8) | Distinct detailed topic choices, localisation, intents, SERP composition, grouping, measurable results, other Mangools apps | `product-kwfinder-priority.js` |
| Comparison | KWFinder vs Ubersuggest vs Semrush by task, not price | `product-priority-seo-practical.js` |
| FAQs | Five product-specific questions, no repeated template price/order FAQs | `product-kwfinder-priority.js` and template |
| Related products | Verified published/in stock Ubersuggest, Semrush, Mangools, SE Ranking | `product-priority-six.js` |
| Compact hero | Removed redundant second price strip; retains the existing price and Order Now | `BatchProductHero.astro` |
| Logo | Existing `kwfinder.svg` was inspected; it contains the **Mangools wordmark** rather than a KWFinder-specific verified logo. The hero uses a readable fallback to avoid mislabeling | `BatchProductHero.astro` |

## Editorial rules and remaining checks
- Rewrite is original and keeps topic/feature specificity; vendor feature catalogue **does not** establish access to SERPChecker, LinkMiner, SERPWatcher or SiteProfiler in the shared account.
- No competitor-site brand, ZIP filename, internal research method or source note appears in the new customer-facing content.
- Punctuation, generic text, icons, and schema are subject to the exact source-build and current live HTML review.
- No source prices, user site's price, durations, SKU or checkout route were adjusted.
- Public search currently shows an older cached product page (crawler reported 7 months ago). This is **not** reliable proof of current Cloudflare deployment or mobile/desktop appearance.

**Stage:** Source revision committed; exact latest-SHA GitHub Actions and independently fresh live mobile/desktop signoff are separate gates. Do not label product fully Done until those gates pass.

## Next one-by-one sequence

Complete/review KWFinder release gates; then Majestic, Serpstat, SpyFu, Similarweb, Surfer SEO, and SE Ranking, each treated as a separate research and commit unit, never as a bulk template rewrite.
