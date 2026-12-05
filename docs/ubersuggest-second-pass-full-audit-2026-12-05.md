# Ubersuggest second-pass full audit, 5 December 2026

**Scope:** https://seotoolsgroupbuy.us/ubersuggest/  
**Repository:** `seotoolsgroupbuyus-star/seotoolsgroupbuy-us-astro-test`  
**Important user constraint:** **Do not change prices or checkout.** The legacy product price and external order route have been preserved.

## Evidence independently opened this pass

- Current live public HTML at `https://seotoolsgroupbuy.us/ubersuggest/` using web retrieval, which reported a crawl today but showed old batch-five content. A second cache-busting URL could not be opened, so it is **not proof of the newest release**.
- Direct GitHub readback: product JSON, Ubersuggest source profile/editorial, practical data, template and hero, logo map, related routing and four related product records.
- Opened the actual nested HTML of `/mnt/data/seogruopsbuy(20261205-161017).zip`. Dedicated Ubersuggest product and relevant guides appeared in Faisal IT Tools, GroupBuySeoTools.org, GroupBuyTools.org, Seogroupsbuy.com, ToolCookies, Toolspit and Toolzbuy; DigitaVision had useful Ubersuggest-versus-Ahrefs/Semrush comparisons. The duplicate `seogroupsbuy.zip` capture was **not** counted twice. No dedicated named Ubersuggest product page was found in the NoxTools and GFXToolz captures. These are source-research facts, not customer-facing content.

## Audit table

| Check | Observation and action | Status |
|---|---|---|
| Public deployment | The retrieved live HTML still had older overview, audiences, 5+ repeated deep guides, two visibly repeated price blocks and generic description; it lacked the 8 new curated guides and 6 worked examples | **PENDING LIVE PARITY** |
| Canonical and product identity | GitHub route uses slug `ubersuggest`, product is published/in stock; canonical computed from exact slug | Source verified |
| Original product facts | Source product price remains unchanged; original `externalUrl` untouched; no portal/deep-link rewrite | **PRESERVED** |
| Headings | Approved one-H1 Astro hero, logical product sections and per-topic H3, conditional FAQ heading; final real HTML hierarchy still needs reconfirmation | Source verified, public pending |
| Overview and four features | Dedicated Ubersuggest overview and 4 modules (Keyword Ideas, Traffic/Top Pages, Site Audit, Content Ideas) take precedence over older batch-five copy | Source verified |
| Audience cards | Four named users, each with distinct task: new website, local service, blog, SEO freelance | Source verified |
| Workflow | Four connected steps: choose market, assess search intent, inspect actual pages/problems, make a measurable change | Source verified |
| Entitlement matrix | Separate confirmed research concepts from unverified tracking, crawl projects, exports, private projects, access terms | Source verified; real seat entitlements unknown |
| Practical examples | Six specific scenarios, including category pages, electrician keywords, audit issue, content gaps, publishing plan and backlink context | Source verified |
| Deep-dive repetition | Older batch-five deep-topic expansions could repeat keyword, audit and link explanations. Ubersuggest now exclusively uses 8 new curated guides instead of stacking these older paragraphs | Source verified |
| Generic phrase cleanup | Replaced generic shared walkthrough and practical section introductions with concrete Ubersuggest explanations about queries, traffic estimates and Search Console evidence | **FIXED** |
| Tool comparison | Ubersuggest / Semrush / Ahrefs tasks and availability differences are clearly separated from the direct-subscription vs shared-account table | Source verified |
| Related links | KWFinder, Mangools, SE Ranking and SEOptimer all checked in GitHub: published, in-stock | **4/4 PASS SOURCE** |
| Product logos | Local `ubersuggest.svg` is a simple stylized U graphic, not yet independently authenticated as an official logo. Hero deliberately uses readable brand-wordmark fallback instead | **ASSET FOLLOW-UP** |
| SVG icons | Product cards use the product icon mapping and sprite; per-section mapping currently compiles. Real mobile appearance pending | Source/build verified |
| FAQs | Five Ubersuggest-specific editorial FAQs; auto-generated repetitive pricing/order FAQs suppressed via explicit slug condition | Source verified |
| Unsupported claims | No invented 99.9% uptime, unlimited access, vendor entitlement, savings figures or plagiarism-style guarantees in new content. Older legacy HTML not presumed published in the new batch template | Source reviewed |
| Internal notes leakage | Current new Ubersuggest modules have no competitor website names or ZIP research terms in published copy | Source verified |
| Dashes and punctuation | New profile/practical/template prose had zero long em/en dashes. One legacy SEO title en dash changed to a colon. No price change | **FIXED** |
| SEO and structured data | Route calls Product/related schema helper, Breadcrumb schema and canonical; emitted JSON-LD, real visible FAQ parity and indexing check still require final production inspection | Source verified, live pending |
| Mobile and desktop | No reliable viewport screenshots generated during this pass. Needs separate layout review for hero logo, tables, card columns, nav anchors, related thumbnail and FAQ expansion | **PENDING** |
| GitHub builds | For final code commit `56683271`, all five workflows succeeded: Verify Astro test build, Verify Pages CMS edits reach Astro pages, Offline source code readiness audit, Phase 2 internal linking/crawl depth audit, Website verification | **5/5 PASS** |

## What was changed on the second pass

1. `src/components/BatchProductPage.astro`: Ubersuggest-specific intro/habit/access/guide/example text to remove generic patterns and overlap. Preserves other product pages via explicit slug conditions.
2. `content/products/ubersuggest.json`: changed **only the SEO title punctuation**, from long en dash to colon. **Price, description amounts, product slug, stock status and external checkout unchanged.**
3. No new official logo claimed. No change to the original order destination.

## Competitor parity and caution

The reference sites cover: keyword ideas, search intent, estimated volume and competition, Content Ideas, Top Pages, backlinks, Site Audit, rank tracking, Free vs Paid, direct versus managed seat and associated limitations. Current Ubersuggest source includes these subjects, but not every vendor capability is necessarily available in the managed seat. A comparable topic inventory is not proof of equivalent service access or live design quality.

## Final signoff requirements

- Inspect a **fresh Cloudflare production deploy** and compare the actual visible HTML against the revised overview, 4 audiences/workflows, 8 deep guides, 6 examples and central terms table.
- Verify one main hero price card and no redundant quick-facts strip in production. This is a layout check **not** a request to edit prices.
- Confirm actual desktop/mobile logo, spacing, table readability and no hidden scroll-reveal content.
- Verify page-specific FAQ schema matches visible questions and buying link opens the approved destination.
- Replace fallback with a genuine, verifiable local brand logo when approved. Verify account modules with the owner before promising them.
- Until these pass, mark the page **SOURCE QA PASSED / LIVE VISUAL PENDING**, not fully Done.

