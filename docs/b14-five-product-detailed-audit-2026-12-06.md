# Batch 14: Five-product audit and rollout

Date: 2026-12-06

Products: `dreamart-image-ai`, `ecomhunt`, `epidemicsound`, `exploding-topics`, `findniche`.

## Scope
Read the actual five matching product HTML records in the supplied reference material and compared their modules, examples and category descriptions with the existing CMS. Checked the providers' documented capabilities and current product terms for materially changing details. Wrote distinct natural English content using the approved compact product template. No reference-site names, archive filenames or research provenance comments were added to product text, source modules or components.

## Individual records

### DreamArt Image AI
- The older page refers to AI artwork and prompt-driven image generation, but mixes descriptions of other image platforms. That material cannot establish an exact current model, feature allowance or identifiable official vendor.
- Rewrote the overview with a café poster example. Four specific evaluation cards address prompt, visual style, errors and output rights. Eight guides cover composition, text errors and file/usage checks. Five FAQs distinguish the advertised tool category from the unverified account.
- Current provider and image rights remain unverified; no fictitious feature entitlements or trial plans added.

### Ecomhunt
- Source pages contain curated product discovery, product/supplier and pricing clues, advertising examples, Lucky and Tracker. Current provider confirms the product research modules.
- Added a home-storage product selection example, 4 capabilities, 4 audiences, 4 workflow steps, 2 limitations, 8 deep guides and 5 accurate FAQs.
- Removed old unverified 24-hour refund and instant-access statements from the CMS descriptions. Corrected category from generic SEO to existing Ecom tools taxonomy. No profit guarantee.

### Epidemic Sound
- Read matching music-and-sound-effects pages. Verified the crucial separation between library access and lawful copyright/publication licensing. Official provider describes channel safelisting and different personal/commercial account rights.
- Added a real tutorial soundtrack example, 4 capability checks, 4 creator audiences, 4 steps, 8 guide tasks and 5 FAQs.
- Explicitly states that shared login/downloads alone do not license independent YouTube, social or client publishing. Existing contact route preserved; legal usage rights not guaranteed.

### Exploding Topics
- Compared archived trend descriptions with the currently documented Trends Database, Meta Trends, Trending Products and Channel Breakdowns.
- Replaced numbered repetitive headings, fake first-person testimonials and unlimited/full-Pro assumptions in the original stored body. New example explains interpreting a wellness-topic history, related trends and external validation.
- Four distinct feature cards, 4 audiences, 4-step workflow, 8 deep guides, 5 FAQs. No guaranteed forecasting or unlimited database entitlement.

### FindNiche
- Archive describes ecommerce product/store research and ad intelligence. Provider's recent service update changed free access and query quotas; old paid-access description would otherwise mislead.
- New CMS and detailed editorial modules acknowledge the current official free research option and ask what additional permitted value the listed managed account provides.
- Eight guides cover Shopify, AliExpress, TikTok, competitor ads, supplier quotes and realistic landed costs. Four features, 4 audiences, 4 workflow steps, 2 limitations, 5 FAQs.

## Protected data
All five keep:
- Published and in-stock status
- Original canonical slug and $5 listed price ($10 regular, $5 sale)
- Original Order Now label, existing `/contact/` destination and activation/payment implementation
- Approved shared compact hero, overview/cards/steps/tables/guides/FAQ/related tools design
- No manufactured company logos. Readable brand-name fallbacks are deliberately used; authentic missing logos are deferred as instructed.

## Nineteen-point quality gate

| # | Checklist | Result |
|---|---|---|
| 1 | Five correct published records and original slugs/links | PASS |
| 2 | Matching detail HTML directly read | PASS; historical DreamArt listing has a provider-specific evidence gap |
| 3 | Compare sources and original CMS | PASS |
| 4 | Natural, independently written English, no false guarantees | PASS after editorial review |
| 5 | Approved compact shared template | PASS; same template as other redesigned products |
| 6 | Distinct product features, task descriptions and FAQs | PASS; no repeated long generic explanations between five records |
| 7 | Current vendor capability and actual offered account identity | PARTIAL; DreamArt exact current vendor and all managed-account privileges remain unverified |
| 8 | Authentic logos | DEFERRED by owner; wordmark fallbacks, not fake initials |
| 9 | Matching SVG feature and audience IDs | Automated live QA PASS |
| 10 | Four relevant published in-stock related tools | PASS source gate and live render |
| 11 | Prices and checkout unchanged, min $5 | PASS |
| 12 | No long dashes/awkward AI copy in newly authored text | PASS source gate |
| 13 | Unique H1, canonical, SEO metadata and heading layout | PASS automated public QA |
| 14 | Five matching FAQs and JSON-LD schema | PASS automated public QA |
| 15 | Read back five product records and dedicated modules | PASS source gate |
| 16 | Internal links, broken images, source leakage and page structure | PASS automated checks |
| 17 | GitHub commit, Astro build and quality workflows | PASS on successful source/build run; post-category source/build run `47598252993` PASS and browser run `47598253013` PASS |
| 18 | 375/768/1440 responsive public pages and five shop search cards | 15/15 and 5/5 PASS in initial complete browser run; final post-category edit rerun must be checked |
| 19 | Action-oriented worked examples rather than generic filler | PASS manual editorial review; each of the five has a distinct task |

**Do not declare unconditional 19/19.** Exact live seller-account features and music licensing are not independently verified; missing authentic logos were intentionally deferred. Site checkout is already tested by the owner and was neither changed nor retested.

## QA evidence
- `scripts/audit-b14-source.mjs` plus `.github/workflows/b14-quality.yml` test 5 CMS records, protected commercial fields, 4+4+4+8+5 sections, SEO data, link targets, punctuation and disclosure.
- `scripts/audit-b14-live.mjs` plus `.github/workflows/b14-live.yml` test 15 responsive page views, 5 shop searches, 5 FAQPage schema entries, canonical/H1, order links, SVG symbols and image/overflow failures; upload screenshots and JSON report.
- Initial live run `47598029900`: PASS 15/15 views, 5/5 catalog checks, zero errors. Copy-quality revised public run `47598079184`: PASS. Source and build `47598079208`: PASS.

## Final post-category verification

Latest commit's source validation, Astro build, CMS, website, internal links, offline readiness and Cloudflare checks all passed. Public browser run `47598253013` completed successfully: five product pages at 375, 768 and 1440 widths = **15/15 PASS**; all five shop searches and readable name cards = **5/5 PASS**, zero failures. Ecomhunt now displays the Ecom tools taxonomy instead of the original generic SEO category. Original order, pricing and activation implementation remain unchanged.
