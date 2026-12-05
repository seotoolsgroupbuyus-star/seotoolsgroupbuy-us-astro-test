# Product Pages: Detailed Master Audit SOP

**Scope:** `seotoolsgroupbuy.us`, Astro product CMS, GitHub repository `seotoolsgroupbuyus-star/seotoolsgroupbuy-us-astro-test`. Use this for every remaining primary product and every 10-record batch.

**Master inventory and batch tracker:** `docs/product-audit-master-batch-ledger-2026-12-05.md`.

This extends, rather than replaces, the existing 18-point `docs/product-page-batch-quality-gate.md`. Ahrefs and Semrush are reference cases. The purpose is to find and repair semantic gaps without reducing useful page length.

## Step 0: Product truth and scope (blockers)

- Confirm slug, published/draft/retired status, redirect history, named product, category and source record. A published product may have been retired in real life. Do not display a purchase CTA on a discontinued listing.
- Read original `content/products/<slug>.json`, its original HTML headings and paragraphs, current feature cards, detail modules, and shared template. Check if the rendered page uses or ignores the legacy HTML. Do not edit legacy copy assuming it appears publicly.
- Identify each existing approved price from the product record and its checkout. Global minimum $5, but **never reduce a higher price**.
- Preserve exact checkout route, Order Now CTA, product slug, canonical path, approved metadata, plan inclusions and original content facts. Do not modify SKU or portal identifiers until their usage is checked.
- Read exact production public URL and compare to current repository render; if deployment parity is uncertain, mark it pending.

## Step 1: Primary source comparison (all relevant archives)

1. Open the user-supplied 11-site reference ZIP; enumerate actual nested website captures, avoiding double counting duplicate site exports.
2. Open real HTML pages for the matching product and nearby comparison/how-to pages where applicable. Record headings, key features, workflow steps, audiences, caveats, access terms, buying instructions, FAQs and unique examples.
3. For each research claim classify: (a) stable vendor capability; (b) website-specific account entitlement; (c) dated or unverified marketing claim; (d) outdated retired offering.
4. Build a matrix: `research site | exact source page | topic | our original JSON | our rendered page | proposed action | evidence/verification`.
5. Add source-supported topics in the site's own original wording. Never copy an external site name, research note or source attribution into public customer text. No automated generic description based only on a brand name.
6. If competitor websites provide different prices, credits or feature access, retain **our own approved information** until its live truth is verified. Do not adopt their quotas or guarantees.

## Step 2: Content architecture (cover topics once)

A page has one responsible section per fact. Overlap is acceptable only as a short navigation hint.

| Section | Unique job | Common repetition to remove |
|---|---|---|
| Compact hero | Brand, benefit, starting price, Order Now | Full overview repeated verbatim |
| Overview | What the named tool does and how managed access differs | Pricing or allowance repeated |
| Features | Each distinct named module and user-visible capability | Same four feature descriptions repeated in 'Included' |
| Audiences | Four concrete jobs and their actual needs | Generic 'for everyone' blurbs |
| Practical workflow | Four consecutive real actions and decisions | Repeating feature list with different verbs |
| Entitlements and limitations | One full table of listed, excluded and unverified features, credits, projects, exports, devices | Same exclusions copied into every FAQ |
| Buying steps | Specific actual checkout and activation steps | Unsupported instant-access/refund guarantees |
| Direct vs managed | Ownership, permissions, privacy and project differences | Same limits block repeated |
| Single vs bundle | Actual named inclusions and conditional plan comparisons | Promising every catalog tool |
| Detailed expert guides | Distinct how-to reports, examples and outcomes | Rewriting the four feature bullets |
| Worked examples | Specific scenario, input, action, decision, verification | Generic 'compare data and improve SEO' |
| Related products | Four live, contextually relevant tool links | Random tools or retired links |
| FAQs | New questions based on real tool behaviours, troubleshooting, use limitations | Duplicated price/order facts and near-identical answers |
| Final CTA | Clear next step using the existing payment route | Additional unsupported sales claims |

