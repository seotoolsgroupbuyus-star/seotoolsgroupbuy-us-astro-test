# Batch 15 — five-product content, source and live audit

Date: 2026-12-06. Products: `fotojet`, `freshdrop`, `get-stencil`, `gpl`, `graphic-stock`.

## What was checked and changed
Compared the five actual matched product HTML entries from the owner-supplied archive against each current CMS record before rewriting. Cross-checked material current-provider facts where the older product descriptions could no longer establish current service identity. Kept the same approved shared compact product page for four active listings. FreshDrop remains an informational/out-of-stock page and must not display a purchase CTA.

All five received distinct editorial profiles, a worked example, four tool-specific feature cards, four audiences, four workflow steps, two critical considerations, eight practical guides and five questions/answers. Updated the existing CMS body (approximately 420–440 words each), meta title, meta description and teaser to agree with those new profiles. No external reference-site names or research-provenance comments appear in published copy.

### Product-by-product evidence and changes

| Product | Specific original-page information retained | Current factual correction | Distinct practical scenario | Current status |
| --- | --- | --- | --- | --- |
| FotoJet | The same three product modes: graphic designer, photo editor and photo collage maker; templates, cropping, graphics and exported images | Provider FAQ says custom sizing and some project-saving capabilities belong to FotoJet Plus; managed access to Plus remains unverified | Three-picture travel collage and an export-ready shop banner | Four modules, eight guides, five FAQs; live PASS |
| FreshDrop | Historical search of expired domain marketplaces, auction records and older domain/index signals | A working current FreshDrop dashboard could not be independently established. Original CMS was already out of stock with empty price and empty buy URL; left exactly as such | Check one name's availability, older content and backlinks before an auction bid | Informational only; no purchase CTA; live PASS |
| Get Stencil | Static social images, preset dimensions, template and browser editing workflow | 2026 verification of the historical `getstencil.com` URL redirects to Namecheap Logo Maker; do not misidentify it as a working Stencil editor or confuse it with unrelated products also named Stencil | Adapt a webinar announcement from square to wide crop | Working seller entitlement still unverified; live page PASS |
| GPL | WordPress theme/plugin packages, activation/version questions and update workflows | WordPress GPL license is distinct from paid developer support, hosted services, update feeds and separately licensed assets. A specific included collection is not documented in the source | Validate a booking plugin on staging before production | Package category, not a single official SaaS app; live page PASS |
| GraphicStock | Stock images, photography, graphics, vectors and historical GraphicStock name | Storyblocks explicitly documents GraphicStock as part of its current image library; old name does not establish a separate new paid subscription | License a restaurant landing page photo and record authorized client usage | Historic-brand page; managed account/library rights still unverified; live PASS |

## 19-point checklist

| # | Gate | Status |
| --- | --- | --- |
| 1 | Five specified published-status records, correct slugs and original order routes | PASS; FreshDrop intentionally out of stock |
| 2 | Read actual matching detail pages in supplied reference material | PARTIAL: all matching pages were inspected, but the GPL package entry was too thin to establish an actual collection of specific plugins |
| 3 | Compare original descriptions with current CMS | PASS |
| 4 | Natural English, original wording, no invented guarantees or old pricing | PASS |
| 5 | Approved compact shared template | PASS for four active pages; FreshDrop intentionally uses a safe informational nonbuy layout |
| 6 | Distinct features, audiences, workflow and content | PASS |
| 7 | Current vendor identity and offered seller-account permissions | PARTIAL: Get Stencil current working service, GPL package contents and Storyblocks licensing not independently established by the seller |
| 8 | Original logos | OWNER DEFERRED; readable product-name fallback instead of invented marks |
| 9 | SVG symbols, icons and responsive design | PASS automated browser check |
| 10 | Four relevant related published, in-stock products per record | PASS source gate; four active rendered pages verified |
| 11 | Minimum price and protected payment/order data | PASS: four $5 sale/$10 regular listings and original contact routes unchanged, FreshDrop no price or checkout |
| 12 | No long dash or copied-source notes | PASS source gate |
| 13 | Unique canonical slugs, H1 and metadata | PASS automated browser check |
| 14 | Five matched FAQs and FAQPage JSON-LD | PASS automated browser check |
| 15 | Read back all five CMS records and editorial profiles | PASS source gate |
| 16 | SVG IDs, related links, schema and no standalone section notes | PASS automated checks |
| 17 | GitHub changes, source gate and production build | PASS |
| 18 | Production mobile/tablet/desktop, four active shop cards | PASS: 15/15 views, 4/4 active shop cards, zero failures |
| 19 | Specific action-driven English and distinct worked examples | PASS based on text-by-text editorial checks; verified input/action/output steps |

Do not represent the batch as unconditional 19/19. Brand logos remain deferred and the seller's access rights to historic services or license keys cannot be assumed. No account purchase, activation or real download/license validation was performed. No pricing, order, checkout, login or payment code was modified.

## Source and live test corrections

First browser run exposed stale FAQ markup assumptions and display-name mismatch in the filtered catalog. The four active B15 pages correctly render accordion `summary` questions, not `h3` elements. The browser suite was changed to check actual summaries and use existing catalog slug search terms. A duplicated FAQ auto-append from the legacy template was removed by routing B15 FAQ profiles directly to their five verified questions.

**Final CI evidence:**
- B15 source and Astro build: https://github.com/seotoolsgroupbuyus-star/seotoolsgroupbuy-us-astro-test/actions/runs/47676871438
- B15 live responsive + shop: https://github.com/seotoolsgroupbuyus-star/seotoolsgroupbuy-us-astro-test/actions/runs/47676871454

## Next editorial cautions

- Get Stencil domain redirects to a different Namecheap product. Do not promise that an original Stencil editor account exists. Its existing order link was intentionally not edited, as ordered by the site owner.
- GraphicStock was integrated into Storyblocks. Any specific library, license or individual customer rights must be demonstrated, not inferred from its historic name.
- GPL is a package/category offering, not one app. If the seller supplies an actual named collection, review its item/version manifest and decide whether its category taxonomy should be moved from the legacy design-tools category to a specific existing WordPress category without inventing URLs.
- FreshDrop remains unavailable. Do not show a price or invite a purchase based on historical listing information.
