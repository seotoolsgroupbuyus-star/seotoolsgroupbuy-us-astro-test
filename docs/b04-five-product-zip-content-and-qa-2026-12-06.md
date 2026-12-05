# B04 five-product source implementation and quality gate

**Batch:** B04, five published/in-stock products: Jasper AI, WordAI, Copy.ai, Frase and Writesonic. Audit and implementation 2026-12-06.

## Source evidence and scope

Read all five original `content/products/*.json` records and their current source-rendered design precedence. Opened matching actual HTML files nested in the user's `seogruopsbuy(20261205-184628).zip`, rather than relying on product titles or generic descriptions:

| Product | Matching archive page examples | Source-backed unique topics |
| --- | --- | --- |
| Jasper AI | `digitavision.com-html.zip/tool__jasper-ai--83233868ebd0.html`; `groupbuyseotools.org-html.zip/seo-tools__jasper-ai-group-buy--d0934e2c3337.html`; `seogroupsbuy.com-html.zip/jasper-ai-group-buy--87f08565b920.html`; also Faisal, Noxtools, ToolCookies, ToolsPit, ToolzBuy | Brand Voice, tone consistency, campaign assets, long-form and emails, marketing workflows, team permissions |
| WordAI | `digitavision.com-html.zip/tool__wordai--0e3ec645e5d8.html`; `groupbuyseotools.org-html.zip/seo-tools__wordai-group-buy--070f05be08ea.html`; `seogroupsbuy.com-html.zip/wordai-group-buy--5ddfac77044f.html`; also GroupBuyTools, Noxtools, ToolzBuy | Sentence/paragraph rewriting, adjustable intensity, variations, bulk rewriting, HTML, meaning preservation |
| Copy.ai | `groupbuyseotools.org-html.zip/seo-tools__copy-ai--e9b0c1f2dc86.html`; `noxtools.com-html.zip/copy-ai-group-buy--3b62bb521a29.html`; `seogroupsbuy.com-html.zip/copy-ai-group-buy--a1d34bcd4ef3.html` | Product descriptions, email campaigns, ads, social copy, marketing workflows and team restrictions |
| Frase | `digitavision.com-html.zip/tool__frase--4968e95a5cbe.html`; `groupbuyseotools.org-html.zip/seo-tools__frase-io-group-buy--5e9aa46bfbc1.html`; `seogroupsbuy.com-html.zip/frase-group-buy--b0c8c6b23131.html`; also GroupBuyTools, Noxtools, ToolCookies, ToolzBuy | SERP research, question research, briefs, content editor, content score caveats, drafting and shared document limits |
| Writesonic | `digitavision.com-html.zip/tool__writesonic--d1e8b14bea7a.html`; `groupbuyseotools.org-html.zip/seo-tools__writesonic-group-buy--fb75dfadb10a.html`; `seogroupsbuy.com-html.zip/writesonic-group-buy--7098ca1b5b2d.html`; also Noxtools | Article drafts, marketing templates, content structure/SEO, emerging AI search/GEO tools with tier caveats, managed credit limits |

A filename in the same archive for `closercopy-ai` is an unrelated product; it was **not** used as Copy.ai research evidence. Source sites' amounts, discounts, trials, activation promises, unlimited words, team features and entitlements were not adopted as our facts. The vendors' capabilities were distinguished from the unknown permissions of our particular managed sessions.

## One-by-one product source implementation

### Jasper AI

Source record: `publish` / `instock` / listed sale `$5` / regular `$10`. Commercial fields untouched. Previous batch-two profile has generic marketing descriptions; new winning source module offers brand-oriented campaigns with **4 real feature descriptions, 4 distinct audiences, 4 workflow actions, 8 extended guides and 5 FAQs**. No unlimited-generation or private Brand Voice guarantee. Current official Jasper brand page now emphasizes marketing agents; see https://www.jasper.ai/brand as contemporary vendor context, not managed-seat entitlement evidence.

**Authentic asset resolved:** downloaded the official Jasper PNG wordmark from the vendor's 2025 brand guide link (https://www.jasper.ai/brand), verified its PNG signature and dimensions in GitHub Actions run `47560119716`, inspected the actual PNG, saved locally at `public/assets/images/hero-logos/jasper-ai.png`, and mapped it through `product-logo-assets.js` and `BatchProductHero.astro`. Public CDN parity must still pass the final browser run.

### WordAI

Source record: `publish` / `instock` / listed sale `$5` / regular `$10`; untouched. New rewriting-specific content covers meaning preservation, variations, creativity settings, optional HTML/bulk, originality checks. Four feature/audience/workflow items, eight guides and five FAQs. Existing `wordai.svg` local brand asset mapped.

### Copy.ai

Source record: `publish` / `instock` / listed sale `$5` / regular `$10`; untouched. New separate content on product listings, email segments, social/ad copy and conditional workflow automation. Four feature/audience/workflow items, eight guides, five FAQs. The overlong legacy SEO title was replaced with concise `Copy.ai Group Buy – Marketing Copy & AI Writing Tools`. Existing `copyai.svg` logo mapped.

### Frase

Source record: `publish` / `instock` / listed sale `$5` / regular `$50`; untouched. SEO brief, topic gap, competitor SERP, content scoring and updates now have unique workflows rather than a generic AI-content list. Four feature/audience/workflow items, eight guides, five FAQs. Existing `frase.svg` logo mapped. Original CMS price claim of `$1` is **not** carried into the new rendered profile.

