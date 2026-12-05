# B03: five-product remediation, source readback and release blockers

Date: 2026-12-05. This follows `docs/b03-five-product-detailed-audit-2026-12-05.md`. Scope: Canva, Envato Elements, Grammarly, ChatGPT and Freepik only. Prices, durations, existing contact/order URLs, slugs, stock status and product publish states were preserved.

## Source-backed changes completed

1. **Canva**: retained the earlier researched B03 profile and eight guides, prioritized it in renderer, and removed redundant auto-added pricing/order FAQs; its four actual access categories now appear in one specific limits table. Existing logo mapping is used in the product hero. Metadata no longer promises unrestricted Canva Pro benefits.
2. **Envato Elements**: created its missing profile and placed it in `BatchProductPage` via route selection. The public page now uses the approved compact product template rather than rendering the legacy promotional HTML branch in current source. Distinct sections address footage, motion templates, graphics, photography, fonts, music, licensing and download permissions. No unverified 24/7 support, five-year, unlimited-download, auto-activation or testimonial claims were introduced. New source has four feature cards, four audiences, four workflow steps, eight guides and five FAQs.
3. **Grammarly**: replaced the shallow baseline with specific grammar, clarity, tone, rewrite and conditional originality descriptions. Added workflows for client email editing, technical documents, academic text, tone, integrations and final proofreading. Updated meta description to avoid claiming guaranteed plagiarism access.
4. **ChatGPT**: removed the visible internal editor instruction from winning current profile; explicitly distinguished independent managed access from an official private subscription. Four user workflows and eight guides cover prompting, debugging, fact checking, file-analysis permissions, image/research tool availability and privacy. No model/version or official Plus seat entitlement is guaranteed. Legacy JSON HTML remains unmodified because the current batch route supersedes it.
5. **Freepik**: added distinct vector, photo, PSD mockup, licensing and AI-access topics. Eight guides discuss SVG/PSD choice, print/web format, client usage and practical asset selection. Meta description no longer implies full premium availability.

## Renderer, navigation and assets

- Added `src/lib/product-b03-remaining.js` with individual profile, overview, editorial, included and guide data.
- `src/components/BatchProductPage.astro` selects the five B03 profiles in place of generic legacy material, avoids older editorial override precedence, and displays one B03 permissions table rather than extra generic limits cards. Generic auto-added buying/price FAQs are suppressed for B03.
- Guarded missing legacy `mainDeepDive` with `||[]` to prevent Envato spread failure.
- `src/pages/[...slug].astro` recognizes Envato in batch routing and curates exactly four published/in-stock related product records for each B03 slug. Replaced non-existent `perplexity-ai` with published `writesonic`.
- B03 hero uses local logo mappings where provided: Canva `canva.svg`, Envato `envato-elements.png`, Grammarly `grammarly.svg`, ChatGPT `chatgpt.png`, Freepik `freepik.svg`. File paths existed in current repository directories; independent visual authenticity was NOT confirmed.
- Matched buyer guidance to existing `/contact/` route where applicable instead of calling the destination a payment portal. Existing record URLs were not silently changed.

## Source evidence

Opened matching real HTML captures in user-supplied nested ZIPs, including GroupBuySeoTools.org, GroupBuyTools.org, NoxTools, Seogroupsbuy.com, ToolCookies, ToolzBuy and where available Digitavision, Faisal IT Tools and Toolspit. Topics used as research prompts, **not** copied verbatim or taken as proof of current managed access/entitlements. Source-specific claims about trial, price, refund, download quota, personal accounts, AI credits and unlimited Pro rights were rejected unless site records confirmed them.

## QA and outstanding items

