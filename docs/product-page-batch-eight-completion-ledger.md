# Batch 8 complete product-page source and quality audit
Date: 2026-12-05
This is an internal project ledger only; never use it as public page content.

## Approved design and source selection
All Batch 8 pages reuse the same `src/components/BatchProductPage.astro`, `BatchProductHero.astro`, `ProductIconSprite.astro`, and product styles as Batches 1–7. The section sequence, card design, price and buy CTA, topic guide, FAQs and related products are unchanged. We did not generate a separate design.

Source ZIP: `seogruopsbuy(20261204-235820).zip`. Read actual saved product HTML from the nested website archives, not headings alone. The selected product references are:
- murf-ai: groupbuyseotools.org/seo-tools/murf-ai-group-buy and digitavision.com/tool/murfai
- lovo-ai: noxtools.com/lovo-ai-studio-plan-access, groupbuyseotools.org/seo-tools/lovo (generic groupbuytools.org content was discounted as unreliable)
- play-ht: groupbuyseotools.org and noxtools.com Play.ht pages
- storyblocks: digitavision.com/tool/storyblocks, seogroupsbuy.com/storyblocks-group-buy, noxtools.com/storyblocks-group-buy
- envato-elements: groupbuyseotools.org/seo-tools/envato-elements-group-buy, digitavision.com/tool/envato, seogroupsbuy.com/envato-elements-group-buy
- placeit: groupbuyseotools.org/seo-tools/placeit-group-buy, digitavision.com/tool/placeit
- vecteezy: groupbuyseotools.org/seo-tools/vecteezy-group-buy, digitavision.com/tool/vecteezy
- vyond: groupbuyseotools.org/seo-tools/vyond-group-buy, seogroupsbuy.com/vyond-group-buy
- motionarray: groupbuytools.org/group-buy-tools/motionarray, toolspit.com/product/motionarray-group-buy, seogroupsbuy.com/motionarray-group-buy (avoid duplicating identical generic groupbuytools pages)
- graphicstock: groupbuyseotools.org/seo-tools/graphicstock-group-buy

The previous preliminary candidate creative-fabrica was excluded because the exact uploaded ZIP only contained a tag archive and no sufficiently useful full product page. Vyond is the tenth confirmed product.

## Final ten products
murf-ai, lovo-ai, play-ht, storyblocks, envato-elements, placeit, vecteezy, vyond, motionarray, graphicstock.
All ten existed in `content/products` with publish status and an in-stock listing when examined. They are unique versus the 65 products in Batches 1–7.

## New original files
- `src/lib/product-batch-eight-a.js`: five product profiles, features, audiences, workflows, insights, FAQs, deep dives and unique overviews.
- `src/lib/product-batch-eight-b.js`: five more.
- `src/lib/product-batch-eight.js`: public export aggregator.
- `src/lib/product-batch-eight-included-verified.js`: 40 unique descriptions, not duplicates of feature cards.
- `src/lib/product-batch-eight-related.js`: four curated, published and available related tools per product.

## Source topic parity and editorial checks
For every product the following content exists at minimum:
- Independent overview and hero, four feature cards, four distinct Included descriptions.
- Four role-specific audience cards, four actionable workflow steps.
- Two relevant product insights, nine genuinely topic-specific deep-dive cards.
- Six named buyer FAQs, followed by common price/order FAQs already rendered by shared layout.
- Inherited current access limitation section, product comparison, buying steps, plans, why-choose cards and approved related section.
- Genuine product differences are documented: Murf timing and pronunciation; LOVO emotion/voice; PlayHT blog audio and current service uncertainty; Storyblocks media licensing and actual library; Envato multiple asset categories and project license; Placeit mockups, POD and trademark caveats; Vecteezy vector formats and rights; Vyond character controls and Vyond Go conditionality; Motion Array software compatibility; GraphicStock legacy Storyblocks relationship.
- No seller-specific website hostnames, competitor-source references, unsupported download guarantees, fake reviews or uptime promises in authored product modules. No typographic long dash characters.

## Prices, SEO and links
- Seven imported current/sale listing amounts at 4.99 were corrected to 5. Existing higher regular prices (10) were retained.
- All ten current prices now $5; one-month excerpt amounts were already $5.
- All ten SEO titles and descriptions were rewritten for the actual product. Unnatural H1 labels simplified without changing the slug.
- Original purchase/contact URLs and publication status preserved.
- All linked related product slugs were individually checked as published and not out of stock.
- Fixed Storyblocks raw legacy $1/day headline; removed em/en dashes from existing Murf, Envato and Vyond raw product content.
- Current older imported raw content is preserved unless a confirmed copy or price issue was corrected; the Batch 8 custom page is rendered from the new editorial modules instead.

## Important limitations and verification gates
- Murf, LOVO, PlayHT voice features and API/cloning/credits: must verify exact subscription and active service before promising access.
- Commercial asset licenses, registered trademark use and subscription-based stock downloads: a seller's login does not guarantee every form of commercial or redistribution license.
- GraphicStock was historically integrated into Storyblocks; do not claim it is a separate active subscription without showing the actual current service.
- Source-reference parity means relevant topics covered in original language, not copying another seller's pricing, refund, payment arrangements or unverified marketing claims.
- GitHub Actions and build status should be checked on the final code commit. Production Cloudflare HTML, cross-device visual appearance and live checkout flow need separate observation.
- Genuine official logos are not verified; hero uses safe brand-name wordmarks instead of unrelated legacy promotions.

## Next-batch rules
Choose ten new published products not already in the prior batches. Require real full HTML from the user's source ZIP. Preserve original project content where useful and do not render research source names. Write all feature-specific content, 4 included descriptions, a separate overview, guides, FAQs, icon mappings, and four valid related links from the first implementation. Audit minimum price 5, stale claims, duplicate headings, H1/meta, long dashes, source notes and build before signoff.
