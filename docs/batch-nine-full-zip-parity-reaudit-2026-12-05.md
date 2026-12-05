# Batch 9 full ZIP HTML content, SEO, design and route re-audit
Date: December 5, 2026
Internal project QA only. This document must not appear in published product content.

## Audit basis and scope
Examined the user's exact source archive `seogruopsbuy(20261204-235820).zip` and the text/heading extracts of saved HTML product pages from its nested website archives. Primary references included Midjourney and Leonardo from groupbuyseotools.org, CapCut and Prezi from faisalitebtools.com, Renderforest from seogroupsbuy.com, Udemy and Skillshare from groupbuyseotools.org, Coursera from digitavision.com, Scribd from groupbuyseotools.org, and LinkedIn Learning from seogroupsbuy.com, with secondary provider sources considered selectively.

Compared with current GitHub content modules, actual product records, shared Astro components, SVG symbols, related links, product metadata, JSON-LD and live response spot checks. The source pages contain resale offers, private account arrangements, false or generic tool descriptions, estimated discounts, and old prices which are not transferable to our listings.

## Honest parity verdict
- The core product workflows, practical explanations, related concepts and important buy-access limitations are represented in our authored independent content.
- Literal paragraph-for-paragraph parity is neither claimed nor desired. Some reference pages run to 2,000+ extracted words but contain boilerplate, third-party sales claims or irrelevant duplicated sections.
- Previously underdeveloped decisions and examples were identified and closed with new modules. Some account-specific entitlements remain legitimately unverified.
- Our content follows the same approved BatchProductPage and BatchProductHero style as the prior eight batches. No alternative page design or new major sections were introduced.

## Source-topic gaps closed (product by product)
- Midjourney: GPU/queue/Relax plan budgeting, visual brief, account privacy and a repeatable brand visual campaign.
- Leonardo AI: real prompt and character consistency guidance, product-accuracy checks, model and image guidance limits, private training/credits decisions.
- CapCut: web versus desktop/mobile entitlement, captions versus voice generation, mobile export and shared-client privacy, reproducible 30-second editing test.
- Renderforest: video, mockup, logo and website module distinctions, campaign kit and template rights.
- Prezi: zoom-path storyboard, shared-account document safety, presenter video and accessibility.
- Udemy: exact course/ownership/certification, account stability, version-aware practice, independent skill evidence and direct-seat decision.
- Skillshare: class/project creation, privacy, continuity, seller access/support and portfolio progress.
- Coursera: Plus versus personal versus shared enrollment, certificate and assessment identity, time-limited program planning.
- Scribd: Scribd document service versus Everand books/audio, author/version reliability, document copyright and research verification.
- LinkedIn Learning: role-specific paths, skill evidence, profile identity and separation of shared learning records.

## Implementation
- Existing Batch 9 files: `src/lib/product-batch-nine-a.js`, `-b.js`, `-expanded.js`, `-extra-faq.js` plus normal aggregator and related module.
- Added `src/lib/product-batch-nine-zip-closure.js` (29 original source-topic cards).
- Added `src/lib/product-batch-nine-zip-faq-closure.js` (12 additional buyer FAQs).
- Added `src/lib/product-batch-nine-worked-examples.js` (16 longer practical, product-specific worked examples).
- Connected all via `src/components/BatchProductPage.astro`; no existing cards were removed.
- Thus per product after closure there are 14–15 original + ZIP topic guides and a variable number of deeper worked-example guides. All previous four features, four audiences, four workflow steps and original overviews remain.

## Product category corrections
Fixed inherited irrelevant product category assignments while retaining established category slugs and `product_type=external`:
- Midjourney: AI tools, Designing tools, Graphic Designing tools (removed irrelevant writer/SEO/video and unrelated categories).
- Leonardo AI: AI tools, Designing tools.
- CapCut and Renderforest: Videos Tools, Designing tools.
- Udemy, Skillshare, Coursera, LinkedIn Learning: online-courses-tools only.
- Scribd: writing-tools only; it is a document/reading product, not an SEO tool.
- Prezi remained designing-tools.
No product slugs, existing purchase/contact paths, inventory flags, price values or published status were changed by this taxonomy pass.

