# Batch 6 and Batch 7 comparative re-audit — 2026-12-05

Scope: current main branch code compared with product-batch-four/five audited patterns and the uploaded seogruopsbuy(20261204-235820).zip. This is a source/code audit only; no claim of full desktop/mobile rendering, live purchase checkout, or successful CI run.

## Proven status
- Batch 6: 10 product profiles in src/lib/product-batch-six.js: aiseo-ai, bramework, copygenius, hyperwrite-ai, katteb-ai, nichess, smodin, stealthwriterai, hixai, topicmojo. Each has a base profile, editorial and deep-dive block. Audited audience/workflow/insight overrides exist in src/lib/product-batch-six-audited.js. These are referenced by src/components/BatchProductPage.astro.
- Batch 7: docs/product-page-batch-seven-ledger.md selects 10 products (spyhero, ad-ecommerce, invideo-io, youai, elevenlabs, frase, adspy, ecomhunt, pictory, wordai). src/lib/product-batch-seven.js does not exist and the shared template does not import Batch 7. Only the research ledger and four pricing adjustments were committed as of this audit. Do not describe Batch 7 product content as complete.
- Batch 4 and 5 have separate 'Included' copy and extensive additional audited sections. The shared template intentionally retains these additions.

## P0 — verified editorial defects
1. Batch 6 duplicate rendered feature descriptions: src/components/BatchProductPage.astro sets 'included' for Batch 6 to batchSixProfiles[slug].features.map(x=>x[1]) (around line 67). The Features cards already render f[1] (line 94); What's Inside (line 95) renders included[i]. This repeats the same content, whereas batches 4 and 5 use independently authored included descriptions. Write unique, feature-specific included text for all 10 products and wire it to the template.
2. Batch 7 content is not implemented; no page-level claim of completed copy, custom FAQ, icons or live view is justified.
3. Batch 7 Ad Ecommerce reference page in groupbuyseotools.org archive is sparse (mostly product name, Related products and Area Client headings). Do not invent feature modules to fill its product page; seek stronger vendor/reference evidence before writing claims.

## P1 — substantive quality gaps and checks
4. Batch 6 currently has a lower product-specific content volume than earlier batches: product-batch-six.js ~48.9k characters including three exports; product-batch-five.js ~56.6k with four; product-batch-four.js ~63.7k with four. These totals are structural indicators, not proof of inferior page quality. Batch 6 has no dedicated included-content export and fewer additional enhancement modules. Inspect rendered per-page unique word counts instead of relying on file length.
5. Base editorial files of batches 4–6 contain repeated stock phrasing. Some have audited overrides at render time; audit the *resolved* composition, not base source alone. Batch 6 audience/workflow overrides exist, but Batch 6 FAQ uses baseEditorial.faq without a corresponding audited FAQ override (see component lines 43–49). Review each of the 10 FAQ questions and answers for duplication, real use cases and accurate tool capabilities.
6. Shared template reuses the same group-buy generic explanation, buying steps, compare table, limits and closing CTA across all batches. Maintain approved layout, but use product-specific limits and examples so the published pages are not formulaic.
7. Need to verify Batch 6 related-products routing, official logos (avoid fake initials, posters or watermark), meaningful alt text, local SVG references, SEO/schema, price and checkout behavior in the **rendered** pages. Previous commits aimed to correct these; commit existence alone does not verify live output.
8. The user explicitly requires source pages in competitor ZIP to be read as real HTML, while preserving original useful product text, slugs, prices and checkout routes. Examples directly inspected: AISEO in digitavision.com-html.zip (~1,418 extracted words), Bramework in toolcookies.com-html.zip (~702 words), CopyGenius in noxtools.com-html.zip (~1,163 words), StealthWriter in seogroupsbuy.com-html.zip (~904 words), TopicMojo in digitavision.com-html.zip (~1,700 words). Compare topic coverage item by item without copying claims or promotions.
9. Code scan found no typographic em/en dashes in main product-batch-four/five/six.js or batch-six-audited.js. Do not globally remove meaningful hyphens in URLs, technical vocabulary or brand names. No evidence of competitor site-brand references leaking into Batch 6 public copy was established by the inspected source-name patterns; a full compiled HTML scan is still necessary.
10. Batch 7 source leads require checking actual usable reference-page depth: SpyHero groupbuyseotools.org page contains features for ad creatives, landing pages, filtering and trends; Frase digitavision.com page includes access, capabilities, limits, alternatives, FAQs; ElevenLabs toolcookies.com page includes voice-product overview, access and comparison. Do not treat headings or third-party listing claims as verified current entitlements.

## Required correction sequence
A. Batch 6: write 40 unique feature-specific 'What's Inside' descriptions, connect them at render time, and compare output to first-five-batch quality gates.
B. Batch 6: rewrite weak/repetitive FAQs and practical examples, inspect all actual source HTML, retain useful original copy, and verify exact source topic coverage.
C. Batch 6: validate 10/10 product pages for metadata, headings, schema, prices, official logo images, alt, icons, links, archived/retired items and checkout destinations; build/test and inspect desktop/mobile output.
D. Batch 7: author 10 independent profiles, editorial, included content, deep dives and FAQs from actual HTML after confirming current product features. Add to shared routing with original data retained. Perform the same review as Batch 6.
E. Verify CI/deploy and public output, then mark each batch approved; currently **neither batch is signed off**.

Preserved rules: original published data and higher prices; minimum $5; no copied competitor promotions, research notes or source names inside public pages; no filler, excess commas, unnatural punctuation or long dashes; compact approved shared page design; four meaningful published in-stock related products; product-specific icons and authentic logos; canonical slug-only and live checkout links.

## Batch 6 remediation executed on December 5, 2026
- `src/lib/product-batch-six-included.js`: 40 unique descriptions for 10 products; connected to the What's Inside section.
- `src/lib/product-batch-six-overview.js`: 10 independent overviews replace repeated hero descriptions.
- `src/lib/product-batch-six-extra.js`: 30 substantive practical guides for the missing topic and workflow coverage.
- `src/lib/product-batch-six-faq.js`: 20 additional tool-specific questions and answers.
- All four modules are imported and rendered in `src/components/BatchProductPage.astro`, preserving the approved shared design.
- Updated SEO titles and descriptive image-alt metadata for all ten product JSON records; simplified unsupported/promotional product H1 titles for AISEO, StealthWriter and HIX AI. Original slugs, prices, product status and order destinations preserved.
- Static check: no named competitor sites or research-archive references in Batch 6 content modules; no long dash symbols in those modules. All mapped product SVG IDs exist in the local sprite.
- The 5 GitHub Actions workflows for commit `dfcedae5415d87eef99e063e45205676698fb260` completed successfully: Astro build, website verification, CMS integration, linking/crawl audit and offline readiness.

## Still not signed off
- Brand logos: previous unsafe/watermarked product posters were deliberately hidden and hero wordmarks are currently displayed. Genuine official local logos have not been verified/replaced for all ten. Never mistake a text wordmark for an official original logo.
- Independently inspect newly deployed public HTML and desktop/mobile layout after hosting picks up these commits. GitHub Actions passing alone does not establish Cloudflare production deployment or exact appearance.
- Do not mark the batch as complete on these two unchecked visual/asset gates.
