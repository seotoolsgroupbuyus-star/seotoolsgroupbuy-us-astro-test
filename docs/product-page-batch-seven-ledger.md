# Batch 7 implementation ledger
Updated: December 5, 2026
Internal project maintenance only. This document must not render on public product pages.

## Corrected batch membership
The earlier draft accidentally selected Frase and WordAI, both already present in Batch 1. They were excluded before implementing Batch 7. The completed Batch 7 list is:
- spyhero ($10)
- ad-ecommerce ($10)
- invideo-io ($5)
- youai ($5)
- elevenlabs ($10)
- adspy ($10)
- ecomhunt ($5)
- pictory ($5)
- bigspy ($10)
- vidiq ($5)
All ten were verified as published and in-stock product JSON records at implementation time.

## Reference ZIP research, source distinction
Upload: seogruopsbuy(20261204-235820).zip. Read actual HTML, not just filenames or headings.
- SpyHero: groupbuyseotools.org feature/landing-page/filter research and workflows
- Ad Ecommerce: groupbuyseotools.org older, sparse vendor-ambiguous product description. Do not infer AdPlexity inclusion, supported networks, unlimited data or specific filters.
- InVideo: digitavision.com and toolcookies.com Studio descriptions. Studio and InVideo AI are different account products; do not promise AI credits.
- You.ai: digitavision.com description as general conversational productivity assistant. Exact models and dashboard identity not verified.
- ElevenLabs: toolcookies.com, faisalitebtools.com. Text-to-speech, voice selection, cloning, dubbing, voice editing; avoid guaranteeing advanced tier entitlements.
- AdSpy: digitavision.com, toolcookies.com, groupbuyseotools.org. Social ad creative research, filters, examples, workflow.
- Ecomhunt: seogroupsbuy.com and groupbuyseotools.org. Curated product ideas, targeting/ad insights, independent validation.
- Pictory: digitavision.com and toolcookies.com. Scripts, video repurposing, captions, licensing and exports.
- BigSpy: groupbuyseotools.org, research across several platforms, creative comparison and filter limits.
- vidIQ: digitavision.com and toolcookies.com. YouTube keyword research, video ideas, channel analyses, credits and personal-account distinction.
The original content is rewritten in independent prose. All competitor references remain in this internal ledger, not public copy. Do not import their price claims, external service guarantees or source names into product pages.

## Implementation
- src/lib/product-batch-seven-a.js and -b.js contain ten distinctive profiles, feature lists, audiences, workflows, product insights, FAQs and deep-dive sections.
- src/lib/product-batch-seven.js combines these and exposes the same export contract as prior completed batches.
- src/lib/product-batch-seven-included-verified.js holds 40 distinct descriptions separate from the Feature card copy.
- src/lib/product-batch-seven-overview.js holds ten standalone overviews to avoid repeating the hero.
- src/lib/product-batch-seven-related.js curates four adjacent products each, rendered in a single Related Tools section.
- src/components/BatchProductPage.astro renders all of these through the existing approved design with no new CSS or template style.
- src/pages/[...slug].astro routes Batch 7 profiles through the shared product component.
- src/lib/product-card-icons.js holds contextual feature icons using the existing local SVG sprite.
- src/lib/product-page-buying-guidance.js provides category-aware limits, access explanation and purchasing help.
- SEO titles and description fields, image alt text and natural product H1 labels adjusted for all ten published records. Original prices, slugs, publish status and external purchase destinations retained.
- Wordmark fallback used for Batch 7 until legitimate original brand logos can be verified. Do not reuse third-party promotional posters.

## Product content and safety checks
Ensure every product has:
- One accurate hero, independent overview and four named features with matching icons.
- Distinct What's Inside descriptions, four relevant audiences, four task steps, actual limits and buying steps.
- Direct-versus-group access comparison, price and plans, practical guide and detailed tool-specific explanations.
- Four relevant published related products and matched FAQs, without duplicated Related Tools sections.
- No source or archive-name leakage, copied price/uptime claims, fake user reviews, unrelated marketing notes or made-up service entitlements.
- No unnatural em/en dashes or invalid sub-$5 product prices. Preserve meaningful hyphens in names, URLs and technical terms.

## Verification signoff
Automated GitHub Actions and site rendering must be confirmed on the final code commit. Official logo replacement and hands-on production desktop/mobile and payment flow checks are separate unfinished gates, unless separately evidenced.
