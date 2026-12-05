# B06: five products, full 19-point source/content and production audit

Date: 2026-12-06. Scope: **ElevenLabs, Gamma AI, Creative Fabrica, Storyblocks, Motion Array**. Five records are independently selected per `docs/product-audit-sequential-execution-protocol-2026-12-05.md` (older master quality doc says 10, superseded for batch size). User repeatedly instructed: compare actual reference ZIP HTML and preserve approved design and every price/payment link.

## Exact original source/commercial invariants

| Slug | Original status | Price | Original regular/sale | Checkout record, preserved |
| --- | --- | --- | --- | --- |
| `elevenlabs` | publish + instock | **$10** | $10/$10 | `https://seotoolsgroupbuy.us/contact/` |
| `gamma-ai` | publish + instock | **$5** | $18/$5 | same |
| `creative-fabrica` | publish + instock | **$5** | $10/$5 | same |
| `storyblocks` | publish + instock | **$5** | $10/$5 | same |
| `motionarray` | publish + instock | **$5** | $10/$5 | same |

These existing JSON fields, slugs, regular-price data, externalUrl, product status and site `purchaseLink()` logic have **not been edited**. Existing published public Order Now is routed via site's original pay subdomain. It is not independently exercised through an actual paid purchase or user login.

## Actual competitor archive research

Uploaded archive `seogruopsbuy(20261205-184628).zip` was opened in the container; its nested ZIPs were inspected using BeautifulSoup on actual HTML. For each matching site, real H1/H2/H3 and paragraphs were reviewed; not copied as user-facing text. Relevant source examples:

| Product | Real reference HTMLs read | Distinct useful topics extracted |
| --- | --- | --- |
| ElevenLabs | `digitavision.com-html.zip/tool__eleven-labs--980abd6ae0f9.html`; `groupbuyseotools.org-html.zip/seo-tools__elevenlabs-group-buy--96aa86422d45.html`; `groupbuytools.org-html.zip/group-buy-tools__elevenlabs-group-buy--485f25957385.html`; `noxtools.com-html.zip/elevenlabs-group-buy--977725bd7473.html` | TTS, voice selection/design, speech-to-speech, dubbing, speech credits, original voice ownership, multilingual projects |
| Gamma AI | `digitavision.com-html.zip/tool__gamma--96604259e355.html`; `faisalitebtools.com-html.zip/gamma-group-buy--ad07638919f7.html`; `groupbuyseotools.org-html.zip/seo-tools__gamma-app-group-buy--c1316f2f4627.html`; `toolcookies.com-html.zip/tools__gamma-group-buy--721b9fda9260.html` | Prompt to slides, imports, editable cards, web/doc formats, themes, PPTX/PDF exports, credits |
| Creative Fabrica | **Source gap**: no full matching Creative Fabrica product page HTML in uploaded ZIP. Only `groupbuyseotools.org-html.zip/product-tag__creative-fabrica--ec68368a985b.html` and `product-tag__creative-fabrica-group-buy--f9617f9cfcb5.html` were present; these are short tag pages, not usable full product articles. | Used actual `content/products/creative-fabrica.json` (fonts, craft vectors, downloads, commercial-right questions) and independently confirmed license category separation from Creative Fabrica official Help Center. Do not pretend full ZIP parity. |
| Storyblocks | `seogroupsbuy.com-html.zip/storyblocks-group-buy--7b86a3ee670e.html`; `digitavision.com-html.zip/tool__storyblocks--c8e55229850b.html`; `toolcookies.com-html.zip/tools__storyblocks-group-buy--afdf2fc9bd52.html`; `toolspit.com-html.zip/product__storyblocks-group-buy--a8121c119698.html` | Footage/B-roll, music, SFX, templates, editor formats, licenses, editorial-only media, downloads |
| Motion Array | `seogroupsbuy.com-html.zip/motionarray-group-buy--5b94b7fe50d8.html`; `digitavision.com-html.zip/tool__motion-array--d70299ba605c.html`; `groupbuyseotools.org-html.zip/seo-tools__motion-array--4d1de81e2464.html`; `toolcookies.com-html.zip/tools__motion-array-group-buy--abdf5b73789d.html`; `toolspit.com-html.zip/product__motionarray-group-buy--dadd42316ec4.html` | Premiere/After Effects templates, presets, LUTs, plugin requirements, footage/audio and commercial licensing |

