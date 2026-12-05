# Ahrefs + Semrush: complete page work reconstruction and reusable per-product plan

**Site:** seotoolsgroupbuy.us  
**Project:** seotoolsgroupbuyus-star/seotoolsgroupbuy-us-astro-test  
**Reference pages:** /ahrefs/ and /semrush-group-buy/  
**Last confirmed source commit:** `16bfedb2`; GitHub's five automated workflows succeeded at this commit.  
**Purpose:** Preserve, in order, **what we actually did**, **why we did it**, **what was checked**, **what remains pending**, and **how to apply the same standard one product at a time**. This is an internal working document, not customer-facing copy.

Status keys: **DONE = confirmed in GitHub source / audit record**, **CHECK = requires evidence or a fresh product check**, **LIVE PENDING = independent actual desktop/mobile render proof not stored with this record**. A completed build is not proof of visual parity.

## Part A. Chronological work reconstructed from the two pages

### 01. Select and protect product records — DONE for initial two
- Chosen products: Ahrefs (`content/products/ahrefs.json`) and Semrush (`content/products/semrush-group-buy.json`).
- Read legacy product HTML and current source modules. Preserved slugs and links. Prices preserved: **Ahrefs $20** / **Semrush $5**. Preserve higher prices on later products; $5 is a floor, not a forced price.
- Compared approved hero component, shared template, profile, editorial, deep guides, FAQs and payment route.
- **Check still needed:** Semrush legacy record has `sku: "ahrefs"`. Verify whether any integration uses that value before editing; do not change it on assumption. Independently confirm product's current service guarantees and included features.

### 02. Actual competitor ZIP page research — DONE for both source passes
- Supplied outer reference: `seogruopsbuy(20261205-161017).zip`.
- Read **actual HTML pages**, not just archive filenames, in the nested website captures. Captures include DigitaVision, Faisal IT Tools, GFXToolz, GroupBuySeoTools, GroupBuyTools, NoxTools, Seogroupsbuy, ToolCookies, Toolspit and Toolzbuy.
- `seogroupsbuy.zip` is an additional capture of the same site, **not** another independent competitor. Not every archive contains a named Ahrefs or Semrush page; identify missing source coverage honestly.
- Built topic comparisons covering available tools, access rules, audiences, workflows, pricing, support, direct vs group access, FAQs and examples.
- Competitor prices and claimed plan limits **are not our own account entitlements**. Public copy must use original phrasing, not copied prose.

### 03. Recover valuable original JSON content — DONE for comparison, CHECK for every live section
- Opened Ahrefs original HTML (~44,000 source characters at the time): included modules, credit behaviour, browser setup, limits, buying steps, risks, metrics, workflows, alternatives, troubleshooting, FAQs.
- Opened Semrush original HTML (~21,000 source characters): keyword tools, PPC, competitor research, durations, beginner mistakes, group access, marketing use cases, comparisons, FAQs.
- Compared this material with the newly rendered template. Useful topics were incorporated into dedicated new modules without dumping the entire legacy HTML back into the page.
- **Do not claim** that every legacy paragraph is visible; template rendering must be inspected.

### 04. Build source-gap matrix before writing — DONE as audit records, repeat per product
- **Ahrefs gaps identified:** clear entitlement matrix, credit planning, browser/session use, new/lost links, backlink context, link opportunities, traffic-drop investigation, local keyword clusters, comparisons and troubleshooting.
- **Semrush gaps identified:** entitlement matrix, domain and keyword gaps, backlinks, PPC versus organic, audit handoff, free versus managed, local business examples, activation and comparison.
- Check the source topic against both current public render and legacy JSON; mark it **already covered / weak / missing / unsupported / retired**.
- Prioritise significant buyer questions and genuinely useful tasks. Do not inflate a page with repeated generalities.

### 05. Use one approved hero/design system — DONE in code
- Both use the approved compact product hero, card, breadcrumbs, price, logo area and Order Now CTA via `BatchProductHero.astro`.
- Avoid making the hero taller with duplicated logos, repeated pricing strips, or entire paragraphs of marketing boilerplate.
- Final price-polish pass: for these two only, removed the *extra* hero price strip and a repeated quick-facts row; retained the prominent purchase-summary price in the right-hand card.
- Other product pages were kept on existing layout branches.

### 06. Rewrite overview and feature cards — DONE in source
- Ahrefs overview and feature cards focus on Site Explorer, backlinks, Keywords Explorer and research exports.
- Semrush overview and feature cards focus on Keyword Magic, Organic Research, Site Audit and Position Tracking with conditional availability.
- Removed internal-sounding Semrush hero sentence about an 'existing $5 listing'; replaced with concrete tool-focused language.
- **Rule:** feature card = capability and outcome, not a duplicate list in every following section.

### 07. Correct audiences and sequential workflows — DONE
- Four named audiences with different real jobs. Semrush's previous mismatch between audience headings and description bodies was corrected.
- Four decision-oriented workflow steps, with inputs and expected outputs.
- **Rule:** do not simply change 'Semrush' to another tool name in a generic workflow. Use actual tool behaviour.

