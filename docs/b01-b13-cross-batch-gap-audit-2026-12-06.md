# B01-B13 cross-batch consistency audit
Date: 2026-12-06

## Scope
Compared the currently committed master ledger, all 65 distinct product JSON records in B01-B13, actual content and metadata fields, original prices and order links, current editorial modules for B02-B13, repeated text, and available historical live QA records. B01 special source modules were checked through their named product routes, but are not represented in the B02-B13 module-count aggregate. This is not proof that every account entitlement or commercial checkout was tested.

## Confirmed consistent
- **65/65 distinct batch assignments** across B01-B13 (13 batches of five records), with no duplicate slug assignment and no missing CMS product records.
- **No duplicate exact SEO title or SEO description values** in the 65 scanned records.
- **No stored monthly sale-price floor breaches**, no missing active order destinations, no P0 data-structure issues found by the scanner. Retired and informational records were treated separately.
- **B02-B13 active editorial modules have distinct long explanatory wording across products** in the source comparison, with no repeated normalized explanatory text of 65+ characters found. This is an exact-text test, not a proof that two different sentences never restate the same idea.
- **B03-B13 active products each supply eight guide cards in their dedicated modules**. B08's Alexa and B12's category/retired pages intentionally lack a paid-product editorial module.
- **B02 five products now also have eight guides each** after two individual task-specific guides were added to Serpstat, SpyFu, Similarweb, Surfer SEO and SE Ranking.

## Corrections already pushed
1. Serpstat: its original legacy HTML claimed $5 in a group-buy heading while its stored selling price is $10. Replaced the wrong headline with a non-price SEO/PPC heading and replaced the nonlocal legacy graphic with the existing locally stored Serpstat brand SVG. Stored price, durations, slug and checkout remain untouched.
2. Frase: old legacy heading advertised $1 while actual stored selling price is $5. Removed the misleading price-specific heading, preserving all commercial data.
3. B02: added ten specific guides (two each) so the five B02 pages have guide coverage on par with later batches. A JS escaping error in the initial edit was corrected and the Astro build subsequently passed.
4. Added a repeatable cross-batch source scanner, an editorial coverage scanner, and a separate B01/B02 mobile-tablet-desktop browser QA workflow.
5. Corrected B01/B02 FAQPage structured data mapping after the first 30-view live audit exposed the omission.

## Cross-batch live finding: FAQ schema missing in B01/B02

The first independent 30-view production run (`47592543926`) reached all ten B01/B02 public pages across 375px, 768px and 1440px. Its **only product-view failure was FAQPage structured data absent in all 30 views**. H1, canonical, description, image loading, SVG symbols, order links and horizontal scrolling checks reported no other issue; all 10 shop searches were found.

Cause confirmed in `src/pages/[...slug].astro`: FAQ schema data was selected only from B03-B13 current editorial modules. Earlier B01 and B02 datasets were omitted from that selection despite visible FAQs in their page templates.

**Fix pushed:** Include B02 FAQ records and the existing editorial FAQs for QuillBot, Moz, Ubersuggest, KWFinder and Majestic in the same JSON-LD generator as later batches. No visible FAQ text, price, checkout or activation was changed. Post-fix Astro build and a successful fresh rerun **47592775502** now confirm 30/30 product views and 10/10 search cards PASS; all early-batch pages have FAQPage structured data, unique H1, correct canonical/meta, available order links, loaded imagery, no horizontal overflow and no missing SVG symbols. This run uploaded 30 full-page responsive screenshots and a JSON evidence report. Cropped hero screenshots for all ten product pages were also visually inspected; no obvious layout failures were seen. This resolves the *automated public QA* part of B01/B02 evidence. Paid account permissions, owner-approved duration text and comprehensive screenshot aesthetics remain independent acceptance areas.

## Remaining precise gaps from the static scan

