# Batch 7 ZIP vs published-template content parity re-audit
Date: 2026-12-05
Status: comparison completed; corrections NOT yet implemented from this audit. Internal document, never render on public pages.

## Sources directly examined
User upload seogruopsbuy(20261204-235820).zip, nested HTML archives:
- SpyHero: groupbuyseotools.org HTML, ~1,877 extracted words
- Ad Ecommerce: groupbuyseotools.org HTML, ~192 words
- InVideo: digitavision.com HTML (~1,309) and toolcookies.com HTML (~576)
- You.ai: digitavision.com HTML (~437)
- ElevenLabs: toolcookies.com HTML (~275) and faisalitebtools.com HTML (~1,923)
- AdSpy: digitavision.com HTML (~388) and toolcookies.com HTML (~587)
- Ecomhunt: seogroupsbuy.com HTML (~785)
- Pictory: digitavision.com HTML (~556) and toolcookies.com HTML (~501)
- BigSpy: groupbuyseotools.org HTML (~1,634)
- vidIQ: digitavision.com HTML (~1,286) and toolcookies.com HTML (~645).
These are extracted source text lengths, not strictly article-only word counts. They contain navigation, pricing and sales claims; length alone does not measure quality.

Current code reviewed: src/lib/product-batch-seven-a.js, -b.js, product-batch-seven-overview.js, product-batch-seven-included-verified.js, and src/components/BatchProductPage.astro.
Current Batch 7 authored content averages roughly 700–815 words per product across profile, overview, features, included, audiences, workflow, guide, FAQs, and deep dives before generic shared template copy. Ten products are uniformly structured with 4 feature cards, 4 audience cards, 4 workflow steps, 2 insight cards, 7 feature-detail cards, 5 editorial FAQs; section style is identical to batches 1–6 by shared component.

## Verdict
Design and section architecture: YES, same shared Astro template.
Source-informed core-topic coverage: YES, most main tools and use cases covered.
Exact or complete competitor-page topic parity: NO.
Commercial promises or access arrangements from competitors must NOT be transplanted. Do not reproduce their vendor claims, discounted prices, seller-specific refund windows, payment methods, extensions, private plan entitlements, unlimited searches, review scores, or trademark references as statements about this seller.

## Product gap matrix (prioritized)
1. SpyHero: source explicitly treats Facebook, YouTube and native ad research separately, lists native-ad search dimensions (network, niche, offer, domain, affiliate ID, campaign duration), presents ad database context, detailed affiliate/ecommerce research, advantages/limitations and pros/cons. Current page uses generic 'social/native' and filters, no dedicated channel comparison or precise conditional search-fields explainer; only 7 detail cards vs a 23-heading source. HIGH content depth gap. Add one substantive section per verified research modality, an example native-ad search and real pros/cons without adopting source's unverified database size/price.
2. Ad Ecommerce: source is only ~192 words and references a different product (AdPlexity) as separate; no credible exact current software identity, features, or private entitlements. Current page is already longer but has speculative feature descriptions. VERIFICATION BLOCKER, not word-count gap. Do not advertise specific module availability until product identity verified; consider contact-only informational copy.
3. InVideo: source explains Studio (templates, stock library, browser tools, brand colors, scene edit) vs separate InVideo AI, fair-use, and specific access FAQs. Current page correctly separates them, covers templates/scenes/export but lacks an in-depth brand tools walkthrough and concrete Studio-vs-AI selection table. MEDIUM; source's seller-specific access, prices and 48-hour guarantee not transferable.
4. You.ai: only a brief generic source. Current page already covers writing, prompts, research and privacy more thoroughly than ZIP. LOW editorial gap but HIGH product-identity uncertainty. Avoid inventing models, tools, APIs or exact account access. Verify dashboard/product before definite promises.
5. ElevenLabs: longer source distinguishes Creator vs other plans, Instant vs Professional Voice Cloning, long-form Studio, text-to-speech workflow, dubbing, audio quality such as 192 kbps as a particular third-party offered-plan claim, commercial rights, usage credits and direct-vs-shared. Current page mentions major feature families but lacks plan-dependent feature comparison, a worked text-to-speech script and pronunciation/settings example, clear clustering of instant/professional cloning, and separate commercial-rights FAQ. HIGH depth gap. No guarantee that OUR seller offers a Creator plan, 192 kbps, advanced cloning or credit amount.
6. AdSpy: current page covers Facebook/Instagram, filters, ad creatives and buyer guidance. Source has step-by-step sample filtering by advertiser, country, date range, engagement and landing pages, plus direct-vs-shared and access FAQ. MEDIUM: expand concrete search walkthrough, make platform distinction explicit; do not assert seller's refunds or price.
7. Ecomhunt: current page covers curated ideas, targeting, costs and validation. Source adds a very concrete 3-creative low-budget test sequence and follow-on scaling rules. MEDIUM-LOW: add precise example testing worksheet and decision gates; do not promise source's same login/feature limits.
8. Pictory: current page covers script/article/long recording, captions/stock/export. Source gives concrete three-input comparison (script, article URL, long video), scene review and branding/music/voice workflow. MEDIUM-LOW: add input-to-output decision table and caption QA example, not seller-specific entitlements.
9. BigSpy: source names platforms Facebook, Instagram, Google, YouTube, TikTok, Pinterest, X/Twitter, Yahoo conditionally; distinguishes media format and niche/ecommerce/affiliate use cases, detailed step-wise competitor analysis, advantages and cons. Current page says multi-platform generically, covers filters and hooks but lacks network-by-network guidance and worked competitor creative vs offer analysis. HIGH depth gap. Avoid implying every channel is enabled on our account and exclude fabricated ratings ('9/10').
10. vidIQ: source distinguishes Boost shared access vs Personal ID, not connecting a personal YouTube channel, and credit-based features not guaranteed (one seller says excluded entirely). Current page rightly cautions, covers keyword/channel ideas but lacks explicit Boost shared vs private plan comparison and detailed video SEO metadata checklist and concrete keyword selection example. HIGH-MEDIUM gap. Do not adopt another seller's exact credit statement, refund or login process.

## Cross-cutting gaps
- Same 4/4/4/2/7/5 content block counts across all 10. The layout is consistent but the uniform editorial structure can appear formulaic. Vary depth and topic modules per product while preserving CSS/layout.
- Same generic buy steps, broad limitations, and direct-vs-group table across pages, albeit with some feature-based dynamic text. Need product-specific operational detail, only where it can be substantiated.
- Source discussion of pricing, private logins, plan identity, fair-use, credits, availability, and refunds pertains to other vendors; cannot be copied to our site. Verify with first-party seller's terms before any exact claims.
- Official logos and live desktop/mobile deployment not in this content comparison. Passing prior GitHub build is not evidence of exhaustive visual QA.
- User-facing new content modules contained no exact external source-domain names or typographic em/en dashes in code scan.

## Proposed closure order
P0: Verify seller's exact Ad Ecommerce and You.ai product identities and actual access, and the InVideo Studio/AI seat distinction.
P1: Deepen SpyHero, ElevenLabs, BigSpy, vidIQ using actual source topics without borrowing false claims.
P1: Add concrete workflows to AdSpy, InVideo, Ecomhunt, Pictory and missing FAQs.
P2: Audit repeated generic text, FAQ answers and rendered word/heading counts against source coverage.
P2: CI, link checks, and manually inspect full pages once deployed.
