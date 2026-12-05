# B03 five-product detailed source and rendered-path audit

Scope and date: 2026-12-05; Canva, Envato Elements, Grammarly, ChatGPT, Freepik, in exact B03 order. **Audit only.** Previously audited B01/B02 and deferred generic-copy cleanup were not reopened. Do not label this batch complete merely because the prior Canva renderer commit passed CI.

## Evidence examined

- Read current default-branch JSON records for all five products; every record has `status=publish`, `stockStatus=instock`, `price=5`, `buttonText=Order Now`, and `externalUrl=https://seotoolsgroupbuy.us/contact/`. This existing URL is not evidence of a working paid portal. These fields remain unchanged.
- Read `src/pages/[...slug].astro` routing, `src/components/BatchProductPage.astro` renderer, batch-one profiles/editorial/deep guides, batch-four ChatGPT modules, new Canva B03 profile, icon mappings and actual SVG sprite definitions; verified the five brand logo mappings against corresponding directory **filenames**.
- Opened genuinely matching product HTML from the uploaded nested ZIPs. Relevant independent archive site counts (not counting repeated archived copies): Canva 7, Envato Elements 8, Grammarly 7, ChatGPT 7, Freepik 6. Not every site supplies equally substantial content. Product page headings and relevant topics were inspected; competitor prices, availability, grants and guarantees are not evidence of our account rights.
- Prior Canva renderer commit `a3ca722480aae688952910d9779ad7961c0c28cd` passed five GitHub Actions (build, website verification, CMS, internal crawl, offline readiness) at check time. This **does not** prove latest audit documentation SHA deployed.

## Individual product evaluation

### 1. Canva (`canva`) — new content implemented; QA pending

- **Existing route:** batch layout, with `b03Canva` explicitly selected before legacy data for `profile`, `editorial`, `overview`, `included` and the eight expert guides. Editorial precedence was repaired separately to keep previous batch overrides from replacing the B03 audiences/workflow.
- **Research topic parity:** archived pages address editable templates, stock assets, Background Remover, Brand Kit, Magic Resize, presentations, social graphics, direct-versus-managed access, licences and permission limits. New source explicitly addresses those topics without assuming premium rights.
- **Content:** four Canva-specific features, four audiences, four sequential workflow actions, three distinct insights, four scoped included items, eight guides and five FAQs in `src/lib/product-b03-canva-priority.js`. New module has no em/en dash characters. Broad claims in legacy CMS HTML (including full Pro equivalence, automatic renewal and savings) are NOT adopted as confirmed in the new module.
- **Remaining blockers:** visible `whyCards`, access copy, buying copy and generic rendered FAQ still need a section-overlap audit; ensure the eight guides do not re-explain limitations in five places. Verify actual Canva logo appearance, four related live links, desktop/mobile layout, download/feature rights and live production parity. File existence is not visual authenticity.
- **Status:** SOURCE CONTENT IMPLEMENTED / CI PASSED ON PREVIOUS RENDER COMMIT / FULL LIVE QA PENDING.

### 2. Envato Elements (`envato-elements`) — **P0 routing/design gap**

- **Critical finding:** the renderer selection in `src/pages/[...slug].astro` has no matching `batchOneProfiles` through `batchEighteenProfiles` or `prioritySixProfiles` profile for this slug in the primary product modules inspected. Therefore Envato does **not** take the approved compact `BatchProductPage` branch and uses the legacy product-description route. Add an independent, truthful Envato profile/editorial and route through approved template before calling B03 complete.
- **Legacy HTML content contains unverified claims:** “Instant Access”, “24/7 Support”, a five-year experience claim, testimonials, strong resource access guarantees, and multiple unrelated pricing comparisons. Those must be individually verified or removed from customer-facing copy when redesigning; never fabricate promises.
- **Source topics to cover:** actual asset types (stock footage, video templates, graphic/presentation templates, fonts, audio/music, photos, web themes), format compatibility, licence/project registration nuances, download rights, sharing restrictions, direct vs managed subscription, asset selection and end-to-end file use. Independent source captures include DigitaVision, Faisal IT Tools, GroupBuySeoTools.org, GroupBuyTools.org, NoxTools, Seogroupsbuy.com, ToolCookies, ToolzBuy.
- **Asset:** local mapping exists at `/assets/images/hero-logos/envato-elements.png`, exact directory filename verified. Not proof of brand authenticity or use in current legacy hero (legacy JSON references older JPG).
- **Status:** FAIL (missing approved batch layout; legacy promotional claims). This is the first B03 correction priority.

### 3. Grammarly (`grammarly`) — existing batch material; source gaps and QA pending

- **Route:** `batchOneProfiles`, `batchOneEditorial`, `batchOneDeepDive` provide a four-feature, four-audience, four-step baseline with grammar, punctuation, clarity, tone and cautious shared-account privacy coverage. Dedicated icon mapping exists.
- **Archived topics:** grammar vs fluency, tone, style/conciseness, integration methods, rewrite/AI help, plagiarism/citations (plan-dependent), students, editors, and direct-vs-managed session rights. Do not guarantee plagiarism checks or private plugin integrations without permissions.
- **Gaps:** current general feature cards and four legacy expert-guide sections underrepresent distinct detailed workflows such as a formal email editing pass, professional document clarity check, citation/AI-output review and proofing technical copy. Add only researched nonduplicating guides after checking overlap. The original CMS HTML contains outdated regional price/deal sections; verify whether rendered before altering.
- **Asset:** mapped `/assets/images/product-logos/grammarly.svg`, file confirmed in repository listing; pixel/logo authenticity unverified.
- **Status:** PARTIAL / detailed source gap, four related links, live responsive verification pending.