| Issue | Count | Affected records | Interpretation |
| --- | ---: | --- | --- |
| Exact duplicate paragraphs in original CMS HTML | 14 | Surfer SEO 1, Canva 1, WordAI 4, Jungle Scout 3, vidIQ 2, BuzzStream 3 | Legacy content cleanup needed. Modern Astro product modules render independently, so this scan alone does not establish on-screen duplication. |
| Repeat headings in original CMS HTML | 5 heading texts | Canva 1, vidIQ 4 | Check if historical HTML is ever exposed; the new module route does not automatically show it. |
| Long dashes in original CMS/metadata | 17 product records | SpyFu, Similarweb, Canva, Grammarly, ChatGPT, Freepik, Jasper AI, WordAI, Copy.ai, Writesonic, Helium 10, BuzzSumo, Gamma AI, Adobe Creative Cloud, Alexa, Content & Writing, Content Samurai | Usually legacy-only text. Check actual rendered copy and remove typographic artifacts before treating as a public defect. |
| Potentially outdated free-trial / unlimited promises | 7 product records | Surfer SEO, Grammarly, ChatGPT, WordAI, Creative Fabrica, Storyblocks, Article Builder | Current reseller eligibility must not be inferred from a vendor's historical trial, plan or unlimited-access wording. Review original HTML, remove unsupported promises, preserve stored commerce. |
| Full early-batch live QA evidence | Closed | B01 and B02 | Latest run 47592775502 passes 30/30 responsive views and 10/10 shop cards; paid-account and independent full aesthetics sign-off remain separate. |

**P1/P2 are source-scanner work items, not 43 separate verified live issues.** The latest scanner (run `47593241741`) finds **0 P0**, **14 P1** (exact duplicate legacy paragraphs) and **29 P2** (legacy punctuation, repeated headings and claim-review flags), after early-batch live QA sign-off removed two stale pending items. The highest-priority unresolved source examples are WordAI legacy trial/guarantee copy and QuillBot's old duration-price claims, which may not match the portal. Do not alter owner-approved pricing or checkout in response to this audit. A reported difference must be reconciled against approved authoritative product terms.

## Batch-level consistency

| Batch | Products | Existing status / follow-up |
| --- | ---: | --- |
| B01 | 5 | New live responsive and FAQ schema QA PASS; QuillBot duration text needs reconciliation against approved portal terms |
| B02 | 5 | Eight guides per product, live 15/15 product views and 5/5 shop checks PASS; Surfer SEO historical trial paragraph still needs review |
| B03 | 5 | Prior production QA passed; legacy Canva duplicate headings/text and several typographic lines remain in CMS |
| B04 | 5 | Production QA passed; legacy WordAI duplicate/trial/guarantee text needs noncommercial editorial cleanup |
| B05 | 5 | Prior production QA passed; Jungle Scout and vidIQ legacy repeated paragraphs and vidIQ duplicate headings remain in CMS |
| B06 | 5 | Prior production QA passed; old Creative Fabrica/Storyblocks claim references require fact checks if ever surfaced |
| B07 | 5 | Prior QA passed; Adobe Creative Cloud legacy typographic cleanup noted |
| B08 | 5 | Prior QA passed; Alexa is discontinued/informational and should not be counted as an active paid page |
| B09 | 5 | Prior QA passed; Article Builder legacy trial-style language flagged for review |
| B10 | 5 | Prior QA passed; BuzzStream old HTML has three repeated paragraphs |
| B11 | 5 | Prior QA passed; no shared-text gap detected in dedicated B11 profiles |
| B12 | 5 | Prior QA passed; one category and one discontinued record should remain informational |
| B13 | 5 | Current page QA passed; logos deferred at owner's request, DeepFlush current provider/features unverified despite verified historical SEO audit label |

## Audit boundaries
- Metadata uniqueness is checked among the 65 scanned records only. This does not establish no duplicates with other batches, site pages or external websites.
- Exact repeated paragraphs are from stored CMS HTML. The approved compact Astro template uses newer per-product editorial data on the current route; no unsupported claim that these legacy duplicates are visible on the public page.
- Payment and activation were owner-tested previously and are explicitly excluded from changes. No independent purchase was performed.
- Missing authentic logos are deferred by the owner. Text-name fallback is not proof that real logos were downloaded.
- Historical descriptions are research evidence, not permission to invent access, premium quotas, refunds or official vendor identities.

## Evidence
- GitHub workflow: Cross-batch B01-B13 consistency audit (source JSON + editorial summary).
- Scripts: `scripts/audit-cross-batches-b01-b13.mjs` and `scripts/audit-cross-batch-editorial.mjs`.
- B01/B02 new public QA: `scripts/audit-cross-batch-live-b01-b02.mjs`, with screenshots and JSON evidence in GitHub Actions artifacts. Status must be separately updated from the completed run; a queued or running job is not a pass.