**Excluded from copy:** arbitrary competitor price cuts ($3-$4, country-specific currencies), 'unlimited' quotas, fictitious uptime, instant-activation guarantees, nontransferable commercial rights, testimonials, source/research names and unsupported official-plan entitlements.

## Contemporary first-party verification

- ElevenLabs: Text to Speech, Voice Changer, Dubbing and voice design are distinct vendor capabilities. Their credit demands and model entitlements differ. https://elevenlabs.io/docs/eleven-creative/playground/text-to-speech ; https://elevenlabs.io/docs/eleven-creative/playground/voice-changer ; https://elevenlabs.io/docs/eleven-creative/products/dubbing/dubbing-studio
- Gamma: AI Create, Import, Beautify, document/webpage/cards and PPTX/PDF/PNG export; current Help Center: https://help.gamma.app/en/articles/18343586-what-is-gamma-and-how-do-i-get-started and https://help.gamma.app/en/articles/11047840-how-can-i-import-slides-or-content-into-gamma
- Creative Fabrica: subscription downloads, category/AI Studio and commercial licenses vary; official Help Center: https://help.creativefabrica.com/hc/en-us/articles/360030049751-What-does-my-subscription-include and https://help.creativefabrica.com/hc/en-us/articles/360029857411-What-license-is-included-with-my-subscription-downloads
- Storyblocks: individual/team asset licenses and restrictions on standalone resale / editorial-only usage: https://help.storyblocks.com/en/articles/3622218-how-does-licensing-at-storyblocks-work ; https://help.storyblocks.com/en/articles/3622257-are-there-any-limitations-to-the-storyblocks-licenses
- Motion Array: templates/presets/plug-ins/footage/audio; check compatible editing software and usage rights: https://help.motionarray.com/hc/en-us/articles/9058189349405-How-Do-I-Edit-A-Video-Use-Motion-Array ; https://motionarray.com/license/

These are **vendor capabilities**, NOT verified access rights for this independently managed offer.

## Implemented each individually

- `src/lib/product-b06-priority.js`: five standalone named profiles each with **4 named features, 4 differentiated audiences, 4 consecutive workflows, 8 non-generic real examples, 5 product-specific FAQs, 4 concrete limit/entitlement checks** and distinct overview.
- `src/lib/product-b06-copy-quality.js`: five different how-to intros, practical habits, guide intros, feature introductions, purchase checks, first-use checks, plus five helpful two-line shop summaries.
- `src/components/BatchProductPage.astro`: B06 chosen above old legacy sources; ensures **exactly five approved B06 FAQs**, no old batch extra FAQs.
- `src/pages/[...slug].astro`: B06 route chosen, FAQPage JSON-LD derived from the exact five questions and 4 vetted related product slugs each (all published and instock).
- `src/components/BatchProductHero.astro`: approved compact hero, one authoritative price and Order Now, avoids duplicate price/CTA and old unrelated featured graphics.
- Shop and related cards: local brand files and 2-line task-specific summaries; Motion Array real original brand mark stored in `public/assets/images/product-logos/motionarray.png` (from its own official public social profile, not fake initials).
- Five **real 1200x630 PNG** local OG/Product-schema preview images are stored in `public/assets/images/product-social/`, created from actual brand logos. Old Motion Array source referenced a **SEOPTIMER** JPG; removed from winning public metadata. Other four historic featured images were replaced only in `featuredImage`, all other commercial JSON fields unchanged.

### Published/in-stock related tools selected

| Product | Four relevant pages |
| --- | --- |
| ElevenLabs | Murf AI, Pictory, InVideo, CapCut |
| Gamma AI | Prezi, Slidebean, Canva, Envato Elements |
| Creative Fabrica | Freepik, Canva, Envato Elements, Vecteezy |
| Storyblocks | Motion Array, Envato Elements, Pictory, Vecteezy |
| Motion Array | Storyblocks, Envato Elements, CapCut, Pictory |

## Before/after action-driven English examples

