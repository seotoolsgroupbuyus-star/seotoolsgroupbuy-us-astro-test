# B12 five-record classification and quality audit

Date: 2026-12-06

## Exact source and classification

The five original CMS records and the relevant HTML pages inside the user-provided nested archive were read individually. Their proper treatment differs:

| Record | Original record | Quality treatment |
|---|---|---|
| `content-and-writing` | Published, Browse Tools route to /shop/, stored $5 | **Category/landing guide**, not a separately purchasable writing product. No Order Now CTA or front-end product price, no Product schema. Stored pricing and Browse Tools route preserved. |
| `content-samurai` | Published out of stock, no price or checkout | **Discontinued historical service**. Preserved slug and no-order state; explanatory heading clarifies Vidnami history. |
| `copygenius` | Published in stock, original $5 | Full editorial product module, FAQs and actual branded local PNG. |
| `copymatic-ai` | Published in stock, original $5 | Full editorial product module, SEO and writing feature detail, FAQs and branded local PNG. |
| `coursera` | Published in stock, original $5 | Full editorial module, learner credential caveats, FAQs and verified local PNG. |

No commercial price field, original external order destination, activation implementation or product slug was edited. Payment and activation are owner-confirmed from prior testing; no new transaction or account access was initiated.

## Original content and uploaded archive comparison

Archived CopyGenius material describes product copy and email subject-line generation. Current editorial copy covers both with useful product facts and rejection of unsupported conversion promises.

Archived Copymatic content describes article writing, rewriting, marketing copy, ecommerce descriptions and SEO-oriented text. Current copy includes distinct long-form, rewriting and short-ad tasks with fact checking; historical claims about unconditional unlimited access, ranking guarantees and trial amounts were excluded.

Archived Coursera pages describe subject catalogs, video lessons, quizzes, projects and certificate eligibility. Current editorial copy distinguishes course content from individual learner identity, legitimate graded assessments and verified certificates. A third-party commercial listing does not establish the right to issue certificates for multiple people using one shared login.

Archived Content Samurai features are documented for historical context only. The standalone product is retired following its Vidnami lifecycle, so no purchase offer was created. The Content and Writing page describes a category rather than a universal plan.

## Content and formatting

Each of the three active products has its own overview, 4 features, 4 audiences, 4 workflows, 2 limitations, 4 included/account checks, 8 practical guides and 5 product-specific FAQs. No generic section filler, competitor/source names or unusual typographic dashes were introduced in new customer-visible modules. Exact feature/FAQ/guide content is routed through the approved shared Astro template. 4 relevant published and in-stock related product links were selected per active product.

Before/after customer copy:
- CopyGenius: old shopping-table boilerplate and unverified instant activation statements replaced by a product brief, editing steps and specific email/product tasks.
- Copymatic: overly broad AI-writing sales claims replaced with Article Generator, Blog Post Writer, ad copy and rewriting workflows.
- Coursera: old content and an unrelated watermarked stock image replaced by course comparisons, personal identity and certificate requirements.
- Content and Writing: misleading product price and Order Now UI replaced by Browse writing tools while retaining stored metadata/record fields.
- Content Samurai: old sales-focused H1 renamed to clearly state the discontinued status; no checkout created.

## Brand images

Three product photos contained generic text icons or a third-party watermark and were detached from CMS display. Local PNGs were inspected visually: CopyGenius's purple-blue original mark, Copymatic's recognizable blue/purple horizontal symbol with wordmark, and Coursera's locally converted existing authentic logo. Images are now mapped to hero/shop/related cards. The source-owned images and their bytes are checked by the public browser audit.

## 19-point quality gate

| # | Check | Status |
|---|---|---|
| 1 | Published state, existing slugs and order routes | PASS source |
| 2 | Actual relevant source HTML within supplied archive | PASS |
| 3 | Useful original facts preserved, no fictitious features | PASS editorial |
| 4 | Original practical English, no published source names | PASS editorial |
| 5 | Compact hero on three active products, category/retired exceptions | PENDING public |
| 6 | Different product explanations, no repeated fact paragraphs | PASS source, pending public |
| 7 | Out-of-stock and category classification, current entitlements | PASS source |
| 8 | Real local brand PNGs for three active products | PASS inspected source, pending public |
| 9 | Appropriate SVG icons and section anchors | PENDING public |
| 10 | Four relevant available related products per active product | PASS source, pending public |
| 11 | Existing prices and checkout paths unchanged | PASS CMS/source, pending public |
| 12 | Natural punctuation and no excessive long dashes | PASS new module |
| 13 | SEO titles, H1, canonicals and structured data | PENDING public |
| 14 | Five FAQs each with JSON-LD parity | PASS source, pending public |
| 15 | Correct one-to-one routing for the three active products | PASS source, pending public |
| 16 | Correct images, URLs, redirects, no public research leakage | PENDING public |
| 17 | Astro, CMS, internal-link and website build checks | PENDING latest CI |
| 18 | Nine responsive active pages, three shop cards and six special views | PENDING final browser |
| 19 | Tool-specific actionable English and semantic deduplication | PASS source editorial; final public check pending |

Do not call the full B12 quality gate complete until the strict final browser run and all source CI jobs pass.
