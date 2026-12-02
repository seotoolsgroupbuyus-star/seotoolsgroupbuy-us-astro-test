# Phase 2 — SEO Step 4: Internal Architecture, Crawl Depth & PageRank Flow
Date: 2026-12-02
Website: https://seotoolsgroupbuy.us/
Basis: AI Website Build & Semantic SEO Master Playbook (uploaded PDF), page 9
State: **Source review done; measured built-HTML link graph configured; workflow results not yet verified**

## Confirmed source observations
- Header includes direct homepage links to /shop/, /pricing-plans/, /contact/, and FAQ, plus a blog archive entry in the topbar (src/layouts/SiteLayout.astro, content/site.json).
- /shop/ renders ToolsMarketplace; its static card anchors point to each published product permalink (src/components/ToolsMarketplace.astro). A product can therefore be reachable in two clicks from the homepage where the build renders these anchors; the full graph has not yet been measured.
- RelatedProducts links up to four related products and links back to /shop/ (src/pages/[...slug].astro and src/components/RelatedProducts.astro).
- BlogArchive displays published posts in paginated batches of ten, plus two extra SEO guide links. BlogPostPage displays up to four other post links (src/components/BlogArchive.astro and src/components/BlogPostPage.astro).
- New Step 3 redirects are /stencil/ → /get-stencil/ and /single-tools-list/ → /shop/. Do not deliberately add new links to these old paths.
- The archive and marketplace create real static anchors; this is stronger than links rendered only by client JS. However, having at least one link from a catalog page is **not** identical to having an additional contextual link within an informational article.

## Measurement implementation
- Script: scripts/phase2-internal-link-audit.mjs
- CI workflow: .github/workflows/phase2-internal-link-audit.yml
- Workflow builds Astro, traverses generated dist/**/index.html, reads static anchor targets, joins to sitemap.xml and performs breadth-first search from homepage.
- JSON artifact: reports/phase2-step4-internal-link-graph.json, available from the Actions workflow's uploaded artifact after a completed run.
- Output covers unique linking source pages, crawl depth, 0/1 inlink URLs, >=4 click money pages, unreachable URLs, routes missing rendered HTML, suspicious internal destinations, and generic anchors.
- Graph is based on static HTML, not Screaming Frog live crawl, Google crawling behavior, or measured internal PageRank. It also intentionally does not treat URL folder nesting as crawl depth.
- **No numerical orphan/depth claims are made before reviewing the generated artifact.**

## Priority / safe action map (candidates; not yet authorizations to edit)
| Priority | Source | Target | Suggested anchor | Placement | Status |
| --- | --- | --- | --- | --- | --- |
| P1 | / | /shop/ | Browse all SEO and AI tools | Existing tool browsing CTA | Source link already exists; do not duplicate blindly |
| P1 | /shop/ | each published product URL | Actual product name | Product catalog card | Source template already implements this |
| P1 | /category/seo-tools-blog/ | relevant published articles | Exact published article title | Article listing | Existing archive cards implement this |
| P1 | product detail pages | up to 4 related product URLs | Actual related tool name | Related products section | Existing template implements this |
| P2 | /ahrefs-review/ | /ahrefs/ | Ahrefs group buy plans and access | Related reading / contextual article paragraph | Candidate only; confirm the paragraph's context and intent before adding |
| P2 | /group-buy-seo-tools-are-they-a-smart-deal-or-a-risky-gamble/ | /pricing-plans/ | Compare SEO group buy plans | Contextual buying-decision paragraph | Candidate only; inspect content before editing |

## Safeguards
- Do not alter approved prices, product copy, checkout links, canonical slugs or redirect destinations.
- Do not create links to draft content, redirect aliases, non-indexable account pages, or unrelated vendor products.
- Keep /content-and-writing/ unchanged until the actual offered service is confirmed.
- No mass automated keyword injection into paragraphs.
- Any true P0 broken link or unreachable revenue URL should be repaired with exact source evidence, followed by Astro build and live smoke verification.

## Data needed to close Step 4
1. Review the GitHub Actions artifact and name each actual 0-inlink / 4+click URL.
2. Validate suspicious destinations, redirects and generic anchors individually in HTML.
3. Apply and verify only relevant fixes; run final build and compare before/after graph.
4. Optionally compare with Screaming Frog Crawl Depth + Inlinks export for live crawl parity.

**Current status: audit automation committed; actual results / safe fixes and build green status remain unverified.**
