# QuillBot: first main-product audit following the 22-step quality plan

Date: 2026-12-05. Scope: `/quillbot/`. Batch: B01, product 1 of 10. Internal audit document only.

## Sources actually inspected
Outer ZIP `seogruopsbuy(20261205-161017).zip`, 11 website-capture archives including a duplicate Seogroupsbuy capture. QuillBot-specific HTML was found and opened from **nine independent websites**: DigitaVision, Faisal IT Tools, GroupBuySeoTools, GroupBuyTools, NoxTools, Seogroupsbuy, ToolCookies, Toolspit and Toolzbuy. GFXToolz capture did not contain a named QuillBot HTML page. The Seogroupsbuy duplicate capture was not counted as another independent source.

Original record: `content/products/quillbot.json` (published, slug `quillbot`, price $5, Order Now linked to the existing contact route). Existing source material has multiple legacy sections about modes, pros/cons, access, troubleshooting, paraphrase validity, citations, summaries and buying. Its legacy HTML is not automatically the same as the current Astro template's rendered copy.

## Actual competitor topic coverage
- **Faisal IT Tools**: Free vs Premium, Standard/Fluency/other modes, students and ethical usage, grammar, citations, step-by-step revision, and troubleshooting.
- **DigitaVision**: premium feature breakdown and account limits, working with managed access, alternative writing tools.
- **ToolCookies**: paraphrase, summarizer, grammar, citations, AI Detector/Humanizer questions and availability.
- **Toolspit**: QuillBot vs Grammarly comparison and features plus the group-access flow.
- **Toolzbuy**: overview, buying path, service conditions and common buyer questions.
- **NoxTools, GroupBuySeoTools, GroupBuyTools, Seogroupsbuy**: feature overview, writing modes, shared access, benefits, alternatives and FAQ subjects.

Competitor-specific lower prices, refund guarantees, uptime, premium access promises, account allowances, user ratings and payment channels were **not** copied. A vendor offering a named module does not establish that it is included with this site's independent access.

## Gap check and corrections

| Concern | Previous issue | Change |
|---|---|---|
| Hero | Repetitive price strip and old WordPress thumbnail precedence | Use the local QuillBot SVG; one main purchase-summary price |
| Quick facts | Repeated price and category from hero | Remove redundant second strip for QuillBot |
| Editorial overview | Generic explanation and repeated feature names | Distinguish rewriting, grammar, summarizing and citation jobs |
| Audience cards | Students, writers, freelancers, researchers described broadly | Write concrete university, marketing, job-seeker, research/education scenarios |
| Workflow | Repeated feature instructions | Four ordered steps: identify protected facts, choose edit task, check meaning, finalize sources |
| Features/limits | Account limits scattered or implied | Add central table: listed, conditional, not guaranteed; $5 price preserved |
| Buying/access | Similar statements repeated in multiple sections | QuillBot-specific buyer steps, privacy and troubleshooting |
| Deep guide | Paraphrasing/grammar/summaries/citation repeated across cards | Replace deep-dive baseline, filter four previously overlapping legacy topics |
| Extended guide | Nine repetitive brief tips | Ten distinct in-depth topics with decisions and examples |
| Worked examples | Missing concrete scenarios | Six: rewriting, preserving product terms, summarizing, client email, citations, originality |
| Comparison | Unstructured QuillBot vs Grammarly mentions | Structured task-based QuillBot/Grammarly/Wordtune comparison |
| FAQs | Repeated price/order prompts and general beginner advice | Five practical editorial questions, suppress generated duplicate price/order FAQs |
| Assets | Featured image prioritized older CMS thumbnail | Local `/assets/images/product-logos/quillbot.svg` selected explicitly in product hero |
| Pricing | Existing product price $5; legacy durations need checking | Preserve original $5 and checkout route; no competitor price copied |
| Punctuation | New copy should avoid em/en dashes, comma piles and research notes | New modules checked for unnatural phrasing and source-note leakage |

## Source code and data
- `src/lib/product-priority-seo-practical.js`: QuillBot entitlements, six worked examples, tool comparison, activation and troubleshooting.
- `src/lib/product-priority-six.js`: QuillBot audiences, editorial steps, deep-dive cards, FAQs and overview.
- `src/lib/product-priority-six-details.js`: ten QuillBot detailed guides.
- `src/components/BatchProductPage.astro`: QuillBot-specific deduplication of price FAQ, comparison note, buying steps and legacy deep-guide titles.
- `src/components/BatchProductHero.astro`: local SVG and compact pricing presentation.
- `content/products/quillbot.json`: **not modified**. Published slug, $5 price and external checkout link preserved.
- Related tools from approved mapping: `grammarly`, `wordtune`, `prowritingaid`, `wordai`. Independently verify their publication/availability before marking full QA done.

## Last-stage checks and what NOT to claim
- Source builds, CMS, internal linking, offline and website verification must be checked against the **last content commit**.
- Live HTML crawler or a green build is not the same as a mobile screenshot or proof that all content cards render and fit.
- Confirm QuillBot has no clipped wordmark, duplicate explanatory paragraphs, repeated FAQs, dead jump links or stale deployment.
- Verify the exact active access method, device restrictions and available modules from the service itself. Avoid asserting unlimited rewriting, automatic private workspace access, plagiarism checks, AI Detector or Humanizer without proof.
- No source vendor names or research notes should occur on the public QuillBot page.

**Stage:** source content rewritten and committed; final CI and live mobile/desktop visual sign-off to be recorded separately. Do not mark Done prematurely.
