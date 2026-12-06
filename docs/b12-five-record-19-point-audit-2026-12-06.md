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
| 5 | Compact hero on three active products, category/retired exceptions | PASS public live viewports |
| 6 | Different product explanations, no repeated fact paragraphs | PASS source and final public |
| 7 | Out-of-stock and category classification, current entitlements | PASS source |
| 8 | Real local brand PNGs for three active products | PASS five original assets inspected, 3 active logos byte-matched live |
| 9 | Appropriate SVG icons and section anchors | PASS public live viewports |
| 10 | Four relevant available related products per active product | PASS source and final public |
| 11 | Existing prices and checkout paths unchanged | PASS CMS, source and public |
| 12 | Natural punctuation and no excessive long dashes | PASS new module |
| 13 | SEO titles, H1, canonicals and structured data | PASS public live viewports |
| 14 | Five FAQs each with JSON-LD parity | PASS source and final public |
| 15 | Correct one-to-one routing for the three active products | PASS source and final public |
| 16 | Correct images, URLs, redirects, no public research leakage | PASS public live viewports |
| 17 | Astro, CMS, internal-link and website build checks | PASS 5/5 source CI jobs |
| 18 | Nine responsive active pages, three shop cards and six special views | PASS 9 active page views, 3 shop cards, 6 special pages |
| 19 | Tool-specific actionable English and semantic deduplication | PASS source editorial and strict live |

**Final B12 quality gate: 19/19 PASS**, applied correctly to three active product pages, one category guide and one discontinued listing. No purchase or activation test was repeated.

## Final strict production sign-off
GitHub Actions run `47585623829`, job `145879827616`, passed with **B12 SOURCE PASS 0**, **B12 PASS 0**, **B12 SPECIAL PASS 0**. All three active products passed mobile, tablet and desktop (**9/9**); the associated shop cards all passed (**3/3**). Content & Writing and Content Samurai passed each viewport (**6/6 special checks**). The B12 active tests verify exact current hero/overview, all eight practical guide headings, five FAQ questions matched to JSON-LD, four valid related products, one headline, canonical, working icons and navigation, original $5 and unchanged Order Now route, and locally stored official/recognizable PNG bytes. Category tests confirm the category has a Browse writing tools route, no Order Now, no purchase price on the page, and no Product schema. Content Samurai is out of stock and has no active purchase CTA or visible subscription price.

Screenshot and JSON evidence artifact: `15960118528` (approximately 18.8 MB). The preceding browser failure exposed an actual routing conflict: Content & Writing had previously entered a batch-sales template even though its CMS record is a category guide. The route was corrected so the generic informational template is selected. Final test now passes. Five source CI workflows (Astro, CMS integration, website verification, internal-link audit and offline readiness) passed on the route-fix commit `592e9c96b6711ad1386302d01d1c30f911b32e0a`.

**19/19 gate status applies within documented source/content/build/public-rendering and owner-confirmed payment and activation scope.** No paid order, account entitlement test or change to billing, product prices, original checkout destinations or activation code took place. The existing CMS record price for the category remains stored and unchanged, while the public view accurately treats it as informational.

## Independent second-pass editorial review: legacy CMS and public template

The earlier B12 acceptance test correctly exercised the new dedicated product modules but **did not examine the complete older CMS body text** for all five records. A second one-by-one audit uncovered several genuine editorial defects. These were corrected without changing product commercial fields.

| Page | New detailed finding | Actual corrective edit | Action-driven English |
|---|---|---|---|
| `content-and-writing` | The saved excerpt still contained unsupported multiple-duration pricing tables, although the category frontend correctly concealed purchase offers | Replaced excerpt with an informative tool-category description; retained Browse Tools destination and original stored price | **PASS**: choose a named writing tool based on the task |
| `content-samurai` | The retired page's supposed product artwork was actually a third-party-watermarked, unrelated SimilarWeb image; the legacy body repeated its retirement status in several sections | Removed the misleading image; rewritten history with separate script-to-video workflow, archive context and criteria for a replacement; removed purchasable Product schema | **PASS**: historic features and replacement-selection tasks are distinct |
| `copygenius` | CMS body repeated editing/accuracy guidance and excerpt contained unverified duration price packages | Rewrote body around ecommerce specifications, headline and email use cases, tone refinement and current access limits; removed duration table from excerpt | **PASS**: explicit brief, template choice, draft evaluation and approval |
| `copymatic-ai` | Legacy body claimed effortless high-quality and plagiarism-free content and implied SEO ranking improvements; generic paragraphs repeated the product's broad marketing promise | Replaced with distinct sections for article drafting, rewriting, ecommerce copy, search intent, usage controls and independent editorial evaluation; removed duration table | **PASS**: real article outline, editing, marketing workflow and checks |
| `coursera` | Legacy body made sweeping certificate, Plus coverage, account-sharing, discount and refund claims without distinguishing enrollment eligibility | Rewrote body around course comparison, assessments, Plus coverage, learner-identity certificates, optional free learning, study routine and eligible subscriptions | **PASS**: compare syllabus, enrollment and verified progress |

### Exact source cross-check

The uploaded nested source archive was inspected directly again. An archived CopyGenius product page discusses promotional ideas and email-subject generation. Archived Copymatic pages separately describe article creation, content rewriting, marketing/ecommerce formats and content evaluation. Archived Coursera pages describe online course catalogs, course plans, video lessons, quizzes, projects and eligible credentials. Relevant features were retained with cautious current-access wording; vendor-independent promises about discounts, unrestricted generation, permanent availability, certificates for shared logins, plagiarism-free output and guaranteed rankings were not copied.

### New persistent source gate

`scripts/audit-b12-deep.mjs` now covers **all five original CMS records**, including pages excluded from active product-template routing. It checks protected original prices and URLs, category/retired classification, real headings, meaningful body length, duplicated literal paragraphs, generic sales filler, unsupported promises, excessive long dashes, old duration tables in excerpts, SEO metadata and misleading legacy artwork. It uses no third-party source website names. This is an automated guard, not a substitute for the independent semantic review reported above.

`scripts/audit-b12-special.mjs` was strengthened to check one H1, canonical, metadata, broken images and non-purchasable structured data for both special pages. The Content Samurai route now omits purchasable Product schema.

### Verified latest source and public evidence

- Final strict GitHub Actions run: `47586367931`; successful job `145882221450`; screenshot/JSON artifact `15960557899`
- **B12 DEEP RESULT PASS 0**: Content & Writing, Content Samurai, CopyGenius, Copymatic AI, Coursera all separately passed
- **B12 SOURCE PASS 0**: all three active editorial module records passed
- **B12 PASS 0**: 9/9 active product page views on mobile/tablet/desktop and 3/3 shop cards passed
- **B12 SPECIAL PASS 0**: 6/6 category and retired page views passed with correct non-commercial status
- Astro build, CMS integration, website checks, internal linking and offline readiness completed successfully on the relevant source revision; latest special-page schema revision separately passed Astro, CMS and website checks
- Payments, checkout destinations, sale/regular prices, slugs and activation implementation remain unchanged. Owner-confirmed payment/activation tests were not repeated using a paid transaction.

**Second-pass final assessment: 19/19 applicable checklist gates PASS for the five B12 records, with the two non-purchasable exceptions treated as informational.** The report's manual assessment of naturalness and semantic duplication does not imply that an automated system can prove authorship or exhaustive semantic uniqueness.

