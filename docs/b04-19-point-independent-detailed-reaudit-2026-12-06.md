# B04 independent 19-point quality-gate re-audit

**Scope:** `jasper-ai`, `wordai`, `copyai`, `frase`, `writesonic`. Date 2026-12-06 (Pakistan). This is an **audit**, not a declaration that every item passed. It supersedes blanket interpretations of earlier "15/15 PASS" text. The 15 checks refer to **15 browser viewports**, not all 19 editorial checklist points.

## Evidence directly inspected

1. The precise controlling rules in `docs/product-page-batch-quality-gate.md` (items 1-19), plus `docs/product-page-master-audit-sop-2026-12-05.md` and the five-record sequential execution protocol.
2. The user's real nested archive `seogruopsbuy(20261205-184628).zip`: opened matching **actual HTML** inside nested independent website ZIPs, inspecting headings and relevant product sections for all five products, not filenames alone. Verified WordAI HTML/bulk and Rewrite/variations topics, Copy.ai marketing workflows, Frase SERP/content briefs, Writesonic AI search/GEO, Jasper campaigns and Brand Voice. `closercopy-ai` is NOT Copy.ai.
3. All five source JSON records plus winning current B04 module `src/lib/product-b04-priority.js` and shared renderer `src/components/BatchProductPage.astro`. Checked legacy HTML versus chosen rendered data, metadata, original prices, `purchaseLink()`, `src/pages/[...slug].astro`, logo mappings and shop search.
4. Independently **opened and visually reviewed screenshots**, including five desktop full-page screenshots and Jasper/Frase mobile top sections from `b04-live-browser-audit` artifact ID `15948619928`. Read its embedded `report.json` (15 viewports, five page records) and exact user-visible browser-test counts. Run `47560889914` completed successfully.
5. Compared modern vendor descriptions with official first-party documentation (as vendor capability context only, not proof of this reseller account): Jasper marketing agents/brand context, WordAi rewriting/HTML/bulk, Copy.ai Brand Voice and GTM workflows, Frase SEO+GEO and AI content platform, Writesonic AI search visibility.

## What the successful automation *actually* proved

- Five public pages each returned HTTP 200 at **375px, 768px and 1440px**, with no detected horizontal overflow or uncaught JS exception in these checks.
- Each of 15 views had one H1, canonical ending in the correct slug, metadata description, **4 features**, **8 detail guide cards**, **5 FAQ accordions**, **4 related cards**, loaded DOM image elements, a local product hero logo, valid `Product` / `BreadcrumbList` / `FAQPage` JSON-LD, no identical H2s, no missing SVG symbol IDs or jump anchors, no **exact** repeated paragraphs of 85+ characters, and no verbatim duplicated FAQ labels.
- Shop uses a **20-item initial batch**. Search-driven validation found all five product cards and the correct five local logo URLs. This is why the first naive initial-20-item shop test incorrectly failed for Jasper and Copy.ai.
- GitHub source commit `88c0674c56c84b344b03f727802252029e6b2158` passed five checks: Astro build, website verification, CMS integration, link crawling and offline readiness. This does **not** prove that entitlements or a completed purchase work.

## All 19 checklist points: explicit assessment

