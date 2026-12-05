# Ahrefs & Semrush: source-gap closure (2026-12-05)

## Research basis
User ZIP `seogruopsbuy(20261205-161017).zip`, opened as an outer ZIP containing eleven website capture archives (plus competitor baseline). Product HTML directly inspected in the nested archives from DigitaVision, Faisal IT Tools, GroupBuySeoTools, GroupBuyTools, NoxTools, Seogroupsbuy, ToolCookies, Toolspit and Toolzbuy. GFXToolz archive has no HTML file named for either product. `seogroupsbuy.zip` is a second capture of Seogroupsbuy and is not an independent competitor. Legacy site product records `content/products/ahrefs.json` and `content/products/semrush-group-buy.json` were also inspected.

## Ahrefs: source-to-page coverage
- Faisal IT Tools / NoxTools: include/exclude modules and credit restrictions. Central entitlement matrix on the site, which differentiates listed features from unverified modules. Do not copy any competitor allowance, export count, device count or prices.
- DigitaVision and original product record: credits, session workflow and daily budget. Keep the explicit site allowance in the one limits table, not in each guide. Added a budget-planning example without repeating the number.
- Faisal IT Tools / ToolCookies: Link Intersect, broken links, new/lost backlinks and backlinks in context. Added source-specific examples and a lost-links example.
- Seogroupsbuy and GroupBuyTools: content research, keyword groups and geographical targeting. Added clear keyword-cluster and location examples, rather than another generic tools list.
- Legacy JSON: Chrome desktop extension, single-user limitation, excluded Rank Tracker/API, original site refund and setup statements. Listed browser/account conditions in the central table and access instructions. Refund claims, support remedies and billing were not silently restated as current guarantees.
- Added Ahrefs vs Semrush vs Majestic task-based comparison.

## Semrush: source-to-page coverage
- NoxTools and Faisal IT Tools: Keyword Gap, Backlink Gap, Domain Overview, research tasks, tracking and access caveats. Added worked research examples and clear conditional module matrix.
- ToolCookies: keyword overview -> expansion -> intent grouping -> gaps. Added distinct city-service keyword and two-competitor examples.
- Seogroupsbuy and GroupBuyTools: PPC and content marketing alongside organic SEO. Added a separate organic-vs-paid example without treating ads as proof of sales.
- Original Semrush product JSON: list price and durations, basic workflow, onboarding, beginner mistakes and client audits. Preserved existing starting price and route; left additional billing periods for checkout verification because old static content may differ from current checkout.
- Added Semrush vs Ahrefs vs SE Ranking task-based comparison, a free-vs-managed decision guide and client technical-audit handoff.

## Rules applied
- Keep hero and commerce information intact, with one primary explanation of prices, allowance and feature permissions in the central limits table.
- No competing vendor names, research sources, comments, internal audit notes, unverified savings or provider-specific offer prices in public product copy.
- Product feature headings are an orientation; practical examples describe independent decisions and outcomes instead of repeating the feature-card descriptions.
- Conditional vendor features are not marked as included.
- Preserve all approved slugs, payment URLs, metadata, price source and related-product routing.

## Repository files changed
- `src/lib/product-priority-seo-practical.js`: original extended examples, account guidance, product comparisons and entitlements.
- `src/components/BatchProductPage.astro`: render detailed content for only the Ahrefs and Semrush pages; retain ordinary sections for all other products, suppress duplicate transactional FAQs for the two and consolidate repeated limit cards.
- Earlier individual changes to `src/lib/product-priority-six.js` and `src/lib/product-priority-six-details.js` remain in place.

## Verification boundary
GitHub build and site verification checks succeeded on source commit `b795ff26`. GitHub Actions success means source-level compilation and tests, **not** proof of live deployment. Independent public-page mobile/desktop review and live deployment parity remain to be established; public crawler may show the older version until the deployment updates.
