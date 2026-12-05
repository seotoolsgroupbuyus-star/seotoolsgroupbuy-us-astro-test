# KWFinder second-pass QA and five-product batch migration

**Date:** 2026-12-05. **Product:** `/kwfinder/`. **Price/checkout:** out of scope; untouched.

## Evidence checked directly
- Actual user ZIP `/mnt/data/seogruopsbuy(20261205-161017).zip`, opened nested original KWFinder HTML from **four independent sites**: DigitaVision, GroupBuySeoTools.org, Seogroupsbuy.com and Toolspit.com. The second `seogroupsbuy.zip` was identical duplicate, not an extra independent source.
- The competitor topic inventories include access methods, entitlements, long-tail research, Keyword Difficulty, location and language, SERP overview, questions and suggestions, audience applications, comparisons and limitations.
- Original published/in-stock `content/products/kwfinder.json` (27k+ characters of legacy HTML) and current Astro modules `product-batch-one*.js`, `product-kwfinder-priority.js`, practical module, hero, the page template, related products and logo mapping.
- Public `https://seotoolsgroupbuy.us/kwfinder/` retrieved as a current crawl but displayed **old copy** (for example: 'Find more focused keyword opportunities', generic features and duplicate keyword-guide cards). That does **not** prove the latest GitHub revision is deployed. See live retrieval dated 5 Dec 2026.
- Mangools official docs checked for product specifics: KWFinder keyword ideas/KD/local SERP; SERPChecker, SERPWatcher, LinkMiner and SiteProfiler are distinct Mangools tools. Vendor availability is not an independently managed account entitlement.

## 22-step gates summarized

| Gate | Result | Action / blocker |
|---|---|---|
| Product status | Published and in stock | Original slug and status retained |
| Price / order | **Excluded** at owner's direction | Original JSON and payment route untouched |
| Source HTML | Actual named pages read in ZIP | Four independent source sites; duplicate archive excluded |
| Original valuable content | Read original rich HTML | Retained keyword concepts; not copied unverified coupons or old deals |
| Hero/profile | Replaced generic descriptions in scoped module | New distinct feature names, short overview |
| Four audience cards | Dedicated niche, local, consultant, ecommerce cases | New source precedence |
| Four workflows | Goal, variations, SERP inspection, keyword mapping | New source precedence |
| Feature and limits | KWFinder vs other Mangools apps, query caps/export conditional | Structured terms table |
| Buying help | Three scoped steps, including safe trial of one keyword | Final second-pass edit at content SHA `2478f3d5` |
| Deep guides | Eight curated KWFinder guides | No appended old overlapping guides for KWFinder |
| Worked examples | Six distinct cases | Local service, niche publisher, ecommerce, low-KD choice and measured results |
| Comparison | KWFinder vs Ubersuggest vs Semrush | Task based; no new price claims |
| FAQ | Five new questions, template auto-price/order FAQ suppressed | No repeated transactional auto-FAQ |
| Related links | Ubersuggest, Semrush, Mangools, SE Ranking | All four previously verified published/in stock |
| Logo | Existing `kwfinder.svg` contains Mangools wordmark, not verified KWFinder-specific brand | Use readable name fallback; authentic product logo **pending** |
| Icons | Uses existing product SVG sprite mapping | Source compiled; viewport result pending |
| Copy audit | New copy has no source names, long dashes or generic repeated intro pattern | Check any remaining live legacy copy after deploy |
| Technical SEO | Route uses canonical plus product/breadcrumb schema helpers; title from existing JSON | Actual emitted schema and H1/FAQ parity need fresh render |
| Build | Content SHA `2478f3d5`: **5/5 GitHub Actions success** (Astro, offline, CMS, internal linking, website verification) | Source-only proof |
| Live desktop/mobile | **PENDING** | Live crawl still old; no independent viewport screenshot, layout/scroll reveal/table proof |
| Commercial truth | Managed Mangools features and limits not independently verified | Never promise all five apps |
| Final sign-off | **SOURCE READY / LIVE PENDING** | Do not mark fully Done without fresh deployment and visuals |

## Batch structure change (owner-requested)

**174 queued products → 35 batches of up to five**, all original rows and per-product statuses preserved in the master ledger. **B01:** QuillBot, Moz, Ubersuggest, KWFinder, Majestic. Four have source audits; Majestic is the next individual product. B02 begins with Serpstat, SpyFu, Similarweb, Surfer SEO and SE Ranking.

The remaining queue is preserved in `docs/product-audit-master-batch-ledger-2026-12-05.md`. This report does not claim all products were updated or that B01 has final live visual sign-offs.
