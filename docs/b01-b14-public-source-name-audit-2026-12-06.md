# B01–B14 Public Source-Name Audit

**Audit date:** 2026-12-06

## Scope

- All 14 completed batches, five products per batch, **70 distinct product CMS records**
- Customer-facing product content, titles, SEO titles/descriptions, excerpts, short descriptions and image alt text
- Product-specific editorial modules, page templates, components, layouts, and other shipped site source under `src/lib`, `src/components`, `src/pages`, and `src/layouts`
- Exact archive/competitor website names and URLs, archive file extensions, internal provenance wording and source-attribution notes

## Findings and corrections

- The first automated draft scanned 174 instead of 70 products because the final ledger batch runs into the subsequent inventory section. It also treated ordinary customer-facing "research notes" as a research provenance leak. Both false-positive sources were fixed in the scanner before final sign-off.
- One **real** internal attribution comment was detected in `src/lib/home-plan-comparison.js`. It described a source ZIP in a homepage CSS comment. That comment was replaced with a neutral CSS layout comment; page functionality and appearance were not changed.
- **Final 70-product / shipped-source audit:** **zero matching source-name or archive-provenance leaks**. This is the result of successful GitHub Actions run `47600787426`. Scan output: `SOURCE_NAME_AUDIT {"batches":14,"productCount":70,"issues":0}`.
- An internal audit script necessarily includes detection patterns; these are not copied into customer product pages, templates or HTML comments. This audit does not make a claim about private editorial audit documents, which deliberately preserve maintenance evidence.

## Regression protection

`scripts/audit-b01-b14-source-name-leaks.mjs` and `.github/workflows/b01-b14-source-name-audit.yml` provide a repeatable scan. GitHub Actions uploads JSON evidence at `reports/b01-b14/source-name-leak-audit.json`. It protects the current set of B01–B14 source content and component files, not all possible future pages outside those batches.

## Commercial invariants

No product price, checkout destination, activation step, slug, plan mapping or approved design was changed as part of this source-name cleanup. Astro build, B13 quality, B14 quality, CMS integration and website verification completed successfully on the same revision.

**Evidence:** https://github.com/seotoolsgroupbuyus-star/seotoolsgroupbuy-us-astro-test/actions/runs/47600787426
