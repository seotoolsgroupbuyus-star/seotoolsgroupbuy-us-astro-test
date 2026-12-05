# B08 five-product content and public QA report

Reviewed: 2026-12-06. Final status: 19/19 documented gates PASS within source/public and previously owner-confirmed payment scope.

## Scope and protected commercial values
- `ai-content-labs`: published and in stock, $5.
- `aiseo-ai`: published and in stock, $5.
- `alexa`: discontinued, out of stock, no price and no checkout link.
- `amztrackers`: published and in stock, $5.
- `animoto`: published and in stock, $5.
- All existing slugs, amounts, regular/sale fields, stock flags, SKUs, purchase destinations, payment resolver and activation implementation preserved. Paid access and activation were previously tested and confirmed by the owner. They were not retested with a transaction during this audit.

## Product-specific changes and source gap decisions
- AI Content Labs: restored template tasks, external provider API-key requirements, long-form outlines, writing review. Excluded external seller rates, blanket provider entitlements and unsupported automatic ranking claims.
- AISEO: article drafting, paraphrasing, readability and SEO topic planning; advanced AI visibility is conditional because available modules can change. Excluded external promotional pricing and unlimited credits.
- Alexa Internet: retired website-rank service. Informational page only, with no order button. Excluded an outdated external sale listing and unrelated voice assistant information.
- AMZ Trackers: Amazon rank trends, keyword baselines, marketplace filtering, competitor signals and listing experiments. Excluded other sellers' pricing, guarantees and unsupported current account quotas.
- Animoto: scene templates, photo/video clips, captions, soundtrack rights and export restrictions. Excluded unsupported unlimited export, watermark removal or blanket media licensing claims.

## Rendered source routing
- Four active products use dedicated B08 records through the shared approved compact product template.
- Each active product has four feature cards, four audiences, four sequential steps, two specific caveats, four included/access checks, eight guides and five FAQs.
- FAQPage structured data uses the same five questions as the customer-facing FAQs.
- Four curated relevant published/in-stock related product links per active page.
- Four shop summaries and separate first-use instructions included.
- Alexa remains a discontinued informational record without a purchase action.
- Wrong original CMS images removed for Alexa (unrelated tool) and AMZ Trackers (unrelated tool), rather than mislabeling them as original logos.
- Newly authored customer-facing English uses task-specific feature explanations and no long typographic dashes or external research attribution.

## First real browser audit
Initial workflow run `47575964725`: 12/12 viewport attempts for four active products plus desktop informational Alexa. Three active pages had 3/3 pass. AI Content Labs had 3/3 failures due to missing Product structured data; everything else in that automated audit passed. Removed AI Content Labs from an old schema exclusion list without modifying commercial routes.

The final successful 15-view browser workflow `.github/workflows/audit-b08-live.yml` now checks four published products and informational Alexa at mobile 375, tablet 768 and desktop 1440. Checks include canonical, one H1, SEO metadata, page-specific guide, four features, eight guides, five matching FAQs, Product/Breadcrumb/FAQ schema, four links, unchanged original public pay destination, $5 original amounts, responsive overflow, images, section anchors and SVG IDs. Alexa checks prohibit purchase links.

## 19-point gate
| # | Gate | Status |
|---|---|---|
| 1 | Publish/nonretired commercial selection and unchanged routes | PASS source |
| 2 | Relevant actual HTML reviewed in supplied archive | PASS |
| 3 | Valuable original CMS facts retained | PASS editorial source |
| 4 | Original useful English without public research attribution | PASS authored modules |
| 5 | Approved compact page structure | PASS: 15 responsive views |
| 6 | Product-specific semantic deduplication | PASS: authored content and repeated-paragraph browser checks |
| 7 | Current features and retired classification | PASS with conditional account limits |
| 8 | Authentic original local logos | PASS: four verified PNGs stored locally; live hero/shop output verified in run 47577505401 |
| 9 | Resolvable SVG card icons | PASS: 15 responsive views |
| 10 | Four related active tools and unchanged checkout | PASS source and initial browser |
| 11 | Original prices and no new contradictory sales text | PASS CMS/source |
| 12 | Clean punctuation and no long dashes in authored content | PASS source |
| 13 | One H1, canonical, SEO and structured data | PASS: AI Content Labs exclusion corrected; final live check passed |
| 14 | Exactly five FAQ questions matching FAQPage JSON-LD | PASS initial browser |
| 15 | One-to-one product modules and routing | PASS source/initial browser |
| 16 | Functional images, redirects, anchors, visible copy | PASS: no broken visible images or dead jump links; verified logos covered separately in #8 |
| 17 | Astro, CMS, website, links and readiness checks | PASS: five source CI checks on corrected source commit, latest script-only browser commit does not change product source |
| 18 | Fresh 15/15 public viewport verification | PASS: run 47576415880, job 145850627954, artifact 15955404799, 0 failures |
| 19 | Action-driven English and semantic scope | PASS in authored source and final public browser checks |

Do not present these pending or partial checks as PASS. Do not change checkout or activation implementation as part of further QA.

## Final independent live audit
The latest successful workflow run `47576415880` returned **15/15 PASS**, all five products at 375px, 768px and 1440px. The passing screenshot/report artifact is `15955404799`, not an earlier failed attempt. Every page returned a correct canonical and H1; the four active products had four features, eight detailed guides, exactly five FAQs matching FAQPage JSON-LD, Product and BreadcrumbList schemas, four relevant links and original $5 Order Now payment destination. There were zero recorded viewport errors, no dead anchors, no missing SVG IDs and no detected full-paragraph duplicates. Alexa had no purchase action at any viewport. Main build and source CI checks passed on corrected source; the browser audit used the separately pushed test script.