### 4. ChatGPT (`chatgpt`) — existing batch material; vendor-entitlement/privacy critical

- **Route:** `batchFourProfiles` and batch-four editorial/deep modules are in the batch renderer. Source profile focuses on drafting, brainstorming, code assistance and analytical questioning.
- **Important exact source issue:** the profile description currently includes the editorial/process wording `external group access must not be represented as an official private subscription.` This is unsuitable as a published product description, grammatically lowercased after a period, and should be replaced in the next ChatGPT content correction with user-facing account-access explanation.
- **Archived topics:** prompting for drafting, revising coding, data/file analysis, image tasks, research/source verification, privacy/session-history differences, model availability and use caps. Do not state any particular “latest” model, subscription tier, unlimited GPT access, file upload, image generation, deep research, account guarantee or quotas without live entitled-account evidence; ZIP captures may be dated. GroupBuySeoTools.org source also highlights account lockout and privacy risks.
- **Legacy CMS HTML contains generic accuracy claims and “Plus for $5” entitlement wording.** Current record $5 is verified, Plus entitlement is not.
- **Asset:** mapped `/assets/images/hero-logos/chatgpt.png`, filename exists. Need rendered logo and relation mapping QA.
- **Status:** PARTIAL / claim and source-depth corrections needed; direct managed-seat rights and live rendering unverified.

### 5. Freepik (`freepik`) — existing baseline; source gaps and QA pending

- **Route:** `batchOneProfiles`, `batchOneEditorial`, `batchOneDeepDive`; four basic features, audiences and workflow, with caveats about licences, file formats, assets and conditional AI/download access.
- **Source topics:** vectors vs PSD mockups, photos/illustrations, icons and graphics, editable formats, export/software compatibility, licensing/attribution, asset selection for posters or social campaigns, AI generation/download quotas conditional on plan. Confirm whether Flaticon access is truly included; never infer from vendor ecosystem or competitor listings.
- **Gap:** current deep guide baseline is only a few generic asset paragraphs; needs specific step-by-step examples (PSD versus SVG, social banner from downloaded asset, print vs web, commercial-use checks) without repetitive disclaimer blocks.
- **Asset:** mapped `/assets/images/product-logos/freepik.svg`, matching local filename verified. Rendered appearance remains pending.
- **Status:** PARTIAL / source expansion and live QA pending.

## Cross-batch quality gates

| Check | Canva | Envato | Grammarly | ChatGPT | Freepik |
| --- | --- | --- | --- | --- | --- |
| JSON publish/instock confirmed | PASS | PASS | PASS | PASS | PASS |
| Prices/routes preserved | PASS | PASS | PASS | PASS | PASS |
| Matching ZIP product pages inspected | PASS | PASS | PASS | PASS | PASS |
| Approved compact batch template | PASS source | **FAIL** legacy route | PASS source | PASS source | PASS source |
| Product-specific content depth | New 8 guides | **FAIL** legacy | PARTIAL | PARTIAL | PARTIAL |
| No dubious access claims | CONDITIONAL PASS in B03 module | **FAIL** legacy | PENDING managed rights | **FAIL** editorial wording + tier | PENDING managed rights |
| Icons source IDs | Source present | Mapping source present, template not used | Source present | Source present | Source present |
| Brand asset path filename | PASS | PASS | PASS | PASS | PASS |
| Authentic asset inspected | PENDING | PENDING | PENDING | PENDING | PENDING |
| Four relevant live/in-stock related links | PENDING | PENDING | PENDING | PENDING | PENDING |
| Full semantic dedup of actual rendered DOM | PENDING | FAIL old page | PENDING | PENDING | PENDING |
| SEO title/description | Inspect live parity | Inspect live parity | Description advertises plagiarism without verified entitlement | Title mentions $5; do not assume Plus tier | Generic meta; improve later |
| 375/768/1440 responsive, live production | PENDING | PENDING | PENDING | PENDING | PENDING |

## Priority issues for next corrections

1. **P0:** Implement Envato Elements in the approved compact template and replace unverifiable legacy claims with accurate, product-specific copy; preserve existing product record commercial fields.
2. **P0:** Replace ChatGPT user-visible internal editorial warning and verify model/tier/rights language. Avoid making product access seem like an official private OpenAI subscription.
3. **P1:** Add research-grounded unique guides and worked examples to Grammarly and Freepik without stacking duplicate feature lists or licensing caveats.
4. **P1:** Verify Canva layout/FAQ/feature-overlap, all five related links and actual images; do not automatically change payment URLs.
5. **Release:** Verify logo appearance not just files, relevant SVG IDs, schema, canonical/slug, internal link and CTA destinations, successful GitHub Actions on final content SHA, current production HTML and mobile/desktop screenshots. All remain independently pending.

**Sign-off: B03 AUDITED; NOT FULLY APPROVED.** Continue one product at a time with Envato Elements first because of the template failure. The owner explicitly deferred retroactive generic-wording cleanup of previously completed batches; do not restart B01/B02.