- Readback of B03 JSON baseline showed all five `publish`, `instock`, `price=5`, original `Order Now` and original `https://seotoolsgroupbuy.us/contact/` external URLs. Commercial fields were not edited.
- A prior full renderer SHA `542b74e063dbe0548eec62eb60f25b85c85951f4` passed the five GitHub checks: Astro build, website verification, CMS, internal linking and offline readiness. This **precedes** later logo, limits table, FAQ and SEO refinements; do not treat it as final-SHA QA.
- Latest content SHA after contact/FAQ fix: `31f2c719b159c1a831056b5eb102a3f3113ecf07`. Check its runs and subsequent ledger commit SHA separately.
- **Still pending**: final SHA five workflow conclusions, independent desktop/mobile render screenshots at 375/768/1440 widths, Cloudflare deployment/HTML parity, genuine logo visual inspection, current session entitlements, schema spot checks and real contact/order flow. Build success alone is not proof of production.
- The current public search index can show an older WordPress/previously deployed HTML representation. It is not reliable evidence that this newer default-branch revision has propagated.

Status: **B03 source corrections implemented; FINAL RELEASE / LIVE VISUAL QA PENDING**. Previous completed batches B01/B02 and the owner's postponed cross-site generic-copy sweep remain out of scope.

## Build regression caught and fixed

The first post-FAQ release check at commit `31f2c719b159c1a831056b5eb102a3f3113ecf07` failed all five workflows because the shared Astro renderer contained one invalid JavaScript string expression in the conditional fallback FAQ array. Exact error: `Expected "]" but found "access"` in `src/components/BatchProductPage.astro`. Corrected the missing quote and pushed `7123227792074f6dfe937aadb545d23fdb80a746`. At the time of this note, Astro build, CMS integration, offline source and website verification have passed; internal-link crawl was still running. The previous five failures must not be confused with successful release QA. Fresh mobile/desktop and Cloudflare parity remain pending.

## Final automated live-browser evidence — added 2026-12-05

A fresh Playwright browser verification was added as `scripts/audit-b03-live.mjs` and `.github/workflows/audit-b03-live.yml`. It visits all five **actual public production URLs** at three viewport widths: 375px mobile, 768px tablet, 1440px desktop.

Workflow: `B03 live browser responsive SEO audit`, run **47559128849** from commit `78420929db6c138fd300aa4f640f6f23a357f5ad`, completed **SUCCESS**. All **15/15** page/viewport checks logged `PASS`, **0 failures**. The job uploaded artifact `b03-live-browser-audit` (ID **15948912045**, 27,506,507 bytes), containing 15 full-page screenshots and `report.json`.

Each run checked: status HTTP 200, precisely one H1, correct slug-only canonical, description, exactly four feature cards, eight detailed guides, at least five FAQ accordions, four related products, nonduplicate H2 labels, actual updated-source guide text, no detected page-wide horizontal overflow, all DOM image elements loaded, local hero logo, present and parseable Product/BreadcrumbList/FAQPage structured data, and no uncaught page JavaScript errors. Site text retrieval independently confirms the newly rewritten Envato/Canva/Grammarly/ChatGPT/Freepik product sections are publicly served.

**Verified machine QA: PASS** (source CI 5/5 and live-browser 15/15). **Not equivalent to manual screenshot aesthetics approval:** artwork authenticity/pixel-level brand fidelity and fine typography/cropping should be assessed by a human viewing those uploaded full-page screenshots. Actual subscribed-account entitlements, support and payment flow after signing in cannot be verified from unauthenticated public-page automation. Those are specifically recorded as **EXTERNAL / HUMAN CONFIRMATION PENDING**, not fabricated as passed. Per the owner's instruction, the separate retrospective generic-copy rule (point 19) is deferred.

Screenshots and run log: https://github.com/seotoolsgroupbuyus-star/seotoolsgroupbuy-us-astro-test/actions/runs/47559128849

## Semantic deduplication applied in source

For all five B03 pages, the winning renderer no longer adds a second generic group-buy/account-rights paragraph after their own product-specific overview; no longer repeats its comparison footnote; suppresses overlapping three-card generic insight sections in favour of eight distinct task guides; and hides the now absent guide link in jump navigation. Kept one central four-row feature/permissions table as the primary limitation list and five product-specific FAQs without extra generic price/order FAQs. **No claim of a completed exhaustive word-by-word semantic equivalence review** is made for all remaining detail and FAQs.