| Product | Pre-existing limitation | B06 exact new instructional behavior |
| --- | --- | --- |
| ElevenLabs | Old generic TTS features repeated without named checks for rights | Voice selection → generate short TTS sample → correct script pronunciation → check credits, consent and voice rights before export |
| Gamma AI | Old high-level pitch promises without content plan | Establish decision and audience → prompt/import specific outline → edit cards for factual evidence → test PPTX/PDF output |
| Creative Fabrica | Thin buying/benefit headings and broad commercial license implication | Identify cutting/print output → preview SVG/font characters → read asset/license rights → import and test a real craft/design |
| Storyblocks | Legacy emphasis on 'unlimited royalty free downloads' | Use detailed shot list → inspect footage preview, resolution and release status → integrate into finished project with a license record |
| Motion Array | Old asset catalog with generic purchase benefits and wrong SEOPTIMER photo | Check Premiere/AE version and plugin requirements → preview template → test in copied project → review render/audio and rights |

## Checklist gates, evidence-based scope

| # | Gate | Evidence | Status |
|---|---|---|---|
| 1 | Five published, nonretired, exact slug and unchanged checkout | Original five JSON readback; `publish`, `instock`, links untouched | PASS source |
| 2 | Actual matching source archive HTML research | 4/5 real matching archived product pages; **Creative Fabrica only short tag pages**, compensated by real owner CMS + vendor docs | PARTIAL for strict full-ZIP page requirement |
| 3 | Valuable original source/JSON topics preserved | Individual topics matrix above, unsupported commercial claims excluded | PASS source with Creative Fabrica declared gap |
| 4 | Original actionable prose, no source references/guarantees | Distinct B06 modules and verified official feature separation | PASS source |
| 5 | Approved compact hero, full page coverage | Integrated renderer with overview/features/audience/workflow/limits/comparison/buying/plans/deep guides/related/FAQs | PASS source, live test required |
| 6 | Distinct product-specific content, semantic dedup | Five different task flows, named capabilities, guide actions distinct from feature labels | PASS editorial judgement, exact duplicate browser gate pending |
| 7 | Vendor features current and active | First-party docs above checked; no retired product in these five | PASS vendor research |
| 8 | Genuine local brand logos, inspected images | Four existing brand SVGs and new Motion Array official-profile PNG; five PNG previews visually inspected | PASS visible asset scope; don't misrepresent license entitlements |
| 9 | Relevant SVG icons exist | Shared sprite and icon mapping; missing SVG IDs checked in browser | PENDING live |
| 10 | Four relevant published/in-stock related tools each | JSON records checked; checkout resolver unchanged | PASS source; live links pending |
| 11 | Preserved original prices and no contradictory sales data | ElevenLabs $10, Gamma/Creative Fabrica/Storyblocks/Motion Array $5; no commercial JSON mutations | PASS source |
| 12 | Readable original English, no long dashes in B06 modules | B06 module scan and section review | PASS targeted content |
| 13 | SEO H1/H2/H3, canonical, schema, image and internal links | Route and data wired; full live browser validation required | PENDING live |
| 14 | Five product-specific FAQs, privacy and commercial rights | Five independent questions per product and exact FAQ schema selection | PASS source; FAQ schema live check pending |
| 15 | Five exact CMS/profile/editorial/guide routes | B06 chosen before old legacy content, 8 guides each | PASS source; live readback pending |
| 16 | Assets/redirects/schema/source leak review | Five new social PNG; redirect unchanged; no public research notes | PASS source, live check pending |
| 17 | Five CI checks: build, CMS, website, crawl, offline | Collect exact post-update SHA and success | PENDING final CI |
| 18 | Live 375/768/1440 and buying route | Public browser run and owner payment confirmation distinct | PENDING live; no paid transaction conducted |
| 19 | Action-driven English + semantic responsibility and before/after | Named concrete inputs, checks and outputs; examples table above; non-generic five product intros | PASS source, live check pending |

**Never claim 19/19 fully independently verified:** Creative Fabrica's full matching archived product HTML is absent, and payment/activation is owner-confirmed, not independently purchased. Actual browser result belongs in a final subsequent section after the live run.
