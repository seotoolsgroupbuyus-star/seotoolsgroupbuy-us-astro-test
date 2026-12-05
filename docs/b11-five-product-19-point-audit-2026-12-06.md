# B11 five-product 19-point quality audit

Date: 2026-12-06

## Scope and commercial invariants

B11 contains five published, in-stock product records: `capcut`, `cbengine`, `chaupal-tv`, `claudeai`, `closerscopy`. The existing $5 prices were preserved for CapCut, CBEngine, Chaupal TV and ClosersCopy. Claude's original $10 price, $200 regular-price field and existing Order Now destination were preserved as stored. Other records retain $10 regular and $5 sale fields. No checkout, billing, activation, entitlement or subscription code has been edited. Payment and activation were previously tested by the owner and were not retried with a paid order.

The nested supplied website archive was inspected directly for B11. It contains relevant product captures for all five records, alongside the original CMS and current vendor documentation. The archived pages confirm CapCut editing workflows, CBEngine's ClickBank rank/gravity history and recurring product research, Chaupal regional films and device viewing, Claude writing and document analysis, and ClosersCopy sales frameworks and specialized writing modes. Archive claims about unrestricted licenses, guaranteed performance, private shared sessions or instant activation were not adopted without proof. No attribution or research-process notes were added to customer-facing code.

## Page-specific quality and practical content

| Product | Specific customer problem | Content emphasis |
|---|---|---|
| CapCut Pro | Prepare a short vertical edit without mismatched device features | Timeline, keyframes, captions, media licenses, version-specific exports |
| CBEngine | Compare ClickBank offers without interpreting gravity as promised earnings | Historical rank, gravity, vendor-page review and compliant affiliate research |
| Chaupal TV | Confirm actual regional films and permitted viewing devices | Punjabi, Haryanvi and Bhojpuri catalog, offline allowance, playback rights |
| Claude AI | Understand model, coding, document and privacy restrictions | Writing, code review, files, authorized credentials and plan allowances |
| ClosersCopy | Improve a real sales offer rather than generating vague marketing filler | Frameworks, email and ad drafts, substantiated claims, custom workflows |

Each active product has one unique overview, four features, four audiences, four practical workflow steps, two clear limits, four use/account checks, eight distinct detailed guides and five user-focused FAQs. SEO metadata and shop-card copy are product-specific. The generated B11 modules contain no long em/en dash characters, unverifiable uptime/profit/savings promises or competitor brand references. Semantic overlaps were reviewed within each product: individual steps address different actions; important privacy/licensing restrictions remain in their appropriate limits section.

## Product authenticity and image audit

Five fake generic text plates or reseller-watermarked images were removed from the original CMS product image references. Company marks were then obtained and inspected visually as local PNGs: CapCut's black angular emblem, Chaupal TV's red/yellow CH icon, ClosersCopy's yellow pen-nib mark, Claude's starburst mark, and CBEngine's original white wordmark on a dark contrasting background. The artwork paths are under `public/assets/images/product-logos/` and are used in hero and shop/related cards. The code does not depend on remote hotlinked images.

## Technical checks

A dedicated source audit `scripts/audit-b11-editorial.mjs` verifies exact published records, four $5 prices and original $10 Claude, Order Now source fields, five FAQ pairs, eight guides, four feature and audience records, unique headings, practical English and metadata. A separate Playwright browser audit `scripts/audit-b11-live.mjs` verifies five products across 375px/768px/1440px, shop cards, each exact guide heading and FAQ text against current source, FAQPage JSON-LD, canonical, one H1, related links, anchor/SVG integrity and approved local-logo PNG bytes. Screenshots are retained as a GitHub Actions artifact after the run.

## Quality checklist

| Gate | Requirement | Status |
|---|---|---|
| 1 | Published status, original prices, routes | PASS source |
| 2 | Original source research and unsupported-fact protection | PASS: relevant archived product captures reviewed individually |
| 3 | Useful original facts preserved | PASS editorial source |
| 4 | Natural, specific English | PASS editorial source |
| 5 | Approved compact hero and layout | PASS 15 responsive views, compact hero |
| 6 | Per-page semantic deduplication | PASS source editorial review and final rendered duplicate checks |
| 7 | Product and access limitations explained accurately | PASS source |
| 8 | Five genuine brand assets stored locally | PASS: all five inspected original local PNGs, live byte matched |
| 9 | Working SVG icons | PASS live SVG/anchor verification |
| 10 | Four relevant published linked products | PASS source and final live |
| 11 | Original checkout and pricing protected | PASS source and final live |
| 12 | No AI-style punctuation and unnecessary dashes | PASS source |
| 13 | Unique SEO and valid schema/canonicals | PASS strict live |
| 14 | Five FAQs matched to schema per product | PASS authored source and live FAQ JSON-LD |
| 15 | Correct content routes | PASS source and final live |
| 16 | Images, redirects, anchors and public copy | PASS live SVG/anchor verification |
| 17 | Build, CMS, internal linking, readiness and website checks | PASS 5/5 source CI checks on final profile commit |
| 18 | Fifteen viewport screenshots and five shop cards | PASS 15/15 responsive views, 5/5 shop cards in run 47584228565 |
| 19 | Action-driven English, product detail and original authoring | PASS source |

**Final status: B11 19/19 quality gates PASS within source, published website and owner-confirmed payment/activation scope.** Authentic logo provenance does not establish authorized access to a provider's service. In particular, Anthropic restricts sharing personal login credentials; the page describes safe authorized use without promising account sharing rights.

## Archive-based feature crosscheck
The current B11 content was checked against independently preserved product pages from the supplied nested archive. CapCut additionally describes background-removal and motion-tracking workflows, now covered as device-dependent features. CBEngine mentions recurring products and newly listed offers, now included as conditional research features. Chaupal also highlights series and regional music, with catalog caveats. Claude's lengthy document-review work is retained with a strong prohibition on exposing private material to unauthorized logins. ClosersCopy describes sales, blog and storytelling writing modes; those are explained as conditional on the enabled plan. Third-party pricing, savings, unlimited usage, refund, one-click access, licensing and uptime claims were not transferred. No source-site names were inserted into customer-visible code.

## Final B11 independent live quality evidence
GitHub Actions `47584228565`, job `145875408385` and artifact `15958983696` are the final passing evidence. The results are **B11 SOURCE PASS 0** and **B11 PASS 0**, with **15/15 mobile/tablet/desktop views**, **5/5 shop cards** and zero failures. The page test compares exact B11 hero/overview copy, eight guide headings and five questions for each product to the live website, validates FAQPage schema matching, one H1, canonicals, related links and section icons, checks no broken images or duplicate paragraphs, and requires all five deployed PNG assets to match approved local bytes. It also verifies the original $10 Claude and $5 prices for the four other products and the existing public Order Now payment destination.

All five standard CI checks (Astro build, CMS, website, internal links, offline readiness) passed on the final content-profile revision `52cf10f54d425596602086c7b8451b7375a45a6a`. The earlier failed browser attempts were caused by stale local SVG-logo overrides and a prior deployed CBEngine image, not the final approved build. Product records and store prices remain unchanged. The user has already confirmed payment and activation functionality. This audit did not submit a paid order, manage customer accounts, or modify billing and activation code.
