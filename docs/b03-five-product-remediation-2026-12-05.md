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
