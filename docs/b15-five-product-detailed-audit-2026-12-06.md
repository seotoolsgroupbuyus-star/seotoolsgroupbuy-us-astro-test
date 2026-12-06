# B15 Detailed Re-Audit (2026-12-06)

Products: `fotojet`, `freshdrop`, `get-stencil`, `gpl`, `graphic-stock`.

## Source and plan review
Inspected all five actual matching archived product pages in the owner-provided research ZIP, rather than relying on page names or generic tool knowledge. The historical pages identify FotoJet's designer/editor/collage maker, FreshDrop's domain-auction functions, Stencil's former social-image editor, GraphicStock's original image business, and GPL theme/plugin collections. They are older third-party descriptions and cannot prove current service or user-specific access. Checked current primary provider information where available: FotoJet's FAQ about Plus project saving and custom sizes; Namecheap acquisition and 2026 Get Stencil shutdown; Storyblocks' documented GraphicStock merger; WordPress's GPL licensing and separate support/update services. None of those external source names are published in product text or CSS comments.

The existing `content/pages/pricing-plans.json` contains FotoJet and GPL Themes/Plugins labels, but does **not** list discontinued Get Stencil or FreshDrop. No plan, checkout, membership composition or bundle link was edited. Vendor or seller permissions cannot be inferred from plan-list labels alone.

## Product-specific audit

| Product | Source-grounded scope | Editorial improvement | Commercial state |
|---|---|---|---|
| **FotoJet** | Graphic Designer, Photo Editor, Collage Maker, templates, crops and export. FotoJet Plus adds relevant custom-size and save-project controls. | Three-photo travel collage, small-shop banner, mobile typography checks; 4 features, 4 audiences, 4 workflow steps, 8 guides, 5 FAQs. Removed discontinued Get Stencil as a related active tool; linked published, in-stock Picsart instead. | ACTIVE, original $5 sale/$10 regular, Order Now contact route unchanged |
| **FreshDrop** | Historic domain-aftermarket search, auction names and older domain signals. No independently confirmed working dashboard. | Domain availability/history/backlink investigation example, eight practical guides and accurate historical FAQs. | RETIRED, previously out of stock with no stored price or checkout; remains so |
| **Get Stencil** | Historic social-image editor. Namecheap acquired it in November 2021; user shutdown notices and later records support termination in July 2026; the former domain redirects to a different Namecheap product. | Rewrote CMS title/SEO/FAQ and profile to explain closure; differentiated past editing workflow from currently operating alternatives; removed an unrelated SEOPTIMER image; displayed readable product name rather than fake image initials. | **NEW FACTUAL FIX: out of stock**. The original $5 price and contact URL were retained in underlying CMS record for historical integrity, but the public page routes to an informational no-purchase template, with no Order Now CTA |
| **GPL WordPress** | GPL themes and plugins as a package, not a named SaaS application. GPL code rights differ from developer support, updates, keys and asset licences. | Appointment-booking plugin example with staging, compatibility, security, provenance and rollback tasks; eight guides and five FAQs. | ACTIVE, existing $5/$10 and contact route unchanged. Exact included plugin/version inventory remains unverified |
| **GraphicStock** | Former stock-image brand unified into Storyblocks. Current Storyblocks licence and actual account library determine image use. | Restaurant hero-image brief, asset ID, file and client rights checks; eight guides and five FAQs. | ACTIVE, original $5/$10 and contact route unchanged. Current reseller license and collection remain unverified |

**Catalog issue to resolve in B16:** `graphic-stock` (B15) and `graphicstock` (B16) are separate published slugs for the historical GraphicStock brand. Keep existing URLs intact until the duplicate-product SEO, canonical and redirect decision is properly reviewed; do not silently merge or redirect them.

## Exact nineteen-point acceptance gate

