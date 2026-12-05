# Product audit: fixed one-by-one batch execution protocol

**Scope:** seotoolsgroupbuy.us, 176 existing JSON records. **Purpose:** No skipping, no superficial bulk rewrites. Follow existing 18-batch list in `docs/product-audit-master-batch-ledger-2026-12-05.md` and the expanded 22-step procedure in `docs/ahrefs-semrush-complete-workflow-step-by-step-2026-12-05.md`.

## Hard rules
1. Each batch has **at most ten records**. Do **one product at a time** within the batch. Inspect its existing data before making any change. Do not update ten products using one renamed template paragraph.
2. **Prices, durations, payment routes and checkout configuration are out of scope**, at user's latest explicit direction. Record commercial contradictions as notes only, without changing amounts or selling promises. Preserve original slug and published/retired status unless separately approved.
3. Read each genuinely matching competitor product page from the user-supplied nested ZIPs, not merely filenames. Count independent websites, not duplicate captures. Keep exact source paths in private audit only; never in public copy.
4. Inspect the original CMS HTML and current Astro render data. Map old topics, competitor topics and current public sections; classify: keep, improve, add, remove repetition, unverified entitlement.
5. Implement distinct product-specific overview, four differentiated features, four audiences, four ordered workflows, one account/feature limits table, buying steps, direct/managed differences, curated detailed guides, worked examples, true task comparison, four relevant active related tools, matching FAQs. Don't shorten rich content just to remove repetition.
6. Run a semantic duplication check across **all rendered sections**. Prevent old batch overrides and generic deep guides from stacking on top of newly curated guides. Check one H1, headings, section anchors and FAQ match.
7. Audit *all* public prose sources for em/en dashes, repetitive leads, unnatural commas, stale promises, source-research notes or external competitor names. Preserve necessary punctuation in names and URLs.
8. Check brand logos for **authenticity and correctness of product name**. A Mangools wordmark is not a KWFinder-only official logo. Don't use fake initials, a screenshot or an unrelated brand as verified. Inspect homepage/cards/hero/related separately.
9. Check SVG icon names and sprite IDs, mobile tables, content visibility, CTA label, four related published in-stock pages, internal linking, canonical, SEO meta, Product/Breadcrumb/FAQ structured data and actual rendered page.
10. Push only after source readback. Record the exact commit SHA, Astro build, website, CMS, internal-link/crawl and offline checks. Recheck failed workflows; **5/5 green is source-level only**.
11. Independently compare fresh production HTML and desktop/mobile screens with the current commit. If unavailable, mark `LIVE VISUAL PENDING`, not Done. No fake screenshot claim.
12. Create an internal product report with source-gap matrix, old vs new topic coverage, linked asset paths, content-dedup findings, related product check, QA statuses, commit, blockers and next product. Update the batch ledger **before proceeding to the next product**.

## Status chain and proof

`QUEUED -> INVENTORY CHECKED -> SOURCE RESEARCHED -> CONTENT REVISED -> COPY/SEO/ASSET AUDITED -> 5/5 SOURCE CHECKS -> LIVE VISUAL VERIFIED -> DONE`.

Use `BLOCKED` if essential commercial or product availability is unknown. `CONTENT READY / LIVE PENDING` is a valid intermediate state; do not imply full Done.

## Execution queue (existing authoritative manifest)

- **B01 priority SEO:** QuillBot, Moz, Ubersuggest, KWFinder, Majestic, Serpstat, SpyFu, Similarweb, Surfer SEO, SE Ranking.
- **B02 priority content/design:** Canva, Envato Elements, Grammarly, ChatGPT, Freepik, Jasper AI, WordAI, Copy.ai, Frase, Writesonic.
- **B03 priority specialized:** Helium 10, Jungle Scout, BuzzSumo, VidIQ, Midjourney, ElevenLabs, Gamma AI, Creative Fabrica, Storyblocks, Motion Array.
- **B04–B18:** all remaining 144 records, each listed by exact slug in the existing batch ledger. Check retirements/drafts/landing-page classification before editing. Batch sizes remain <=10.

### B01 current checkpoint (5 December 2026)

| Position | Product | Current stage |
|---|---|---|
| 01 | QuillBot | Source/copy audited, live visual QA and entitlement confirmation pending |
| 02 | Moz | Source/copy audited, live visual QA and entitlement confirmation pending |
| 03 | Ubersuggest | Source/copy audited, final live visual and genuine branded logo confirmation pending |
| 04 | **KWFinder** | **ACTIVE; actual competitor HTML and original CMS/product data inspected; source revision next** |
| 05–10 | Majestic, Serpstat, SpyFu, Similarweb, Surfer SEO, SE Ranking | QUEUED, in that order |

**Sequence rule:** Work on one product until its code/source checks are completed or a documented external blocker remains; then advance with an explicit remaining-blockers record. Never treat 'batch complete' as proof that all 10 pages were independently inspected live.
