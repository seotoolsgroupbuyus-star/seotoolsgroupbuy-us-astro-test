# Moz Pro: second-pass live/source QA and corrections (5 Dec 2026)

Scope: `/moz/`. This report supplements `docs/moz-main-product-22-step-source-audit-2026-12-05.md`.

## Evidence actually read
- Public production HTML at `https://seotoolsgroupbuy.us/moz/`, retrieved December 5, 2026.
- Live page displayed feature grid, audiences, workflow, central entitlement table, seven worked examples, tool comparison, four related products and five FAQs.
- Original `content/products/moz.json`, current `src/components/BatchProductPage.astro` and `BatchProductHero.astro`, `product-batch-one-*.js`, `product-priority-seo-practical.js` and related routing.
- Nested HTML pages from the exact user archive `seogruopsbuy(20261205-161017).zip` reopened. Moz-relevant captures were found in groupbuyseotools.org, groupbuytools.org, noxtools.com, seogroupsbuy.com, toolcookies.com, toolspit.com, toolzbuy.com. DigitaVision had a Moz Black Friday blog page, not a dedicated Moz group-buy offer. The secondary Seogroupsbuy ZIP is a duplicate website capture. Missing Moz filenames do not imply those competitors offer the tool.

## Confirmed differences

| Category | Live evidence before fix | GitHub correction | Status |
|---|---|---|---|
| Hero price | Old live HTML rendered a small 'Starts at $5' strip plus main $5 purchase card | Current source deliberately suppresses extra hero strip for Moz; $5 purchase card retained | Source fixed; fresh live render still needed |
| Overview | Live HTML used older general Moz copy; current GitHub had a more specific overview | Current source prioritizes `prioritySeoPractical.moz.overview` | Source fixed; deployed cache/version parity pending |
| Related links | Old live HTML included Indexification and omitted KWFinder | Current routing prioritizes `prioritySixRelatedSlugs.moz = [ahrefs, semrush-group-buy, majestic, kwfinder]` | Source fixed; live parity pending |
| Deep-guide overlap | Four expert topics repeated the preceding feature/overview sections | Moz-only curated six-guide module addresses Keyword Priority, lost links, Spam Score judgement, MozBar, on-page work and Moz Local vs Moz Pro | Source fixed |
| Generic prompts | Shared page boilerplate said 'start with a small test' and 'work on a defined project' | Moz-specific crawl/DA and Search Console guidance replaces these in this page only | Source fixed |
| Old legacy claims | HTML excerpts claimed instant activation, 24-hour refunds and complete data privacy without current verification | Removed unsupported promises from excerpt/short description; source price and contract links preserved | Source fixed, policy confirmation still needed |
| Meta description | Old description implied rank tracking and called offer 'perfect' | Rewritten with Keyword Explorer/backlinks/DA focus, $5 and availability caveat | Source fixed |
| Headings and pricing | Live had one H1 and $5 monthly. Payment portal explicitly lists Moz at $5 monthly, $13 quarterly, $25 per 6 months and $50 yearly; old CMS listed $12/$20/$35 for longer terms | Updated only legacy duration labels to match active linked checkout; monthly $5 and route preserved | Price copy reconciled to portal; checkout behavior still not tested |
| CTA | Live Order Now resolves to the known payment portal | Existing external URL untouched | Source/live link confirmed, checkout selection not tested |
| Related product availability | Ahrefs, Semrush, Majestic, KWFinder have published in-stock records | Explicit four-related mapping | Source checked |
| Schema | Route passes product and breadcrumb schema helpers and canonical URL | Check exact emitted JSON-LD and FAQ parity after deploy | Pending independent rendered inspection |
| Image assets | Local logo map references `/assets/images/hero-logos/moz.png` | Hero chooses matched local asset for Moz | Source checked; screenshot pending |

## Copy review rules
- No long em/en dashes in new Moz practical content.
- No exposed competitor/source ZIP names or research notes in public new modules.
- Do not mistake Moz Domain Authority or Spam Score for Google signals, absolute link penalties or a prediction of visitors.
- New advanced guides were written to add separate tasks, not reword feature cards.
- Provider's official feature list is not proof of managed-seat rights. No guaranteed campaigns, exports, API, Moz Local or rank tracking.
- No fake reviews, uptime promises, discount claims or competitor prices.

## Files changed in second pass
`src/lib/product-priority-seo-practical.js` (6 distinct advanced topics);
`src/components/BatchProductPage.astro` (Moz-only guide selection and specific text);
`content/products/moz.json` (legacy promotional claim cleanup and metadata).

## Completion rule
Source-level completion can be recorded when all five GitHub workflows on the *latest content SHA* pass. **Full live Done remains pending** until fresh actual production HTML matches the last source revision, mobile/desktop layout and logo are inspected, and service/checkout features are confirmed.

## Payment-portal reconciliation addendum

The public Order Now route leads to `https://pay.seotoolsgroupbuy.us/` and offers Moz monthly $5, three months $13, six months $25 and twelve months $50 as of the live check on December 5, 2026. The legacy CMS had $12/$20/$35 for the longer terms. Updated `excerpt` and `shortDescription` to use the linked portal's labels, leaving the base product price at $5 and preserving checkout. This is **not** a test purchase or proof of processing/payment completion. No pricing from competitor ZIPs was adopted.