### 08. Consolidate access, inclusions and exclusions — DONE in source; entitlement verification may remain
- Created product-specific **central terms/feature table** with listed, excluded and 'confirm before buying' items.
- Ahrefs: preserved site's $20 / 50 daily credits and stated research modules. Excluded Rank Tracker/API and account administration. Marked extra vendor modules conditional.
- Semrush: preserved $5 offer; report access, projects, exports, API and other features are not assumed from vendor marketing.
- The one limits section owns allowances and exclusions. It is acceptable to show the same price in a commerce CTA, but not to repeat the full explanatory paragraph in overview, buying steps and FAQs.

### 09. Improve buying instructions, privacy and direct-vs-managed access — DONE in source, commercial truth CHECK
- Specific access/activation/troubleshooting cards replaced generic buying boilerplate.
- Explained individual ownership versus managed research access, persistent projects, privacy and billing differences.
- Preserved original external/contact checkout routes and Order Now buttons; no new payment URL invented.
- Historical legacy claims such as instant activation, refunds or 'all features included' require current policy verification before making promises.

### 10. Create distinct expert guides — DONE in source
- Ahrefs: Top Pages, DR/UR interpretation, anchor text, local markets, Content Explorer/Batch Analysis/Site Audit only where available, data freshness, client handoff.
- Semrush: Domain Overview, Keyword Gap, Backlink Gap, Backlink Analytics, Organic Research history, keyword targeting, content improvements, PPC context, reporting cadence and managed-access fit.
- Replaced four overlapping deep-dive cards for **each** with genuinely different decision-oriented points.
- Maintain a useful level of depth. Removing a repeated passage should lead to an informative replacement, not a thin page.

### 11. Add real worked examples — DONE in source
- Ahrefs: compare competitor linking websites; traffic decline; keyword clustering; daily research planning; newly gained/lost backlinks; broken links.
- Semrush: local service keyword planning; two-competitor Keyword Gap; backlink shortlist; technical client audit; free vs managed; paid versus organic.
- Worked example standard: `scenario → starting information → tool steps → interpretation → deliverable → verification`.
- Examples are illustrative. Do not invent customer testimonials or exact outcomes.

### 12. Provide appropriate comparisons — DONE
- Ahrefs compared by research task with Semrush and Majestic.
- Semrush compared by task with Ahrefs and SE Ranking.
- Separate **tool comparison** from **direct individual subscription vs managed group access**, because those answer different questions.
- Related products should be exactly four, active, relevant and linked to published local slugs. Verify this independently per new product.

### 13. Restructure FAQs — DONE in source
- Replaced duplicate price/order questions and unhelpful 'are all features included' answers with specific buyer and workflow questions.
- Avoid identical questions across tool pages; do not answer a price in multiple different explanatory paragraphs.
- FAQ schema should agree with rendered questions.

### 14. Semantic deduplication audit — DONE source changes
- Audited repeated facts by topic: price, credit allowance, exclusions, exports, account ownership, troubleshooting, features and value claims.
- Removed overlapping included-feature and promotional-benefit grids; removed obsolete jump anchors.
- One shared-template navigation edit briefly introduced empty array elements and broke the build. Fixed, reran checks. Lesson: **after removing optional sections, check jump nav and Astro render**.
- The final copy review replaced repetitive access caveats with specific actions rather than making everything shorter.

### 15. Human-sounding copy and punctuation — DONE for source records, repeat after each change
- Removed em/en dashes in current prose sources and in **both legacy product JSON records**, including headings, titles/excerpts and descriptions.
- Fixed punctuation created by the first automated dash cleanup (e.g. title and duration labels) in a second pass.
- Checked comma-heavy prose; avoid formulaic 'check/compare/verify' paragraph openings.
- Removed public phrases that revealed source research or internal editorial notes. Research citations and competitor names belong only inside private audit docs.
- Preserve meaningful hyphens in filenames, URLs, product names and technical compounds.

### 16. Logos, icons and related cards — CHECK per render
- Genuine product logos must be committed locally. Ahrefs mapping was changed from hotlinked image back to a locally committed image.
- Inspect whether the **correct local logo** appears in hero, homepage cards and related cards. The hero may render a wordmark fallback depending on its logo-verification flags.
- Every SVG icon ID must resolve, and an icon should match the subject of its card.
- Check 4 related published products, appropriate logos, working routes and mobile card sizing. Do not accept an old watermarked screenshot or invented initials.

### 17. Commercial truth and SEO — CHECK per product
- Confirm price and duration consistency in hero, limits, checkout, JSON and metadata. The source currently preserves $20 / $5.
- Inspect unique H1, H2/H3, canonicals, FAQ/Product/Breadcrumb schema, redirect chains, sitemap/indexability, alt text and internal links.
- Investigate suspicious SKU/record fields, legacy promotional claims, access rights and explicit provider licensing differences. **No guessing**.
- Verify Order Now destination is the original approved link. A link check does not authorise a test purchase.