Do not remove content merely to shorten the page. When two sections overlap, consolidate the fact and replace the redundant passage with useful independently researched information.

## Step 3: Line-by-line quality rules

- Check meaningful sentence intent: each paragraph must provide a new fact, action, example or decision.
- Check word/phrase repetition across the **whole page**, not only within one module. Build semantic clusters (credits, account limits, exports, pricing, login, refunds, project rights, common questions) and keep one authoritative explanation.
- Remove AI-style scaffolding: repeated 'Start by...', 'Compare...', 'Verify...', 'Rather than...', 'Before you buy...', or sentences making vague promises. Make the instruction tool-specific.
- Avoid long em/en dashes (`—` and `–`). Use simple natural punctuation. Do not remove necessary hyphens from URLs, compound technical words or official brands.
- Flag unnatural comma stacks. Aim for short clauses and natural sentence boundaries; do not impose mechanical word/character limits.
- No public text that says `original listing`, `research source`, `competitor page`, `we rewrote`, `source ZIP`, or `internal audit`.
- Do not publish fake case studies, unverified testimonials, savings percentages, guaranteed rankings, fabricated access counts or service guarantees.
- All headings specific to the product and unnumbered; no empty H2/H3, no repeated H1, and avoid identical H2s for different topics.
- Follow original readable two-line-or-longer product card text requirement without generic filler.

## Step 4: Design, assets, UX

- Preserve the approved compact product hero; match its spacing across pages without copying another page's content.
- Use genuine brand logos, locally downloaded and committed. Inspect image appearance. Use appropriate intrinsic sizing for horizontal wordmarks; test on white and dark backgrounds. No external logo hotlinks or fake initials.
- Product hero, homepage card, related-product thumbnails and product detail logo must use correct local assets without clipping.
- Use correct SVG icons for each topic and audience. Check IDs resolve; no duplicate/decorative symbols for unrelated features.
- Verify product cards, limits tables, comparison tables and FAQs on mobile and desktop for overflow, cropped text and contrast.
- No scroll reveal hiding content or excessive load delay. Validate keyboard navigation, sticky header and accessible link names.
- Verify every live CTA and related link, including pay-subdomain route if applicable; no dead `#bp-` anchors.

## Step 5: SEO and commercial checks

1. One H1, distinct logical H2/H3 structure. SEO title and meta description must be brand- and tool-specific, without outdated year.
2. Canonical matches approved slug path. Check redirects from old paths and avoid two indexable copies.
3. Product/FAQ/Breadcrumb structured data must align with rendered content and sale availability; do not mark retired informational pages as purchasable.
4. Validate internal links to relevant tools, categories, pricing plans, real supporting articles and related products.
5. Include local authentic images, correct alt text and responsible lazy loading; inspect broken/missing assets.
6. Preserve any SEO metadata that has been explicitly approved unless a defect is verified.
7. Cross-check listed price, product title, visible pricing, CTA label, duration text, and actual payment destination. Never invent account rights.

## Step 6: Technical audit & verification

**Before commit**
- Inspect the diff for accidental modifications to CMS entries, unrelated pages or shared styles.
- Check source-specific conditional templates do not accidentally change unrelated products.
- Verify the actual JSON parses. No long dash characters in public prose fields. Spot-check comma-heavy and repetitive sentences.

**After commit**
- Read back the exact records and shared data modules.
- GitHub Actions: Astro build, website verification, CMS integration, internal link/crawl audit and offline readiness. Check actual run SHA and conclusion.
- Check redirect inventory, index/canonical/sitemap changes if applicable.
- Separately inspect the live production page on mobile and desktop. Screenshot compare hero, logo, CTA, tables, headings, content and FAQ. A green build is not proof of production deployment.
- Review the purchase destination only to verify route; do not place a test order without authorization.
- Record `passed`, `failed` or `pending` individually. Never announce "live complete" if rendering is unverified.

## Step 7: Every batch's required deliverables

