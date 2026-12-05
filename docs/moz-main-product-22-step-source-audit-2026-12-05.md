# Moz Pro: B01 main-product deep audit

Date: 2026-12-05. Site: `https://seotoolsgroupbuy.us/moz/`. Source repo: `seotoolsgroupbuyus-star/seotoolsgroupbuy-us-astro-test`. This is an internal source and QA record, never public product copy.

## Scope and genuine source coverage

1. Read original `content/products/moz.json`: published, $5, `/moz/`, original Order Now route `https://seotoolsgroupbuy.us/contact/`, no fabricated replacement checkout.
2. Read actual Moz HTML product pages inside `seogruopsbuy(20261205-161017).zip`: GroupBuySeoTools.org, GroupBuyTools.org, NoxTools, Seogroupsbuy.com, ToolCookies, Toolspit and Toolzbuy. The outer archive contains 11 captures, but not every capture has a named Moz product page; the second Seogroupsbuy ZIP is a duplicate site capture, not a new independent source.
3. Original customer content includes Moz Pro explanations, authority/keyword research, old marketing claims, plan references and FAQs. Useful concepts were preserved while older repetitive copy was not simply dumped into the redesigned page.
4. Checked official Moz documentation for stable vendor tool names: Keyword Explorer, Link Explorer, Site Crawl, On-Page Grader, Rank Checker and campaigns. **Vendor capability does not prove feature access on our managed offer.**

## Source-gap outcome

| Area | Work performed | Status |
|---|---|---|
| Compact hero | Replaced generic Moz features and purpose with Keyword Explorer, Link Explorer, authority metrics and conditional site checks | Source changed |
| Price and checkout | Preserved original $5 and checkout/contact route, removed extra duplicate hero/quick facts pricing for Moz | Source changed |
| Brand image | Uses existing local `/assets/images/hero-logos/moz.png` as Moz product hero logo instead of old WordPress thumbnail | Source changed; verify image appearance |
| Original overview | Specific explanation of research tools, DA/PA and verification against first-party search data | Source changed |
| Audiences | Four distinct consulting, local business, content and technical jobs | Source changed |
| Workflow | Four ordered research-to-action steps | Source changed |
| Entitlement limits | Single central table distinguishing listed research uses from unverified campaigns, crawl, tracking, export and account rights | Source changed |
| Deep guide | Avoids stacking older duplicate keyword/crawl/link overview modules, using one existing curated deep-dive set | Source changed |
| Examples | Seven detailed use cases: DA context, keyword list, backlink relevance, Spam Score, site crawl, page comparison, monitoring | Source changed |
| Comparison | Moz vs Ahrefs vs Semrush by actual task; individual vs managed access still separate | Source changed |
| FAQ | Product-specific five questions; auto-generated repeated price/order FAQ suppressed | Source changed |
| Related tools | Four verified published and in-stock local product pages: Ahrefs, Semrush, Majestic, KWFinder | Source changed |
| Metadata | Kept title information and cleaned unnatural long dashes from original Moz title, SEO title and image alt | Source changed |
| Other products | Shared template branches targeted by slug and should not change other products' content | Verify CI and live |

## Publishing cautions and honest blockers

- This website lists Moz at $5. Competitor offers have other prices. Do not copy competitor prices, advertised 99.9% uptime, refund guarantees, saving percentages or unverified rights.
- The Moz legacy short description advertises longer billing periods and service claims. Verify them against current actual order terms before presenting them as a guarantee. Do not silently adjust purchase amounts.
- A user can read about Moz Pro rank tracking and On-Page Grader, but those reports may not be included in this account. Central table marks unverified modules.
- This source-level work does not verify a fresh Cloudflare deployment, mobile screens, table overflow or current managed-seat access rights.
- Read back source changes; inspect CI on exact last commit and mobile/desktop public page before marking DONE.

## Files touched

`src/lib/product-priority-seo-practical.js`, `src/lib/product-batch-one.js`, `src/lib/product-batch-one-editorial.js`, `src/components/BatchProductPage.astro`, `src/components/BatchProductHero.astro`, `src/lib/product-priority-six.js`, `content/products/moz.json`.

**Ledger stage:** content source updated; independent live visual QA and active-service entitlement confirmation pending.
