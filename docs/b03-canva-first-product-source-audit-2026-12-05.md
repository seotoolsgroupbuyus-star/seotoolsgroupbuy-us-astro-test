# B03 product 1 of 5: Canva source/content implementation

Date: 2026-12-05. Scope: ONLY `canva`, first in B03. B01/B02 already source-audited and deferred per owner instruction; previous generic-copy re-audit is also deferred.

## Truth, original record, and immutable commercial fields

`content/products/canva.json` was inspected and NOT modified. `slug=canva`, `status=publish`, `stockStatus=instock`, `price=5`, `salePrice=5`, `buttonText=Order Now`, `externalUrl=https://seotoolsgroupbuy.us/contact/`. **Contact URL is the EXISTING record value**; do not silently replace it with a guessed payment URL. Original CMS HTML includes broad claims about unlimited premium use, automatic renewal, savings and full Pro equality; these were NOT adopted as verified managed-seat rights.

## Actual matching nested archive pages read

Inspected product HTML from Faisal IT Tools `canva-group-buy--2ddffb5f2fc2.html`, GroupBuySeoTools.org `seo-tools__canva-group-buy--0c997855646a.html`, GroupBuyTools.org `group-buy-tools__canva-group-buy--4603087f9366.html`, Seogroupsbuy.com `canva-pro-group-buy--300204c62322.html`, ToolCookies `tools__canva-group-buy--e9f95cde2489.html`, ToolzBuy `tool__canva-pro-group-buy--0e6514228085.html` and nested archive mirror `canva-pro-group-buy/index.html`. Additional real pages about Canva workflows, Canva Pro alternatives and licensing were enumerated; no competitor price, uptime, trial, AI-credit or refund claims were carried over.

## Specific source gap closure

| Missing or shallow on existing current product page | Implemented material | Caution |
| --- | --- | --- |
| Brief Canva overview | Canvas and formats, editing model, managed feature distinction | Does not imply full Canva Pro rights |
| Four generic feature blurbs | Editable layouts, Background Remover, Brand Kit, Magic Resize | Advanced modules explicitly conditional on account permission |
| Generic design audiences/workflow | Four different user jobs and sequence for selecting, customizing, reviewing and exporting | No fake example metrics |
| Thin long-form explanation | Eight distinct practical guides covering Instagram post/story, slides, image cutouts, brand consistency, thumbnails, export, licensing and private-plan comparison | Does not promise workspace ownership |
| Broad included-tools list | Four scoped, caveated statements for templates, stock, editor tools and conditional advanced features | AI credits/collaboration not claimed |
| General FAQs | Five Canva-specific questions about formats, editing, privacy, licensing and direct-versus-managed access | Account feature rights pending verification |

## Files and renderer precedence

- Added `src/lib/product-b03-canva-priority.js` with `profile`, `editorial`, `overview`, `included` and `guides`.
- Wired dedicated Canva module into `src/components/BatchProductPage.astro`, with precedence for profile, editorial, included, overview and eight-page guides, without stacking old generic deep dives.
- The approved compact hero, shared CSS, metadata, commercial JSON, slug, price and order route are unchanged.
- Readback verified new module has no en/em dash and renderer references all five fields; JSON confirms published/in-stock $5 record still points to existing contact URL.

## Blocking checks and status

- Initial individual module commit `78a814d61f12f71704be0e7101ff7d039615f061`; rendering integration `9eb184e64769c2f45e7a2197f82500f18c82536f`; editorial precedence correction `a3ca722480aae688952910d9779ad7961c0c28cd`.
- Five workflow runs for final renderer SHA were **in progress** at last read (Astro build, Website verification, CMS, internal link crawl, Offline readiness). This report does not claim passing.
- Authentic logo pixel inspection, four related live/in-stock links, current managed feature entitlement, independent desktop/mobile screenshots and Cloudflare deployment parity are pending.
- `B03/Canva SOURCE CONTENT IMPLEMENTED; QA PENDING`. It is not marked FULL DONE. Next B03 product: Envato Elements; run individual source research before edit.