1. Scope ledger: up to 10 products, original statuses and any retirement exclusions.
2. Source-page/topic matrix for each product, with unique useful additions and rejected unsupported claims.
3. Content diff summary: removed duplicate topics, expanded guides, buyer facts unchanged, FAQ revisions, headings and punctuation check.
4. Logo/icon mapping and related links report, plus exact 4 relevant live related tools.
5. Technical report: build SHA, action status, canonical/schema, links, CTA and asset checks.
6. Screenshots of actual desktop and mobile rendering where accessible; otherwise explicit pending note.
7. Commit IDs, remaining blockers and the next 10-product list.

## Baseline lessons from Ahrefs and Semrush

- Semrush's audiences had incorrectly paired headings and bodies. Check every card one by one.
- Ahrefs repeated daily allowance and credit conditions too widely. The limits table should own that explanation.
- Both originally had overly generic shared-comparison and purchase paragraphs. Replace with product-specific permissions and concrete workflows.
- Restoring useful legacy product HTML is important, but only after checking whether the current Astro template renders it.
- Removing a section can leave broken jump anchors and syntax errors. Check the compiled navigation after every shared template edit.
- Comparing GitHub's source to actual production is mandatory before calling a page live.
- Earlier logo fixes accidentally used an external URL. Use local files only.
- Scan **all copy sources** (new profiles, detail modules, legacy JSON, excerpts and titles), not just the visible guide dataset, for long dashes and source-note leaks.
- An item can appear in an archive and not be provided in our actual shared account. Mark that capability unverified.
- Product record SKU or stock state can disagree with its name. Flag and verify usage instead of changing routes based on a guess.

## Gate outcome schema

`NOT STARTED → RESEARCHED → DRAFTED → COPY AUDITED → SEO/ASSET AUDITED → SOURCE BUILD VERIFIED → PUBLIC RENDER VERIFIED → DONE`

A blocked/retired item uses `BLOCKED` / `INFORMATIONAL` and requires an explicit reason. All unspecified stages remain pending.

## Mandatory additional gate: action-driven, specific English copy (2026-12-05)

This checkpoint is mandatory for **every previously redesigned page and every future product page**, in addition to the existing full-page semantic deduplication and source research. Detailed acceptance guidance: [action-driven English copy audit](action-driven-english-copy-audit-2026-12-05.md).

- Audit the **actual rendered English copy**, not just dormant legacy CMS HTML; inspect hero, feature cards, included tools, audiences, workflow, guides, examples, comparisons, limitations, FAQs, related-product summaries and CTAs.
- Flag vague filler such as "best tool", "powerful solution", "fast and reliable service", "great support", "boost your rankings", "save time easily", "perfect for everyone", "amazing results", and equivalent passive/general claims. Do not blindly ban a word if its sentence already contains clear substantiated information.
- Rewrite every flagged sentence to supply a **confirmed** named capability, user input, action, meaningful output, decision, practical example, constraint or real ordering/support step. Keep natural English only, with tool-specific wording, not a replicated five-product copy template.
- Cross-check product topics with genuine matching pages inside user-supplied ZIPs; do not copy their sales guarantees or assume their prices, credit quotas, trials or policies apply to our offering. An illustrative screenshot is not entitlement evidence.
- Remove semantic overlap across all visible sections. Keep one authoritative explanation for each price, limit, access feature, exclusion or policy, and replace duplicate paragraphs with new valuable product-specific detail without making pages thin.
- Preserve existing prices, billing periods, payment links, exact slug, brand/design, URLs, authentic assets, approved metadata and factual content unless expressly authorized otherwise.
- In every per-product QA report, record **generic before -> specific after**, source/verification evidence, duplicate fact removed/replaced, preserved original fact, and remaining uncertainty. Recheck after commit and independently confirm live desktop/mobile parity.

**New sign-off field:** `ACTION-DRIVEN ENGLISH COPY: PASS / FAIL / PENDING`. No product receives full DONE with this field pending. Do not retroactively mark old batches passed just because an older QA reported good prose.
