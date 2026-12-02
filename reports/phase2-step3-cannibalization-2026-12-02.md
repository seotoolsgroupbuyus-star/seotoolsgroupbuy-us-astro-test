# Phase 2 — SEO Step 3: Cannibalization, SERP Overlap & Query Deserves a Page
Date: 2026-12-02
Website: https://seotoolsgroupbuy.us/
Basis: AI Website Build & Semantic SEO Master Playbook, Phase 2 SEO Step 3 (PDF page 8)
State: **Source-based overlap audit completed; actual GSC cannibalization confirmation pending**

## Evidence and scope

- 202 published, non-homepage content records (175 products, 11 posts and 16 other pages) inspected using **published SEO titles**.
- Exact normalized duplicate SEO-title groups: **0**.
- Lexical title-overlap candidates: **13 pairs**. This is a heuristic signal, NOT proof of competing Google rankings.
- Manually curated commercial/informational intent pairs: **6**.
- Missing: GSC Queries+Pages export / ranking URL swap history, target keyword list, and live top-ten SERP overlap snapshots. **No GSC impressions, positions, traffic shares or SERP-overlap percentages are claimed.**
- No pages merged, canonicalized, noindexed, unpublished, redirected or rewritten.

## Priority QDP / potential cannibalization table

The column "Merge & 301 these URLs" intentionally says **none authorized** because observed rankings and identical user intent have not been established.

| Priority | Keep primary URL pending evidence | Other candidate URL | Merge & 301 these URLs | Reason / intent match | New distinct page needed? |
| --- | --- | --- | --- | --- | --- |
| P1 | /get-stencil/ | /stencil/ | None; verify first | Both appear to sell the **same Stencil/Get Stencil design service**. Both published product pages and price records are near-identical in structure; /get-stencil/ has ~2,142 content characters while /stencil/ has ~139 (not a quality verdict). Inspect buyer terms and GSC query-page results first; if same actual offer and search intent, consider carefully controlled consolidation later. | No new URL indicated |
| P1 | /shop/ | /single-tools-list/ | None; verify first | Both URLs render the **same ToolsMarketplace component** in current Astro code. SEO titles differ, but the actual tool listing/filter interface is the same. Google indexing overlap needs GSC before deciding canonical/specific page positioning. | No new URL indicated |
| P1 | /content-and-writing/ | /ai-content-labs/, /peppercontent/, /peppertype/, /rytr-me/ | None; verify first | Generic "Content and Writing" product label resembles a *category*, while the other URLs are vendor-specific offers. Its content field is extremely short. Confirm whether it represents a distinct purchasable bundle before classification/consolidation. | No new URL indicated |
| P2 | /ahrefs/ | /ahrefs-review/ | None | Purchase access vs editorial review are different intents; a SERP search for "ahrefs group buy" vs "ahrefs review" must be compared before any convergence decision. | No |
| P2 | /how-seotoolsgroupbuy-us-works/ | /step-by-step-guide-joining-a-group-buy-for-seo-tools/ | None | Provider service explanation vs how-to guide; distinguish actual user task. | No |
| P2 | /seo-group-buy-tools-vs-free-seo-tools-which-one-is-worth-it/ | /group-buy-vs-standard-subscriptions-for-seo-tools-which-is-right-for-you/ | None | Free-tools comparison vs direct vendor subscription comparison. Similar commercial research stage but distinct comparator. | No |
| P2 | /your-ultimate-guide-to-affordable-group-buy-tools/ | /the-best-seo-tools-to-use-with-group-buy-services/ | None | General beginner guide vs product-choice list; needs evidence of same SERP intent. | No |
| P2 | /seotooladda-review/ | /seotoolsgroupbuy-us-the-best-seo-tools-adda-alternative-in-2025/ | None | Competitor review vs alternative-provider comparison; verify live SERP overlap and real differentiation. | No |

## Brand-specific product pairs that are **not automatically cannibalization**

Title similarity pairs include /ecomhunt/ vs /pexda/, /lumen5/ vs /pictory/, /keyword-eye/ vs /keywordrevealer/, /spinrewriter/ vs /wordai/, /closerscopy/ vs /smartcopy/, /adspy/ vs /spyhero/. These name **different vendor products**, so shared capability keywords alone do not justify merging their product URLs.

## QDP and SERP-overlap protocol

1. Prefer **one URL for each distinct purchasable product/offer**. Do not create a second URL for a mere wording variant of the same named offer.
2. Keep **transactional product pages** and **independent informational reviews** separate when they answer different tasks.
3. For catalogue pages, check whether /shop/ and /single-tools-list/ serve distinct user journeys and whether Google returns the same URLs for "seo tools group buy shop" and "single seo tools list" before a canonical/merge change.
4. Use GSC **Search results → Queries and Pages** with query/page-level data to identify any term receiving impressions/clicks from multiple site URLs and how URLs shift over time. Separate brand-name queries from generic category queries.
5. For ambiguous pairings collect real **Top-10 Google SERP snapshots** using matched location/device and search intent. **Do not invent a SERP overlap score.**
6. Only after measured overlap plus duplicate user intent should a potential primary URL, 301 and internal-link migration be proposed for user approval.

## Next actions

- **P1 verification, not site edit:** Compare the actual product/access modes and source intent of /get-stencil/ and /stencil/; check business choice before any canonical/301 recommendation.
- **P1 verification, not site edit:** Record why /shop/ and /single-tools-list/ are both indexable despite rendering the same marketplace component.
- **P1 on hold by user:** Do not rewrite thin product content or FAQs to address QDP; owner deferred content.
- **Data later:** Request GSC Queries+Pages when owner provides it; no need to delay the next source-code-based Phase 2 Step 4 internal-link audit.

**Step status:** Completed as source-SEO-title / intent candidate inventory. **Google ranking cannibalization NOT proven**, and all merges/301/noindex actions remain blocked by missing query/page evidence and user approval.

## Artifacts
- GitHub run: https://github.com/seotoolsgroupbuyus-star/seotoolsgroupbuy-us-astro-test/actions/runs/46779498249
- Full 13-pair list: reports/phase2-step3-overlap-inventory.json (GitHub Actions artifact)
