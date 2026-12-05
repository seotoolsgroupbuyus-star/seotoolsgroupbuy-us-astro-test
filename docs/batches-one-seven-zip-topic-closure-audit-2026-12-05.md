# Batches 1–7 ZIP topic gap closure and re-audit
Date: December 5, 2026
Internal quality-control document only; never expose archive site names, competitor comparisons or research notes on product pages.

## Evidence inspected
- Uploaded 141 MB archive seogruopsbuy(20261204-235820).zip with nested HTML website archives.
- Batch 7: actual full HTML/text extracts of 10 nominated product pages with different depth (SpyHero ~1,877 extracted reference words; ElevenLabs detailed page ~1,923; BigSpy ~1,634; vidIQ ~1,286; others shorter).
- Batches 1–6: source page lookup and extracted headings across all 55 product topics, including reference pages for keyword discovery, AI writing, auditing, backlinks, design and creative tasks. Header inventories are not the same as an exhaustive manual factual check of every paragraph.
- Existing source code: all six batch profile/editorial modules; batch 1 deep/expanded, batch 2 expanded, batch 3 audited/expanded, batch 4 audited/expanded, batch 5 audited/expanded/reaudited, batch 6 audited/extra/feature-complement modules; shared page renderer and new Batch 7 content modules.

## Batch 7: confirmed content gap closure
- Implemented src/lib/product-batch-seven-source-gaps.js with **38 additional original, topic-specific guide sections** for all 10 products. These cover concrete user workflows and distinctions found in the HTML reference material:
  * SpyHero: channel distinctions, native search dimensions, database limitations, pros/cons and creative testing.
  * Ad Ecommerce: vendor identity uncertainty, validated ecommerce ad worksheet and choice of known alternatives.
  * InVideo: Studio brand controls, Studio vs AI distinction and a scene-based example.
  * You.ai: unverified exact product/model identity, evidence-led research workflow and alternative selection.
  * ElevenLabs: cloning modes, natural voiceover test, creator-plan differences, Studio/dubbing and commercial rights.
  * AdSpy: advertiser/country/date filters, campaign engagement caveats and social vs broader research.
  * Ecomhunt: multi-creative testing, product economics and scale/stop rules.
  * Pictory: script/article/recording input selection, caption/scene QA, audio/brand/export.
  * BigSpy: conditional platform coverage, worked competitor research, limitations and audience-specific use.
  * vidIQ: shared Boost vs private, video metadata review, keyword example, competitor research and AI credits.
- Implemented src/lib/product-batch-seven-gap-faq.js with **23 new product-specific FAQs** answering the above practical differences and account restrictions.
- Connected both files to src/components/BatchProductPage.astro without CSS or approved section-order changes. Previously completed Batch 7 standalone overview, features, included-tool descriptions, audiences, workflows, deep-dives and 4 related links each remain unchanged.
- Earlier plain marketing claims, unrelated third-party prices, uncertain entitlements, access methods and competitor brand references were not added as facts. Ad Ecommerce and You.ai cannot have definite product-specific feature/access claims until the actual interface or seller account is verified.

## Previous completed batches 1–6: 55-topic cross-check and corrections
- Reviewed the ZIP source page coverage list and sample detailed product sections across 55 products, with source headings inventoried for each.
- Checked earlier audited files for Rytr writing modes, ClosersCopy frameworks, WordAI rewriting options, Writesonic article/GEO workflows, SEOptimer white-label/embedding, SE Ranking reporting, BuzzSumo monitoring/journalists, Moz authority metrics, KWFinder local SERPs and Batch 6 named writing tools. These already had useful distinct editorial content; no redundant expansions added.
- Identified remaining concrete ZIP topic gaps:
  1. Canva: Brand Kit practical setup, differentiation of AI/Magic editing from ordinary templates, cross-format brand consistency.
  2. KeywordTool.io: Amazon purchase-intent search, TikTok/social discovery, distinguishing Google/YouTube/marketplace search intent.
  3. SEOScout: the archived source includes unrelated commodity-price claims; do not import those as an SEO capability. Explain tool identity and real account feature verification before promising results.
- Implemented src/lib/product-batches-one-six-source-gap-fixes.js with **8 sections** across these 3 original products and connected it to the existing shared detailed guide area.
- The other examined core topics already had specialist audited material. This does **not** prove every sentence in all 55 competitor product pages has been mirrored; the goal is useful source-backed coverage, not literal duplication or another seller's commercial terms.

## Quality gates run
- New public content module scans: no reference website hostnames, ZIP research notes or typographic em/en dashes in the new files or shared batch renderer.
- Prior 55 published in-stock product records, SEO metadata and >= $5 sale price rule were checked earlier this session; product records and checkout URLs were left untouched in this gap-closure pass.
- All six earlier and ten Batch 7 profiles still share the same approved Astro page component; no changes to hero, grid styling, icons, section ordering, canonical paths, checkout or internal product slugs.
- GitHub Actions five workflows completed successfully for commit 00de948af4f48ae97fb0e32b518578da7908c33b: Astro build, Pages CMS integration, website verification workflow, internal-link/crawl audit and offline readiness.

## Remaining open evidence, not content invented to fill space
1. Verify exact seller account/interface for Ad Ecommerce and You.ai; source archives cannot establish their entitlement.
2. Verify exact account permissions for InVideo Studio vs InVideo AI, ElevenLabs voice cloning/commercial rights, vidIQ Boost/credits, and channel support in SpyHero and BigSpy.
3. Live desktop/mobile visual spot checks and checkout behavior after production deployment. Build success alone does not prove production cache freshness or payment process.
4. Authentic original logos were not part of this content correction request; wordmark fallback remains where imagery is unverified.
5. Complete manual line-by-line review of all original competitor source pages beyond the extracted topic audit remains a separate, much larger verification task. No one-to-one equivalence claim is made.

## Subsequent batch writing standards
Every product begins by reading real product HTML, retaining useful original approved material, identifying missing named capabilities and conditional access, then writing independent audience examples, workflows, features, comparisons and FAQs. Preserve original prices, slugs, checkout links and design; never copy seller-specific plans, review claims or unsupported entitlements. Audit redundant sections, icon IDs, related products and GitHub build before approval.
