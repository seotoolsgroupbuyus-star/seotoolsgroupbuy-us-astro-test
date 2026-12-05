# Batch 8 full content and template audit: ZIP versus current product pages
Date: 2026-12-05
Status: content gaps fixed in source code; live Cloudflare Pages visual check remains separate.
This is an internal maintenance document, not user-facing product content.

## Evidence used
Reopened user's exact ZIP `seogruopsbuy(20261204-235820).zip` and its nested HTML archives, compared substantive saved product-page topics to current `src/lib/product-batch-eight-a.js`, `-b.js`, shared Astro component, 10 product JSON records, SVG sprite and curated links.
The primary comparison sources included detailed pages from groupbuyseotools.org (Murf, Placeit, Vecteezy, Vyond, GraphicStock, Envato), noxtools.com (LOVO and PlayHT), digitavision.com and seogroupsbuy.com (Storyblocks and creative tools), and a Motion Array page from a saved toolspit.com archive. Other seller-specific pricing, claims, portal names, login instructions, reviews, scores and refunds were deliberately excluded.

## Main finding and improvements
The existing approved Batch 8 design matched Batches 1–7, including hero, feature icons, What's Inside, audience, workflow, buyer notes, comparisons, plans, benefits, detailed guides, related tools and FAQs. However, source-rich longer articles had underrepresented buyer-facing detail, particularly in Envato Elements, Placeit, Vecteezy, Vyond and GraphicStock.

Added **36 unique detail sections** in `src/lib/product-batch-eight-gap-guides.js`, and **21 buyer FAQs** in `src/lib/product-batch-eight-gap-faq.js`. Both are connected to the existing component without changing page CSS:
- Murf AI +3: production scenarios, studio vs API, pros and limits.
- LOVO AI +3: Genny workspace, expressive voice sample, tradeoffs.
- PlayHT +2: blog-to-audio workflow, current platform and model availability.
- Storyblocks +3: stock library vs downloader, audience production examples, direct-license needs.
- Envato Elements +5: beginner/freelancer/agency examples, who benefits, pros and tradeoffs.
- Placeit +4: mockup variations, suitable audiences, browser limitations, print-on-demand quality checks.
- Vecteezy +4: free vs premium vs independent access, different use cases, mixed-asset sample, alternatives.
- Vyond +4: training-document animation example, Go vs Studio, pros and cons, screen-load pacing.
- Motion Array +3: editor compatibility, solo vs agency planning, difference between assets and editing software.
- GraphicStock +5: free-stock alternatives, image SEO usefulness, audiences, legacy-platform suitability, asset approval.

## Current editorial structure per product
All ten product records have 4 feature icons/cards, 4 genuinely distinct What's Inside descriptions, 4 audiences, 4 workflows, 2 insight topics, one independent overview, approved purchase steps and comparison, 4 relevant related-product links and at least 6 base FAQs.
The detailed guide count now varies **11–14 cards** instead of a fixed 9. Base + added editorial FAQs total **8 per product**, except Envato with 9, before common price/order FAQs.
A static check found zero exact duplicate FAQ questions between base and added buyer questions.

## QA checks
- All ten product JSON records are `publish` and `instock`; sale/current prices are $5 and regular prices $10. No slugs or checkout URLs changed.
- All ten metadata titles/descriptions present and roughly 46–57 / 131–148 characters in checked records.
- All ten product related-tool lists are exactly four items; all 17 unique targets were confirmed published/in stock in previous Batch 8 audit.
- All manually assigned Batch 8 feature-icon IDs exist in `src/components/ProductIconSprite.astro`; no missing icons.
- New Batch 8 public content has no exact ZIP source site names, competitor research notes, or em/en dashes.
- The original Murf AI and Envato Elements CMS rich-text fields contained outdated entitlement/savings claims. Replaced explicit unlimited or same-premium assertions, stale 75–90% savings claims and misleading annual-download language while retaining relevant content. The custom Astro editorial template does not render the old rich-text content, but cleanup prevents a future CMS reuse from repeating these claims.
- At least two genuinely product-specific licensing/availability caveats remain intentionally unresolved: PlayHT's live service and GraphicStock's legacy connection to Storyblocks. Do not invent guaranteed active service or license rights.

## Important limitations
- Source comparison is topical and structural, not literal word-for-word duplication of other sellers. The ZIP includes aggressive sales text, outdated prices, and unverifiable service entitlements which should not be copied.
- Exact offered-account access, commercial media licensing, audio cloning permissions, quota, and direct-versus-shared guarantees still need seller-side verification.
- GitHub CI tests the Astro code and generated output, but cannot alone prove the deployed Cloudflare site is showing the latest cache nor validate mobile visual appearance or the live contact and payment experience.
- Genuine original brand logo verification was out of scope; the wordmark fallback continues to avoid wrongly labeled legacy images.

## Signoff
After the final public content commit, confirm all five GitHub Actions checks: Astro build, CMS integration, internal-link and crawl audit, offline readiness, and website verification. Log any future issues against the specific product slug rather than restarting the same generic content rewrite.

## Additional live/content QA
- Live URL sampling on /murf-ai/, /envato-elements/ and /vyond/ confirmed the approved hero/sections and listed $5 prices in retrieved public HTML.
- The newly added Batch 8 guide headings did not yet appear in those retrieved public pages. Code and live deployment must be treated as separate gates; verify production deployment/caching before marking the newest guide text as visible.
- Found awkward feature-name concatenation in the shared access note (multiple feature names containing the word 'and'). Updated src/lib/product-page-buying-guidance.js to use clear semicolon-delimited feature names and separate permission checks. This improvement applies to all completed batches without layout changes.