| # | Required quality gate | Assessment | Evidence / precise remaining task |
|---|---|---|---|
| 1 | Published nonretired products, exact slug and order routes | **PASS** (source) | All five JSON records are publish/instock; slugs unchanged. The batch is five by new sequential SOP rather than older quality-gate wording "10". |
| 2 | Actual matching archived source pages read | **PASS** | Real HTML independently read in nested ZIP for all five, including several unrelated sites per product. |
| 3 | Preserve useful original CMS topics; section-by-section mapping | **PARTIAL** | Existing JSON + current modules compared, but a documented complete old-vs-new **paragraph/fact matrix** was not established. Legacy CMS has richer sections for Jasper/WordAI and erroneous claims for Frase. Verify all distinct useful topics before claiming full parity. |
| 4 | Natural, fact-checked, unborrowed original prose; no source references | **PARTIAL** | B04 module contains no competitor brand names or em/en dashes and avoids inherited prices/guarantees; however multiple shared template paragraphs remain generic. Also remove the maintenance phrase "source-informed" from added JS comment to satisfy strict no-process-note rule. |
| 5 | Approved compact hero and full required page-section coverage | **PASS** (layout) | Reviewed 5 screenshots; all required sections and 8 guides render. |
| 6 | Distinct content / no repeated hero-overview or templated prose | **FAIL / correction required** | Shared renderer gives the same fallback "Use the tool to support a clearly defined project and review its output before relying on it" and "Start with a small test, verify the results and expand your workflow once you understand the limitations" to these B04 products. A verbatim duplicate across **different pages** does not fail same-page duplicate tests. Product section descriptions remain templated. |
| 7 | Modern/current vendor feature review; retired tool handling | **PARTIAL** | All five vendors currently operate, but some official product positioning evolved: Frase now stresses SEO+GEO and AI-search visibility, Jasper emphasizes marketing agents, Copy.ai GTM workflows, Writesonic AI visibility; align capability descriptions only after verifying corresponding reseller entitlements. |
| 8 | Genuine local logo source and visual inspection | **PASS for visible B04 branding**, with limitations | Jasper official vendor PNG saved and visually inspected; local WordAI/Copy.ai/Frase/Writesonic SVG files present and load. Screenshots show their product heroes. Vendor provenance for pre-existing four SVG files is not independently documented. |
| 9 | Relevant SVG feature/audience icons, IDs exist | **PASS** (automated) | No missing referenced SVG ID in 15 browser views. This is not a judgement of artistic suitability for every card. |
| 10 | Four relevant live, published/in-stock related tools, preserve checkout | **PASS for public links**, paid flow **PENDING** | Four linked published JSON records per page and visible related cards; purchaseLink shared router unchanged. Beyond-login purchase and activation not tested. |
| 11 | Preserve $5 minimum/higher genuine price; check contradictions | **PASS for visible source fields**, paid truth **PENDING** | All five sale prices $5; original regular prices retained ($10 except Frase $50), slugs/order code unchanged. Jasper visible title uses "$5/Month". Old Frase CMS `$1` and WordAI "Unlimited" copy still exist in dormant HTML but not in current chosen batch render. Billing truth requires checking sale/renewal in actual payment portal. |
| 12 | No unusual dash, unnatural wording | **PASS for dedicated B04 module; PARTIAL site render** | B04 module has zero en/em dashes. Global shared copy is generic and should be rewritten product-by-product. |
| 13 | SEO title/description, one H1, H2/H3 hierarchy, canonical, schema, images, internal links | **PASS automated**, **PARTIAL editorial** | Canonical/H1/H2/schema/icons/images pass. Copy.ai `H1` is legacy long sales-style line ("Unlock Creative Copywriting Solutions at Lower Prices") while updated shorter SEO title differs; review approved title/H1 parity, without silently changing it. |
| 14 | Product-matched FAQ, privacy/TOS, no guarantees | **PASS structural; PARTIAL meaning verification** | Five specific FAQ questions per product render, with exact question-label dedup; account/plan entitlements rightly labelled unverified. No paid-session entitlement or actual license verification. |
| 15 | Read back every JSON/profile/deep guide and one-to-one routing | **PASS** | Each slug maps to winning B04 profile, editorial, included, overview and 8 guides; 5/5 current production source guide marker checks. |
| 16 | Source/asset/schema/redirect/related and source-name leak audit | **PARTIAL** | Product page assets, IDs, FAQ schema and related URLs pass; entire site redirect, all metadata/social preview, manual vendor logo and historic source leak checks were not individually verified. Existing dormant legacy HTML still contains claims, so do not call the whole repository sanitized. |
| 17 | Commit + five GitHub CI checks | **PASS for verified code SHA** | Five CI checks passed on complete source/marketplace changes. Later documentation and test-only commits should not be misrepresented as the same source SHA. |
| 18 | Live desktop/mobile and buying flows | **PARTIAL** | Browser 15/15 passed with screenshots; order button route exists but complete pay/login/activation flow and personal workspace privacy are not tested. |
| 19 | Action-driven English instead of filler; whole-page semantic dedup | **FAIL / not yet signed off** | The 15 view tests only detect **exact repeated paragraphs**, not repeated meanings, generic selling claims, repetitive generic shared lead-ins, or per-section fact responsibility. Price and Order Now appear multiple times in the mobile hero/summary (visually confirmed). Manual section-level semantic review and before/after examples still needed. This check was originally deferred by the owner and is now assessed because user explicitly requested **all checklist items**. |

**Summary**: not 19/19 PASS. At least **2 clear failures (6 and 19)** and multiple PARTIAL gates. Five-product source content and browser-level technical QA are strong, but cannot be conflated with editorial sign-off.

## Per-product findings

