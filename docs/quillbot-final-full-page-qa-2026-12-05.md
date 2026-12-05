# QuillBot full-page final QA — 5 Dec 2026

Product: `https://seotoolsgroupbuy.us/quillbot/`. Repository `seotoolsgroupbuyus-star/seotoolsgroupbuy-us-astro-test`.

## Audit scope and sources

Compared the actual production HTML obtained through web retrieval, the current GitHub route and Astro templates, original `content/products/quillbot.json`, the revised `prioritySixProfiles` / editorial / deep guide data, practical modules, latest QuillBot source comparison report, and the payment portal linked by Order Now. Source ZIP topic research was documented in `docs/quillbot-22-step-competitor-content-audit-2026-12-05.md`; do not represent this QA as a fresh re-extraction of all ZIP pages.

## Findings and disposition

| Area | Finding | Action | Status |
|---|---|---|---|
| Live page freshness | Public web retrieval still presented an earlier version: older hero text, old audiences, duplicated quick facts and 4 overlapping feature cards | Latest GitHub code has new overrides; recheck actual browser/CDN deployment after commit | **LIVE PENDING** |
| Feature guide duplication | `deepDive` aggregated unrelated earlier batch additions plus new QuillBot guides. Four modes/grammar/summaries/citations subjects repeated multiple times | For QuillBot, render only the ten curated detailed guides from `prioritySixExtendedGuides.quillbot` | **FIXED SOURCE** |
| Out-of-domain labels | Heading/copy mentioned SEO research examples and research tools for a writing assistant | Changed QuillBot-specific headings, table label, access text and explanatory copy to writing/editing language | **FIXED SOURCE** |
| Generic instruction copy | Shared paragraph advised merely to work on a clearly defined project and start small, regardless of product | Replaced QuillBot-specific tips with protecting dates, names and quoted facts | **FIXED SOURCE** |
| Repeated buying FAQ | Older rendered page displayed both 'What is the starting price?' and template-generated 'How much does it start at?' | Current source suppresses template-generated price/order FAQs for QuillBot | **FIXED SOURCE, LIVE PENDING** |
| Unique audiences/workflow | Earlier production retrieval showed Students/Writers/Freelancers/Researchers and generic workflow while GitHub now has revised groups | Source explicitly prefers the revised QuillBot editorial over older batch overrides | **FIXED SOURCE, LIVE PENDING** |
| Relevant examples | Six task-based examples: editing modes, meaning preservation, long summaries, client email, citation verification, originality | Kept all six; improved surrounding headings | **PRESENT** |
| Feature availability | Central listed/conditional/excluded table distinguishes writer tools from unverified premium modules | Retain current $5 listing; verify exact managed-account modes and quotas with service operator | **PARTIAL — SERVICE CONFIRMATION PENDING** |
| Logo | `public/assets/images/product-logos/quillbot.svg` exists; QuillBot hero explicitly uses it instead of the old promotional image | Correct local path confirmed in source, inspect live desktop/mobile appearance | **FIXED SOURCE, LIVE PENDING** |
| Related tools | Grammarly, Wordtune, ProWritingAid and WordAI are all published, in-stock products | Wordtune and ProWritingAid lack verified local SVG wordmark in the inspected product-logo directory; fallback may appear | **ASSET FOLLOW-UP** |
| SEO | Original record includes unique `QuillBot Group Buy | Paraphraser and Writing Tools` metadata. Route calls `seoSchemaForEntry` and `breadcrumbSchemaForEntry`, with canonical path `/quillbot/` | Confirm final rendered structured data, one H1 and desktop/mobile headings independently | **SOURCE CHECKED, LIVE PENDING** |
| Punctuation | No em or en dash in QuillBot legacy JSON nor the current revised QuillBot source modules | Maintain natural commas and meaningful original words | **PASS** |
| CTA | Order Now resolves to generic `https://pay.seotoolsgroupbuy.us/` signup form, not a QuillBot-preselected checkout | Preserve approved route; verify whether supported deep linking can preselect QuillBot before changing URL | **BUY FLOW FOLLOW-UP** |
| Price conflict | QuillBot legacy CMS short description advertises 1m $5, 3m $12, 6m $20, 12m $35. The linked payment portal lists 1m $5, 3m $10, 6m $18, 12m $30 | **P0: reconcile with storefront owner and active payment plan**; do not silently modify charging or create unsupported checkout claims | **OPEN** |
| Deployment proof | GitHub Actions source builds succeeded on the previous QuillBot content commit. Newest changes still require an exact-SHA check | Validate workflow results then manually inspect fresh production HTML/mobile | **PENDING AT DOCUMENT CREATION** |

## Approved content architecture

1. Compact hero with one main purchase-card price and local QuillBot wordmark
2. Overview with clear distinction among rewriting, proofreading, summarizing and citations
3. Four distinct named capabilities
4. Four accurate target audiences and sequential editing workflow
5. One feature entitlement/limitation matrix
6. Product-specific access and buying steps
7. Direct subscription vs managed-account ownership comparison
8. Single-tool vs combo section
9. Practical writing guidance
10. Ten curated detailed guides
11. Six worked examples
12. QuillBot versus Grammarly versus Wordtune task comparison
13. Four available related products
14. Specific FAQs, without duplicated generated price/order questions
15. Final purchase CTA on original approved checkout route

## Blockers before marking DONE

- Resolve CMS duration prices vs actual checkout plan: old 3/6/12-month amounts differ from portal by $2/$2/$5.
- Confirm fresh live publication contains revised audiences, ten curated guides, writing-specific headings and no extra quick-facts strip.
- Inspect mobile/table overflow, desktop logo sizing, all four related product images, CTA and FAQs in an independent browser.
- Confirm user-facing service availability and limits. Do not promise plagiarism checking, AI Detector, Humanizer or unlimited modes unless verified.
- Verify publication of Wordtune and ProWritingAid local logos or retain clear non-branded fallback (no fake initials presented as official marks).

**Never mark full live QA as DONE solely because the five GitHub Actions pass.**