### Writesonic

Source record: `publish` / `instock` / listed sale `$5` / regular `$10`; untouched. Article versus AI search visibility features are differentiated; credit/model/GEO privileges marked conditional. Four feature/audience/workflow items, eight guides, five FAQs. Existing `writesonic.svg` logo mapped.

## Code and SEO coverage

- Added `src/lib/product-b04-priority.js`; the approved `BatchProductPage.astro` consumes each product's dedicated winning `profile`, `editorial`, `overview`, `included` and `guides` instead of legacy generic sections.
- B04 products use one central four-row entitlement table; shared generic notes/extra buying FAQs are not stacked on the dedicated five B04 FAQs; legacy HTML remains in CMS JSON for reference but is not rendered by the batch layout. Where a session capability is unverified, the page labels it conditional.
- Routing now curates exactly four relevant published and in-stock related items for each product. Checked all related slugs in existing JSON records.
- `src/pages/[...slug].astro` adds FAQPage JSON-LD for the five visible B04 questions, alongside existing Product and BreadcrumbList schemas. Canonical generation remains slug-only.
- SEO descriptions rewritten to remove unsupported premium claims while preserving approved slugs, titles (except overly long Copy.ai SEO title), price/discount values, stock states and original externalURL records.
- Hero mapping now uses official local Jasper PNG and existing SVG logos for WordAI, Copy.ai, Frase and Writesonic. Shop and legacy related-card components now also prefer these five local authentic assets, with `object-fit:contain` and adequate padding.
- User's `externalUrl` fields currently contain `https://seotoolsgroupbuy.us/contact/`, but `purchaseLink()` in existing site routing resolves the displayed purchase button to configured `paymentBaseUrl`. This shared business logic was not altered. Real flow beyond the public CTA requires external account verification.

## Release checks

- Current full build QA: track GitHub commit-specific Astro, CMS, internal linking, offline and website verification checks. Their successful status does not prove live deployment.
- Added dedicated browser run `B04 live browser responsive SEO audit` via `.github/workflows/audit-b04-live.yml` and `scripts/audit-b04-live.mjs`. It checks five public pages at 375, 768 and 1440px for actual new guide text, H1, canonical, 4 features, 8 guides, 5 FAQs, 4 related links, loaded images, Product/FAQ/Breadcrumb schema, JavaScript errors and horizontal overflow, with 15 screenshots.
- Initial B04 run `47559964484`: **15/15 live product-page checks passed** before the stricter Jasper-logo gate. Run `47560267032` then correctly detected stale production Jasper logo while the official asset was still propagating; the other 12 views passed. Recheck on final source deployment and store the latest artifact. Human visual review, paid-feature permissions and actual checkout/activation remain separately pending until verified.
- Prior B01/B02 source audits and deferred legacy generic-copy cleanup remain out of scope, per user instruction. Newly written B04 prose uses specific tasks and keeps copy useful without adding unverified commercial promises.

Status at report creation: **B04 source/copy implementation committed; live viewport evidence pending**.


## Final CI and production browser evidence — VERIFIED

- Final B04 **source and marketplace card** commit: `88c0674c56c84b344b03f727802252029e6b2158`. Its five GitHub Actions workflows completed successfully: Astro build, website verification, CMS integration, internal linking/crawl and offline source readiness.
- Final **strict live browser QA** workflow: `B04 live browser responsive SEO audit`, GitHub run `47560889914` from `a3abc8371b62779a0f5f7607427e1cb71b309c68`. The run completed **SUCCESS**, with **15/15 product page/viewport tests PASS** and **zero detected failures**. Details and screenshots are stored in GitHub artifact `b04-live-browser-audit` ID `15948619928` (15 screenshots and `report.json`).
- For every product and viewport, automation confirmed HTTP 200, one H1, correct canonical/description, four feature cards, eight distinct guide cards, minimum five FAQs, four related products, presence of the new source content, zero exact long-form repeated paragraphs, no duplicate FAQ question labels, no missing referenced SVG sprite IDs, no broken section anchors, no horizontal overflow, loaded image assets, local hero logo, valid Product/BreadcrumbList/FAQPage JSON-LD and no uncaught JavaScript errors.
- Separate **live /shop/ search QA** confirmed exactly **five out of five** named product cards and matching authentic local asset URLs: Jasper PNG, WordAI SVG, Copy.ai SVG, Frase SVG, Writesonic SVG. The shop renders **20 cards initially** and filters/re-renders on search. The first naive audit incorrectly treated Jasper/Copy.ai not being among those 20 as a missing-record error; the corrected browser check searched by product name and found both. All five shop checks PASS.
- Genuine Jasper wordmark was downloaded from Jasper's official brand guide and validated in run `47560119716`. The vendor asset is checked into `public/assets/images/hero-logos/jasper-ai.png` and shown in the hero and marketplace. Other four existing local logo assets load in both.
- Run: https://github.com/seotoolsgroupbuyus-star/seotoolsgroupbuy-us-astro-test/actions/runs/47560889914

**B04 final source and automated production QA: PASS.** Full paid-account entitlement/credit limits, login/activation, commercial permissions, and final aesthetic/human design-polish approval remain **external/manual confirmation**, not automatically inferred from website HTML. Per user direction, the separate retrospective generic-copy sweep for previously completed batches is deferred. The new B04 copy itself uses task-specific wording and no unverified sales figures.
