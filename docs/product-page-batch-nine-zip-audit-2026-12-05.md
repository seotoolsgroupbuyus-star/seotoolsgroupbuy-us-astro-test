# Product Batch 9: ZIP research, content, technical and QA ledger
Date: 2026-12-05
Internal editorial documentation only; do not render on public pages.

## Scope
Previous completed Batches 1–8 contain 75 product profiles. Batch 9 adds 10 *different* published and in-stock catalog products: midjourney, leonardo-ai, capcut, renderforest, prezi, udemy, skillshare, coursera, scribd, linkedin-learning.

## Primary source
The user-uploaded `seogruopsbuy(20261204-235820).zip` was opened in the container. Nested HTML archives were inspected, including page inventory, saved source text and topic headings. The extracted comparison resides in `/mnt/data/batch9_zip_sources.json` and `/mnt/data/batch9_zip_extract.txt`, local research only. Relevant source pages:
- Midjourney: groupbuyseotools.org full product review (~1842 extracted words), digitavision.com plan comparison (~1248).
- Leonardo AI: groupbuyseotools.org overview (~2829), faisalitebtools.com models/workflow (~2335).
- CapCut: faisalitebtools.com detailed web-only access and editing guide (~2379), digitavision.com (~1568). Their web-only limitations are *seller-specific*, not proof of our own seat.
- Renderforest: seogroupsbuy.com overview (~822), toolspit.com (~715), additional shorter pages.
- Prezi: faisalitebtools.com source (~1380), digitavision.com (~1220), seogroupsbuy.com (~798).
- Udemy: groupbuyseotools.org guide (~2794) plus detailed rights/certificate comparison (~1823).
- Skillshare: groupbuyseotools.org guide (~2393) and related detailed overview.
- Coursera: digitavision.com plan/Plus distinctions (~1611 and ~1329). Generic course-provider pages were not treated as proof of individual account entitlements.
- Scribd: groupbuyseotools.org detailed reading guide (~2428); some groupbuytools.org saved text incorrectly conflates Scribd with themes/plugins, so that source is unreliable for product features.
- LinkedIn Learning: seogroupsbuy.com focused learning-path page (~639), other generic provider archives were treated cautiously.

## New files
- `src/lib/product-batch-nine-a.js` and `src/lib/product-batch-nine-b.js`: 10 independent profiles, features, role-specific audiences, workflows, insights, six base buyer FAQs, eight or nine detailed topic guides, and original overviews.
- `src/lib/product-batch-nine.js`: aggregates the above modules.
- `src/lib/product-batch-nine-expanded.js`: 30 more practical detailed guides (three per product).
- `src/lib/product-batch-nine-extra-faq.js`: 20 additional product-specific buyer FAQs (two per product).
- `src/lib/product-batch-nine-related.js`: four relevant links for each, all 16 distinct target records verified published/in-stock.
- `src/lib/product-card-icons.js`: 40 matching feature icons; symbol IDs checked against `ProductIconSprite.astro`.

## Public rendering
- Same `src/components/BatchProductPage.astro` design and `src/components/BatchProductHero.astro` hero as all earlier batches, no independent CSS.
- `src/pages/[...slug].astro` routes new products to the existing template, and selects their curated alternatives.
- `src/lib/product-page-buying-guidance.js` now addresses course identity, certificates, progress ownership and downloads for educational products, as well as creative product licenses, export and privacy.
- Hero uses brand wordmarks pending verification of real official logo assets, not unrelated promotional posters.

## Wordings and structured checks
- Current selling price for Midjourney remains $10; other nine are $5. Previous $4.99 entries for CapCut, Renderforest, Prezi, Scribd and LinkedIn Learning were corrected. Existing regular price and original contact checkout URLs were preserved.
- All ten SEO titles/descriptions rewritten with product context. Titles do not include the year. No new public content references competitor research hostnames or internal editorial/source notes, and no em/en dashes in new modules.
- Fixed old Udemy and Skillshare $4.95 headings, invalid unlimited-learning claims, and potential ownership confusion in learning CMS rich text.
- Preserved all source-derived capabilities as informative product descriptions, not promises that our seller offers particular premium models, API, image credits, certificates, app versions or educational catalog access.
- All ten source profiles have 4 features, 4 audiences and 4 workflow steps. Together with new expansion, they have 11–12 detailed guides and 8 unique buyer FAQs (before shared purchase FAQs).
- No FAQ question duplicates between base and extra sets in a structural scan. 40 SVG feature icons exist. All curated related slugs published/in-stock.

## Live deployment and entitlements
- GitHub Action success does not prove the Cloudflare production HTML serves the newest build; visually check the ten product pages after deployment and verify at least one of the new detailed guide headings each.
- Confirm actual account license/feature details before stating: Midjourney Relax/GPU, Leonardo specific models and motion, CapCut web versus desktop/mobile, Renderforest website/video tiers, Prezi Video, Udemy certificates/ownership, Skillshare projects, Coursera credentials, Scribd vs Everand catalog or LinkedIn profile-linked completion.
- User-facing feature documentation should not copy other sellers' advertised discounts, portal names, private subscription status, refunds or fake reviews.
- The official product logo verification remains a separate outstanding asset task.

## Final CMS legacy-claim cleanup and live sample
- A subsequent check found unsupported claims in old CapCut rich text about 100% safe access, all premium features, and universal desktop/mobile syncing. These were replaced with feature and payment verification guidance, preserving the page data.
- Udemy legacy wording wrongly implied lifetime shared course ownership, guaranteed named certificates and a direct purchase refund policy for this seller. These statements were qualified or corrected.
- The source-code rendering remains the new BatchProductPage component. Public URL retrieval of Midjourney, CapCut and Udemy still surfaced older layouts/content; the live deployment/caching gate is therefore not marked complete from CI alone.
