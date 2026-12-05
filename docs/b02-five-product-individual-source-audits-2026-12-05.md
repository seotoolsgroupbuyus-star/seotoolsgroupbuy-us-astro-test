# B02: five independent product source audits and blockers

**Site:** seotoolsgroupbuy.us. **Date:** 2026-12-05. **Track:** B02, five slugs in exact order: Serpstat, SpyFu, Similarweb, Surfer SEO, SE Ranking.

**Owner constraint:** do not change prices, billing periods, existing purchase route, or checkout. Original records `content/products/serpstat.json`, `spyfu.json`, `similarweb.json`, and `seranking.json` are untouched. `surfer-seo.json` changed SEO title/description only; commercial fields were checked unchanged.

## Source methodology

Directly opened the nested competitor HTML pages in the user-supplied `/mnt/data/seogruopsbuy(20261205-161017).zip` and read headings/topic structures. Do not count `seogroupsbuy.zip` as another independent site. Existing original CMS HTML and the original Astro batch profile files were read from the repo. The actual user-facing source modules were authored individually with custom research purpose, audiences, workflow, feature allowances, examples, and related URLs.

| Product | Independent actual relevant competitor pages reviewed | Important topics and differentiation | Old content caveat |
|---|---|---|---|
| Serpstat | Faisal IT Tools, GroupBuySeoTools.org, GroupBuyTools.org, Seogroupsbuy.com, ToolCookies (5 sites) | Keyword and competitor research, SEO vs PPC, backlinks, rank tracking, crawl errors, shared session conditions | Original CMS headings mention $5 while the product record lists $10; commercial discrepancy noted, **not edited** |
| SpyFu | DigitaVision, GroupBuySeoTools.org, GroupBuyTools.org, Seogroupsbuy.com, ToolCookies, ToolzBuy (6 sites) | Historical PPC ads, organic visibility, Kombat/keyword overlap, agency reports and limitations | Old CMS has cancellation promises; did not adopt unverified terms |
| Similarweb | DigitaVision, Faisal IT Tools, GroupBuySeoTools.org, GroupBuyTools.org, ToolCookies, Toolspit (6 sites) | Directional traffic estimates, acquisition channels, country segments, competitor benchmarks | Traffic numbers are **estimates**, not verified private visitor or conversion data |
| Surfer SEO | GroupBuyTools.org and Seogroupsbuy.com product HTML (2 sites); additionally content comparisons from DigitaVision and GroupBuyTools blogs | Content Editor, SERP guidance, draft structure, audit, AI credit and editor-seat limitations | Original CMS has old refund/discount text not used in new template; SEO meta discount claim removed |
| SE Ranking | Faisal IT Tools, GroupBuySeoTools.org, GroupBuyTools.org, NoxTools, Seogroupsbuy.com and ToolzBuy (6 sources including 'se-ranking' named product pages) | Location/device-aware rank tracking, website audit, backlink review, projects and export rights | Original record preserved, no unverified unlimited campaign promises |

## One-by-one implementation and quality gates

Created/expanded `src/lib/product-b02-priority.js` through **five sequential product commits**, with one product object per slug, each with original:
- One product-specific overview and compact hero purpose;
- Four different feature cards;
- Four distinct audiences and four ordered workflow steps;
- Two practical insights, five FAQs and six detailed research guides;
- One access/limits table, six worked examples, three-way task comparison, four access/help steps and a product-specific limitation note.

The shared renderer `src/components/BatchProductPage.astro` explicitly prefers `b02[entry.slug].profile`, `.editorial`, `.overview`, `.guides` and `.practical`. This **replaces** old generic profile/overlapping deep-dive modules; it does not append a second copy of everything. User-facing research/source ZIP notes remain outside the product page. Hero `BatchProductHero.astro` suppresses extra price strip without changing the actual price. The last successful source check for the corrected rendering logic was `62bd00b7` (5/5 workflows). A separate SEO metadata commit followed for Surfer SEO; verify its final SHA.

## Severe issue discovered and resolved during implementation

- Initial Astro workflows **failed** after `src/lib/product-b02-priority.js` was connected. Downloaded the failed Actions job logs, which reported an invalid JavaScript array closure on line 16.
- Fixed **five erroneous guide-array closing braces**, confirmed source parses in V8, and reran CI.
- A live retrieval of SE Ranking rendered the new SE Ranking hero alongside the **Majestic overview**, revealing an operator-precedence bug in the template. Corrected the overview expression to give `b02[entry.slug].overview` first priority, then evaluate the legacy fallback within parentheses. CI subsequently passed 5/5.
- These were real caught regressions; do not claim the initial pushes passed.

## Related tools checked against published/in-stock JSON

| Product | Four approved related products |
|---|---|
| Serpstat | Semrush, SpyFu, SE Ranking, Ahrefs |
| SpyFu | Semrush, Serpstat, Similarweb, Ahrefs |
| Similarweb | Semrush, SpyFu, Ubersuggest, SE Ranking |
| Surfer SEO | Frase, NeuronWriter, WriterZen, Semrush |
| SE Ranking | Serpstat, Semrush, Ubersuggest, SEOptimer |

All related records were read from current GitHub JSON and are published/in stock. Mapping is set in `src/lib/product-priority-six.js`. Product SVG icon sets in `src/lib/product-card-icons.js` are all present in the sprite.

## Asset and SEO QA

- Local SVG source files exist for all five. Serpstat, Similarweb, Surfer SEO and SE Ranking use local assets in the hero; SpyFu's current stored branded graphic has not been independently authenticated, so a readable brand-name fallback is preferred.
- Product slugs, status, prices and original checkout values were read back. All five `Product`/breadcrumb schema helpers and canonical source route remain wired.
- Content-specific FAQs are rendered as HTML; product pages' current SEO helper does **not** output a matching FAQPage schema for each product. This is not by itself an SEO error; do not claim it does.
- New source contains no em/en dashes, fabricated reviews, competitor names, account-plan claims or unsupported exact financial outcomes in the product descriptions.

## Actual public HTML spot-check (do not confuse with source QA)

- `/serpstat/` and `/spyfu/` retrieved old batch copy even after the source rewrites, suggesting an old deployed/cached revision; needs fresh browser verification.
- `/similarweb/` web retrieval returned an internal error; no live pass claim.
- `/surfer-seo/` web retrieved an older 3-month-old WordPress version, **not** evidence of the current Astro production build.
- `/seranking/` showed a mixed state (new hero with wrong Majestic overview). The source precedence bug has been fixed but must be checked on a fresh deployment.

**Remaining blockers:** independent Cloudflare production deployment SHA and branch check; desktop/mobile layouts at 375/768/1440 widths; fresh visible headline/overview/guide/example counts; official logo appearance; managed-seat feature confirmation. None of the five is **fully live visual approved** yet.

## Checkpoint
**Source content and design integration done, with CI checks after bugfix. Live visual parity pending.** Do not start claiming 5/5 full Done until production render matches the source.
