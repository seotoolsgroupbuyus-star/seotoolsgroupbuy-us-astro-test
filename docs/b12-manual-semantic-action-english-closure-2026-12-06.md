# B12 manual semantic and action-driven English review

Date: 2026-12-06. Manual checks 6 and 19 cover meaning-level repetition and natural, actionable English. Automated string checks alone cannot establish semantic uniqueness.

## Source and rendered-module inspection
Reviewed all five original CMS HTML records, three active product editorial modules, the shared Astro render-data precedence and template text, and actual matching product HTML in the uploaded nested archive. External trial, price, subscription and access promises were not adopted.

| Record | Original problem | Corrected responsibility | Manual source decision |
| --- | --- | --- | --- |
| Content and Writing | Two separate selection headings repeated how to choose a writing tool. | Selection covers task/product fit; new licensing/privacy section covers client data, rights and managed workspaces. Category is still browse-only. | PASS |
| Content Samurai | Historical rename/retirement details previously repeated; old live HTML had a sales-oriented H1 and purchase heading. | Current CMS separates history, old workflow, listing purpose and alternatives. Special QA now rejects active-sales headings. Latest production parity is separately required. | SOURCE PASS; live parity pending |
| CopyGenius | Verification of product facts and template availability appeared in multiple cards. | Distinguishes SKU specifications, product descriptions, subject lines, claim evidence, brand vocabulary, variants and saved drafts. | PASS |
| Copymatic AI | Generic draft/review messages duplicated across overview, cards and template. | Separates outline, rewrite, landing copy, short advertising, source checks and article structure. | PASS |
| Coursera | Generic small-test advice, incorrect after-purchase step, repeated credential warnings. | Separates prerequisites, assessment formats, enrollment, weekly practice, individual progress, portfolio work and credential criteria. | PASS |

## Fact ownership and acceptance
- Prices, durations and checkout destinations remain authoritative in existing CMS and checkout code; no commercial field or activation code was edited.
- Features and examples describe tool capabilities; access/quotas are addressed in limits and narrowly scoped FAQs without inventing allowances.
- Repetition of short names in navigation, headings, labels and structured data is not duplicate explanatory prose.
- The three active page templates now render unique overview, limits, buying notes and specific task examples instead of the previous repeated boilerplate.
- No research-source site names or archive metadata were added to public content or source comments.

## Gate decisions
Checklist 6: **MANUAL SOURCE PASS**. No remaining major duplicated explanatory block was found across the inspected five source records after corrections.
Checklist 19: **MANUAL SOURCE PASS**. Current source uses named features, plausible tasks, decisions and English prose without generic sales filler.
Final production approval is separate. Latest GitHub Actions and fresh mobile/tablet/desktop render must succeed on the final commit. Previous historical runs do not prove deployment of the new edits.