| # | Gate | Status | Evidence / limitation |
|---|---|---|---|
| 1 | Five product identities, slugs, statuses and order fields | PASS | 3 active, 2 retired; protected prices and checkout values retained |
| 2 | Read actual source pages and capture distinctive facts | PARTIAL | All five historical HTML pages read; GPL package has no verified current item/version manifest |
| 3 | Source-to-CMS comparison | PASS | Individually rewritten bodies, metadata, questions |
| 4 | Natural original English, no unverified claims | PASS | Historical claims correctly separated from current account rights |
| 5 | Approved compact shared page design | PASS (conditional) | Three active products use approved shared layout; two retired products use the safe non-buy informational layout |
| 6 | Different headings, features, workflows, guides, FAQs | PASS | Distinct cases for collage, domain search, social edit, WordPress extension and stock photo |
| 7 | Current vendor identity and exact seller entitlements | PARTIAL | Get Stencil closure verified; GPL package inventory and Storyblocks actual paid licence/access not independently supplied |
| 8 | Authentic brand logos | OWNER-DEFERRED | No fabricated images; unrelated SEOPTIMER Stencil graphic removed |
| 9 | Correct SVG icon identifiers | PASS: latest 15-view browser verification | Verify in most recent browser run |
| 10 | Four published, in-stock related tools per page | PASS: latest browser and source checks | FotoJet now links to Picsart instead of retired Stencil |
| 11 | Minimum $5 active offers and protected order routes | SOURCE PASS | 3 active at $5 sale/$10 regular; FreshDrop no price; Stencil retained stored original $5 and URL but no public purchase |
| 12 | Remove long dashes, provenance/source notes and section footnotes | SOURCE PASS | B15 source gate checks new copy |
| 13 | Unique SEO title, one H1, canonical and headings | PASS: latest browser and source checks | SEO names and closure metadata reviewed |
| 14 | Five matched FAQs, FAQPage JSON-LD | PASS: latest browser and source checks | Verified B15 profiles and CMS questions; browser test reads accordion summary elements |
| 15 | Read back five records and editorial modules | SOURCE PASS | 4+4+4+2+8+5 structural audit |
| 16 | No broken assets, relevant internal links or leaked source names | PASS: latest browser and source checks | Stencil wrong image removed, tests augmented |
| 17 | Production Astro build and CI workflows | PASS | Final source QA and production Astro build run `47678007193` and native build `47678007231` successful |
| 18 | 375/768/1440 public rendering and active shop cards | PASS | Updated browser run `47677926902` successful: 15/15 views and 3/3 active shop cards, retired products show no purchase CTA |
| 19 | Product-specific action-driven English, no semantic filler | PASS by manual review | Scenario + step-by-step guidance differs by product; generic detail intros replaced |

Do not mark unconditional 19/19. #2 and #7 are evidence-limited, #8 is owner-deferred, and #17–18 must show results from the newest version. Payment/activation were tested by the owner previously; these were not touched or retested here.

## Regression verification and protected implementation

- `scripts/audit-b15-source.mjs` checks all five CMS/SEO records, 4+4+4+8+5 content parity, URLs/prices, retired status, original image, four live related tools, existing plans labels and absence of Stencil/FreshDrop in public bundle lists.
- `scripts/audit-b15-live.mjs` verifies five mobile/tablet/desktop pages (15 views), retired FreshDrop and Stencil without buying buttons, and three eligible filtered shop cards.
- Post-closure proof: source and build run `47678007193` PASS, Astro production build `47678007231` PASS, website verification `47678007237` PASS; final public browser run `47677926902` PASS (15/15 views, 3/3 shop cards). The subsequent source QA wording-only change was tested successfully; it did not modify published content.
- All changes were committed to main; no checkout, payment, activation, plan-price or original stored order link was overwritten.

## Final acceptance summary

**16 of 19 checklist items verified after corrections.** #2 remains PARTIAL because a real GPL package/version manifest is not present; #7 remains PARTIAL because seller-specific licensed stock downloads, GPL updates and access permissions cannot be established from an older source listing; #8 is OWNER-DEFERRED logo acquisition. No other checkbox is held open by this B15 implementation. Native Astro production build, CMS integration and website checks are successful, and the latest verified public run shows three active items and two retired historical pages.

Passing evidence:
- [Source checklist and Astro build](https://github.com/seotoolsgroupbuyus-star/seotoolsgroupbuy-us-astro-test/actions/runs/47678007193)
- [Five public pages and three active shop cards](https://github.com/seotoolsgroupbuyus-star/seotoolsgroupbuy-us-astro-test/actions/runs/47677926902)