## Technical SEO and image hygiene
- Current product SEO titles and meta descriptions in JSON were present for all ten. Verified canonical and breadcrumb components reuse actual URLs.
- Identified that `SiteLayout.astro` could prefer stale migration-baseline OG/Twitter titles for non-home pages. Added `preferCurrentSocial` prop, enabled only on Batch 9 products through the product route, so the corrected SEO titles/descriptions also drive social previews.
- Identified seven Batch 9 products with clearly unrelated/generic legacy featured-image filenames (Midjourney WhatsApp image, Leonardo/Prezi/Scribd SEOPTIMER names, Udemy/Coursera Exploding Topics and LinkedIn Learning Heading image). These are **not verified as authentic product logos**.
- Rather than display misleading branding, Batch 9 related cards fall back to a same-size letter/wordmark for those slugs. Social images are omitted for those unverified records, and their JSON-LD Product schema excludes the unrelated image property. Other legitimate-looking existing images remain subject to verification. Original media file paths were preserved in the CMS records for future proper replacement.
- Added minimal `.qb-tool__logo-fallback` styling that preserves 52px layout; no new hero or major CSS design.
- Actual official product logos and OG images remain a separate asset verification task; do not substitute inaccurate stock posters.

## Price, SEO and content quality checks
- All ten products are published and in stock. Midjourney current price remains $10; the other nine are $5.
- Previous 4.95/4.99 legacy phrases and unsupported Udemy lifetime ownership/certificates, CapCut 100% safe/premium access, and other identified claims were cleaned in previous Batch 9 work.
- Current product JSON has no old sub-$5 price strings, no source-domain/research-note leaks, and no typographic long dashes in the reviewed raw product content.
- New authored Batch 9 modules have no competitor source website names, long dashes, or known duplicate exact FAQ or detailed-guide headings. Supported SVG sprite symbols are valid and four relevant related slugs per page were previously checked as published/in stock.
- Current source-text review did not find evidence to guarantee specific image model credits, API access, private image generations, named certificates, permanent course ownership, multi-device CapCut or bundled Scribd/Everand access.

## Live verification caveat
Current fetches of Midjourney, CapCut and Udemy show the approved new shared layout and $10/$5 prices. One Leonardo result returned an old crawler snapshot, so it is not sound to infer all pages are outdated or live from that snapshot. New closure guide headings and category/social data must be confirmed after the relevant production deployment. Passing automated source and Astro tests is not the same as pixel-perfect desktop/mobile review or actual checkout completion.

## Final correction: natural learning-specific buyer copy
A live Udemy spot check revealed formulaic phrases in the shared buying guidance, such as treating learning projects like generic exported tool reports, and repeating two features joined by multiple 'and' clauses. `src/lib/product-page-buying-guidance.js` now gives education and document services appropriately specific advice on course/catalog availability, certificate identity, personal progress, downloads and independent practice. Creative products also receive a natural sample-and-export instruction instead of an awkward concatenation of a category label with the word 'task'. The shared template structure is not changed.

## Current public response status
Live crawler snapshots of Midjourney and Udemy show the new approved product design, correct base prices and the original Batch 9 feature guides. They do **not yet show** the later ZIP-closure guides, worked examples or corrected Udemy category in the public response. These are committed in the source repository but production deployment freshness remains unverified. A Coursera result was older and should not be used as proof of today's live state.

## Signoff
The final content code revision is acceptable if GitHub Actions for Astro build, CMS integration, internal-link/crawl audit, offline readiness and website verification pass. Keep production deployment/cache visibility, genuine logo replacements and exact independent-seller account entitlements as explicit remaining gates instead of presenting them as completed.