| Product | Verified strengths | Product-specific gaps / action |
|---|---|---|
| **Jasper AI** | Official locally stored PNG wordmark, branded campaign/voice features, 8 guides, 4 related published products, 3/3 viewport PASS | Hero screenshot repeats $5/month and Order Now in both copy column and adjacent product summary card; mobile stack makes repeats more visible. Shared "How to use" intro generic. Current official Jasper emphasizes **marketing agents / brand-governed campaigns** beyond old writing-template framing. Confirm which (if any) Jasper Brand Voice/agent functions are in supplied managed seat before adding claims. |
| **WordAI** | Accurate meaning-preserving rewrite, multiple variations and conditional bulk/HTML/API, 8 distinct task guides, 3/3 viewport PASS | Preserve fact-versus-rewrite checks, avoid repetitions of "verify meaning" across workflow/limits/guides; audit exact on-page overlap manually. Existing dormant HTML has unlimited-access and $1-style lines, not part of approved rendered copy. |
| **Copy.ai** | Product/email/ad copy jobs and account-conditional Workflows, eight guides, five FAQs, 3/3 viewport PASS | Long legacy commercial H1 differs from shorter SEO title. Current official product includes Brand Voice/GTM automation not developed in much distinct depth. Keep advanced team workflows conditional until reseller permissions verified. |
| **Frase** | SERP research, brief, questions, optimization, current 8 guides, live 3/3 PASS | Official Frase 2026 now includes separate GEO scoring, AI visibility and content publishing workflow; current page emphasizes traditional SEO. Cover current scope with clear *plan-dependent* clauses rather than imply all modules are included. Visible mobile hero duplicates price and CTA. Legacy CMS $1 claim is dormant; avoid reintroducing it. |
| **Writesonic** | Article + marketing + separately caveated AI visibility, 8 guides and five FAQs, 3/3 viewport PASS | Official Writesonic now primarily markets GEO/AI-search visibility. Adjust introductory emphasis if relevant, but do not promise monitoring, AI credits or model access in unknown reseller session. Generic how-to lead and repeated access disclaimers need semantic pass. |

## Cross-page visual issue (manual screenshots, not automated failure)

The five full-page captures show consistent and legible green/white approved shared design, but mobile hero repeats (i) a first-column price and Order Now, (ii) a second summary-card starting price and Order Now, and later (iii) further price and CTA context. This is a usability/content repetition issue rather than a broken responsive layout. Do **not** remove required conversion options blindly; test a compact single primary mobile purchase action while preserving desktop buyer clarity. The browser's no-horizontal-overflow verdict is still valid.

## Priority close-out, in order

1. **P0 editorial (checklist 6/19):** audit all five *actual rendered* sections sentence by sentence; replace shared fallback intro and "useful habit" with tool-specific actions; consolidate generic repeated account explanations while keeping eight guides and five FAQs.
2. **P1 hero/mobile:** review repeated price/Order Now within the hero and purchase card. Preserve the site's correct price and purchase route; simplify only after responsive UX check.
3. **P1 official product currency:** update Frase SEO/GEO context, Jasper agents and Copy.ai GTM positioning if distinct valuable topics are absent. Keep vendor capabilities separate from independently managed seat entitlement. Do not silently promise premium access.
4. **P1 SEO copy:** decide whether Copy.ai H1/SEO title inconsistency is approved; read through remaining H2/H3 for actual use rather than count alone.
5. **P1 source matrix:** record exact historic JSON section topics vs matching ZIP HTML topic vs rendered section. Preserve unique content, discard unsupported prices/guarantees, and keep this report outside public pages.
6. **External manual:** verify live cart/payment destination beyond public button, activation steps, enabled tools/credits, licence/privacy and final human screenshot polish. Do not invent credentials or assume account access.

## Evidence links

- Source implementation: `src/lib/product-b04-priority.js`, `src/components/BatchProductPage.astro`, `src/pages/[...slug].astro`.
- User's zipped capture archive: `seogruopsbuy(20261205-184628).zip` (11 nested sites). See earlier B04 source report `docs/b04-five-product-zip-content-and-qa-2026-12-06.md`.
- Browser evidence: https://github.com/seotoolsgroupbuyus-star/seotoolsgroupbuy-us-astro-test/actions/runs/47560889914 (screenshots + report, artifact 15948619928).
- Vendor feature context: https://www.jasper.ai/platform , https://wordai.com/ , https://www.copy.ai/platform/brand-voice , https://www.frase.io/features , https://writesonic.com/ .

**Final audit state: B04 = BUILD + AUTOMATED LIVE VERIFIED; MASTER 19-POINT CONTENT/COMMERCIAL SIGN-OFF = NOT FULLY PASSED.** No commercial source values or public product text were modified by this review; next action is to close confirmed editorial gaps in existing batch without reopening already completed batches.