**Original pre-logo status: 18/19 PASS. The completed logo audit and final 19/19 approval are documented below.** Wrong and watermarked images were excluded; readable brand-name fallbacks preserve truthful presentation. Owner-confirmed payment and activation are accepted and were not retested through paid transactions. No changes to payment links, prices or activation code.

## Local brand-image remediation and deployment parity (2026-12-06)
- Verified four actual PNG image contents and committed them as `public/assets/images/product-logos/ai-content-labs.png`, `aiseo-ai.png`, `amztrackers.png` and `animoto.png`. All four files were read back from the repository and inspected visually; no text-based pseudo-logos or watermarks were accepted. The files use stable local asset paths.
- Added all four slugs to `src/lib/product-logo-assets.js` and connected the images in `BatchProductHero.astro`, `ToolsMarketplace.astro` and `RelatedProducts.astro`. B08-specific shop summaries also receive the correct conditional render. No protected commercial field or payment code changed.
- Deleted the temporary importer after assets were saved; no external image dependencies or source URLs remain in the production code path.
- **Source-side logo gate #8 now PASS. Live deployment parity is not yet verified.** An enhanced production-browser run `47577094953` detected still-deployed old hero fallback and old shop-card images, even though Astro/CMS/website source checks passed. It is not evidence that the new source mapping is incorrect. The current production site must serve the new build before re-running logo-level browser checks.
- This addendum supersedes earlier wording that the four original logo assets were missing. The 15/15 responsive PASS run above predates the logo deployment. The later browser audit has now verified all mapped PNGs in live heroes and shop cards. The earlier failures remain historical pre-deployment evidence.

## Final original-logo browser QA and 19-point sign-off
The enhanced final workflow run `47577505401` succeeded. Passing job `145854089466` and artifact `15956672274` contain 15 full-page screenshots plus a browser report. The run verified:
- Four active pages x mobile/tablet/desktop: **12/12 PASS** with exact local PNG hero logos, correct PNG HTTP/MIME, original prices and unchanged public checkout routes, four features, eight guides, five FAQ schema matches, four related links, SEO and responsiveness.
- Discontinued Alexa x mobile/tablet/desktop: **3/3 PASS**, no commercial purchase action.
- All four B08 shop search cards: **4/4 PASS**, correct local original logo files and meaningful two-line summaries.
- Final result **B08 PASS 0 failures**. Source Astro, CMS and website workflows also concluded successfully.
- Final documented quality checklist is **19/19 PASS**, within available source/public verification and the owner's previously tested payment/activation scope. No new paid purchase or activation test was necessary. The old failed logo run was from the previous deployment and must not be cited as the final result.

## Independent editorial re-audit and correction follow-up (2026-12-06)
The earlier 19/19 sign-off is historical. A fresh public HTML readback found that some pages displayed old hero/editorial material despite the current B08 module being present in the repository. A successful responsive audit that checks only generic keywords cannot establish deployment parity for unique copy.
- Corrected the B08-specific shared-template overview and limits instructions without changing commercial behavior.
- Rewrote remaining research-process style prose in the AI Content Labs and AISEO profiles.
- Added an explicit `data-b08-version="b08-content-v2"` marker to the B08 article.
- Upgraded the live Playwright workflow to require that exact version, exact product-specific hero tagline, distinctive overview opening, exactly five rendered FAQ details, no source-process leakage, a single hero price and CTA, local brand PNGs and original pay link.
- Earlier FAQ and duplicate hero concerns must be verified against the **new** deployment. The legacy public view does not prove those issues exist in current source, and the current source alone does not prove the new version is live.
- This section replaces any unconditional current 19/19 claim above until the stricter workflow succeeds on production. The owner already confirmed payment and activation; no payment routes or activation code were changed.

## Final independent editorial remediation and strict production sign-off
The independent re-audit detected an older deployed version after the first sign-off. Changes were made to the current repository's B08 product copy, B08-specific template instructions and production verification script, without changing payment/activation code or product commercial fields.

- Natural English: eliminated research-process wording in the dedicated AI Content Labs and AISEO profiles, shortened awkward introductory phrasing, and retained product-specific examples without long dash typography or competitor names.
- Template: simplified B08 overview, access and price explanatory text and added the stable `data-b08-version="b08-content-v2"` marker on B08 pages. The approved shared compact hero retains one primary price and one primary purchase CTA.
- FAQ and content parity: the stronger script checks the exact new hero tagline and overview per product, five visible FAQs matched to JSON-LD, four features, eight detailed guides, no research-process phrases, duplicate paragraphs, broken SVGs or dead anchors. It rejects stale deployments rather than passing a generic feature keyword.
- Related products: each B08 page has four exact curated product links. Three separate helpful article links are not counted as products; the first new selector mistakenly included them and was corrected.
- Source CI build, CMS and website jobs passed on the final test revision. Original pay URL and $5 prices passed browser readback. Alexa has no purchase CTA.

**LATEST FINAL LIVE RESULT:** GitHub Actions run `47578890378` passed at job `145858543930` with artifact `15956959026`. All five pages at 375px, 768px and 1440px passed (15/15), and all four /shop/ B08 cards passed (4/4). There were **zero failures** in the final strict test. An earlier 14/15 result was a transient old response for AI Content Labs, and an earlier 12-failure related-link run was a test-selector error, not broken product links. Neither is the final evidence.

**Final sign-off: all 19 quality gates PASS within source, current public-rendering and owner-confirmed payment/activation scope.** This audit does not claim a new paid transaction or independently test account entitlements. No purchase links, prices, checkout, activation code or slugs were modified.
