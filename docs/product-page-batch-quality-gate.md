# Product page batch quality gate

Use this checklist for every new 10-product batch before considering it complete. This file is for repository maintenance only and is not part of public product-page content.

## Scope and source
1. Select 10 published, nonretired products that have not already been redesigned. Confirm their exact existing slugs and order links.
2. Read the actual relevant product pages in the supplied reference archive. Extract real feature names, examples, use cases, comparison subjects, access conditions and FAQ topics. Do not rely on filenames, excerpts or general AI assumptions.
3. Compare the source page sections with existing product JSON. Preserve accurate original site data and any valuable distinctive information.
4. Rewrite in natural original prose with practical examples. Do not reproduce external copy, invented performance claims, savings, trials, testimonials or current plan entitlements without confirmation. Do not expose research notes or external source names in public copy or code comments.

## Required page coverage
5. Use the existing approved compact hero and shared product template. Include overview, features, what's included, audiences, workflows, limits, purchasing steps, direct-versus-group-access comparison, plans, useful guide, detailed feature explanations, related products and matched FAQs.
6. Produce distinct content for each product; avoid identical audience/workflow/FAQ wording and repeated hero/overview text.
7. Check actual vendor feature availability when an older listing may be obsolete or when the product has changed. Retire unsupported purchase listings rather than selling discontinued tools.
8. **Original brand logo mandatory acquisition step:** First check the existing repository assets for the product's authentic logo. If it is missing, find the brand's real official logo from the vendor's official site or an authorized public brand kit, download the original graphic, inspect its actual content, and save it as a local asset in the repository before linking it in the product hero, shop card and related-tool card. Prefer an authentic transparent PNG when available, preserve recognizable branding and reasonable sizing, and verify the file builds and renders at mobile and desktop sizes. Never use unrelated images, watermarked graphics, fake initials, made-up logos, external hotlinks or a competitor's branding. Do not silently mark this item PASS based on a fallback wordmark: if the genuine logo cannot be located or its use verified, record the exact missing asset as **PENDING LOGO DOWNLOAD**, retain a readable text fallback temporarily, and continue acquisition rather than dropping the task.
9. Use relevant local SVG symbols for feature and audience cards; verify every referenced symbol exists.
10. Curate four relevant, published, in-stock related tools per product. Preserve checkout and activation routes.

## Copy, SEO and safety
11. Keep sale and starting prices at least $5 without overwriting genuine higher product prices. Check visible pricing text, stored records, descriptions and order labels for contradictions.
12. Remove unusual long dash characters and awkward constructs such as "third-party shared-access"; preserve hyphens required in brand names, URLs and technical terms. Prefer natural, grammatical sentences.
13. Keep product-specific metadata concise, H1 unique, H2/H3 useful and unnumbered; retain canonical slug-only URLs, working breadcrumb schema, meaningful alt text and internal links.
14. Match FAQ questions to answers. Never confuse source similarity scores with misconduct proof or AI detection with guaranteed authorship. Respect privacy and the account provider's terms.

## Final checks
15. Read back all 10 product JSON records, profiles, editorial and deep guides. Confirm one-to-one routing and 10/10 coverage.
16. Check SVG IDs, logo files, old redirect rules after retiring products, schema, pricing, related links, and any source-name leaks.
17. Commit the changes to main and confirm Astro build, redirect verification, internal linking, CMS integration, offline readiness and website verification checks all pass.
18. Independently verify mobile and desktop public page rendering and buying flows where access is available. Do not state those are complete based on GitHub checks alone.

If any check is incomplete, report it as pending rather than claiming the batch is fully approved.

## Supplemental required gate (added 2026-12-05)

19. **Action-driven English instead of generic filler (retroactive and prospective).** Audit **all rendered copy** on every previously redesigned and new product, not only JSON/legacy text. Reject unsubstantiated "best", "powerful", "fast reliable", "amazing results" sales filler and empty generic SEO advice. Replace it with fact-checked, named tool modules, actionable input -> feature -> report -> buyer decision or real support/purchase instructions. Use product-specific natural English and real matching ZIP sources; never adopt a screenshot's illustrative prices, trial or SLA without verified account data. Remove repeated meanings across all sections without cutting useful unique detail. Preserve all approved commercial fields, slugs and design. Each page needs before/after examples, an explicit `ACTION-DRIVEN ENGLISH: PASS/FAIL/PENDING`, and source/build/live proof. See `docs/action-driven-english-copy-audit-2026-12-05.md`.

This supplemental item extends the original 18-point checklist; previous sign-offs are not automatic evidence of passing item 19.
