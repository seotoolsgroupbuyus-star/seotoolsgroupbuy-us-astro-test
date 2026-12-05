# Product audit: fixed one-by-one batch execution protocol

**Scope:** seotoolsgroupbuy.us, 176 existing JSON records. **Purpose:** No skipping, no superficial bulk rewrites. Follow existing 35-batch list in `docs/product-audit-master-batch-ledger-2026-12-05.md` and the expanded 22-step procedure in `docs/ahrefs-semrush-complete-workflow-step-by-step-2026-12-05.md`.

## Hard rules
1. Each batch has **at most five records**. Do **one product at a time** within the batch. Inspect its existing data before making any change. Do not update five products using one renamed template paragraph.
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

## Execution queue (exact authoritative slug manifest: see batch ledger)

- **B01:** QuillBot, Moz, Ubersuggest, KWFinder, Majestic.
- **B02:** Serpstat, SpyFu, Similarweb, Surfer SEO, SE Ranking.
- **B03:** Canva, Envato Elements, Grammarly, ChatGPT, Freepik.
- **B04:** Jasper AI, WordAI, Copy.ai, Frase, Writesonic.
- **B05:** Helium 10, Jungle Scout, BuzzSumo, VidIQ, Midjourney.
- **B06:** ElevenLabs, Gamma AI, Creative Fabrica, Storyblocks, Motion Array.
- **B07–B35:** remaining 144 records, preserving exact order and flags from the original inventory. B35 has four records.

### B01 current checkpoint

| Position | Product | Current stage |
|---|---|---|
| 01 | QuillBot | Source/copy audited, live viewport and entitlement confirmation pending |
| 02 | Moz | Source/copy audited, live viewport and entitlement confirmation pending |
| 03 | Ubersuggest | Source/copy audited, current live parity and authentic logo pending |
| 04 | KWFinder | Source rewrite and CI; independent live parity and KWFinder-specific logo pending |
| 05 | Majestic | **NEXT**, one-by-one source research and implementation |

**Sequence rule:** advance only after each product is independently source-audited and blockers recorded. A batch is not fully Done until all five pages have passed applicable release and visual checks.

## Mandatory copy-quality checkpoint for all batches (2026-12-05)

For **B01-B35 and Ahrefs/Semrush**, add an individually reported `ACTION-DRIVEN ENGLISH COPY` gate for each product, including previously source-audited records. This extends the existing 22-step SOP and does not replace the one-by-one five-record rule.

1. Search all **rendered** page sections and their winning Astro data-source modules for generic promotional claims, passive fluff, repetitive lead-ins, and content that would fit any unrelated tool. Check legacy CMS HTML separately and note whether it actually renders.
2. Verify named features, reports, tasks and restrictions against exact relevant product pages within the uploaded ZIP. Do not transfer unsupported official prices, credit limits, trial offers, replacement periods, service-level promises or competitor entitlements.
3. Rewrite flagged English copy to answer what exact feature to use, what data to provide, what action to take, what to inspect and what decision follows, in natural product-specific phrasing.
4. Run whole-page semantic dedup; maintain one authoritative section per fact, and preserve useful depth by replacing repeats with practical distinctive information. Check cards have meaningful two-line descriptions, not filler.
5. Preserve approved hero/design, SEO, factual content, prices, durations, checkout, slug and redirects. Record `before -> after`, sources, code readback, CI, and live verification independently in each product report.
6. Require `ACTION-DRIVEN ENGLISH COPY: PASS / FAIL / PENDING` for each product. Previous source-audited or batch-complete claims do **not** automatically satisfy this new check.

Full rule: `docs/action-driven-english-copy-audit-2026-12-05.md`. Start from the existing batch order; do not create a second unordered product queue.