### 18. GitHub readback and CI — DONE for last source commit
- Read back updated files, checked JSON parsing, content text and exact modified components.
- Current confirmation: commit **`16bfedb2`**, with **5/5** checks successful: Astro build, website verification, CMS integration, offline readiness and internal linking.
- Older tests failed after malformed navigation edit, then succeeded after fix. Report the *latest* SHA, not an earlier passing build.

### 19. Live deploy and real visual QA — LIVE PENDING
- A public HTML content check previously confirmed that both pages contained the new guide sections. The **last pricing-layout polish** was source-verified by CI, but fresh screenshots of this final state are not attached to this audit.
- Check both exact URLs in a fresh production browser: `/ahrefs/` and `/semrush-group-buy/`. Inspect at desktop and mobile widths.
- Ensure hero pricing appears once prominently in the purchase card; Semrush hero sentence is the new natural text; CTA works; sections are readable; no hidden white text or clipped logos; tables and FAQs behave on mobile.
- Only label `LIVE VERIFIED` after checking actual deployed content and appearance. Do not equate GitHub CI success with Cloudflare deployment.

## Part B. The precise one-product execution plan (repeat for every new main product)

Every new product is treated as its **own research and quality unit** before expanding into 10-product batches.

| Step | Action | Required proof |
|---|---|---|
| 01 | Inspect `content/products/<slug>.json`, publication/retirement, original price, slug and checkout | Record snapshot |
| 02 | Read existing Astro page/profile/template and production HTML | Existing section inventory |
| 03 | Read actual matching product pages in every relevant ZIP archive | Exact pages and headings |
| 04 | Compare source topics, old CMS HTML and rendered page | Gap matrix: found/missing/unsafe |
| 05 | Plan section responsibilities; preserve substantial useful length | One-fact-one-section map |
| 06 | Rewrite overview and 4 meaningful features | Product-specific data |
| 07 | Produce 4 accurate audiences and 4 sequential workflows | Card-by-card audit |
| 08 | Create single entitlement table with stated, excluded and unverified rows | Verified account facts |
| 09 | Write real buying/activation instructions without invented guarantees | Checkout/service checks |
| 10 | Explain direct account versus managed access | Ownership/feature distinction |
| 11 | Add missing detailed guides and practical examples | Research-based new value |
| 12 | Add relevant tool comparison, four related tools and useful internal links | Verified product slugs |
| 13 | Write unique FAQs and matched answers | No repeated price/feature FAQ |
| 14 | Audit every paragraph for generic patterns and semantic repetition | Duplicate-topic scan |
| 15 | Clean long dashes, comma stacks, awkward AI syntax and source-note leaks | Prose scan |
| 16 | Verify authentic **local** logo and relevant SVG icons in all placements | Asset/image review |
| 17 | Check hero duplication, responsive layout, spacing, headers and anchor links | Desktop/mobile inspection |
| 18 | Audit SEO title, H1/H2, schema, canonical, redirects, sitemap and alt text | SEO checklist |
| 19 | Read back all changed data/JSON, check unrelated-file diffs, push to GitHub | Commit and source readback |
| 20 | Check all five GitHub workflows; fix failures before continuing | Exact SHA with conclusions |
| 21 | Verify actual production pages, mobile/desktop and CTA after deployment | Screenshots/HTML proof |
| 22 | Update ledger with DONE/PENDING/BLOCKED, issues and next product | Per-product sign-off |

## Part C. Do not repeat these mistakes

1. Never write product text from generic knowledge when actual ZIP source HTML exists.
2. Never substitute copying a competitor's prices or access rights for verifying our account.
3. Never make a page thin to remove duplication; restore unique value and precise examples.
4. Never reuse the same feature paragraph in overview, cards, workflow, deep guides and FAQ.
5. Never invent logos or use external image links for product logos.
6. Never introduce dead nav anchors, empty arrays or changes to all pages from a two-product patch.
7. Never 'fix' a questionable SKU, old refund claim or checkout target without checking its dependency.
8. Never claim everything is live based solely on a green build.
9. Never leave source names, ZIP names or internal research process in public copy.
10. Never mechanically replace punctuation without reading back titles, durations and sentence sense.

## Part D. Next steps / handoff

- Reference status: **Ahrefs + Semrush source QA passed; independent final visual confirmation of the latest pricing cleanup pending.**
- Next individually audited product: **QuillBot**, then Moz, Ubersuggest, KWFinder, Majestic, Serpstat, SpyFu, Similarweb, Surfer SEO and SE Ranking in priority batch B01.
- For the full 176-record inventory and 18 batches see `docs/product-audit-master-batch-ledger-2026-12-05.md`. The 174 remaining records are an inventory queue; do not claim all are published.
- Existing 18-point quality gate remains mandatory: `docs/product-page-batch-quality-gate.md`.
