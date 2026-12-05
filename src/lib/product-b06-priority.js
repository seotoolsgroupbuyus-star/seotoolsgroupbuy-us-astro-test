// B06 independently reviewed product editorial. Prices and payment remain in CMS source records.
const product=(name,tagline,usage,description,features,overview,audiences,workflow,insights,faq,included,guides)=>({
 profile:{name,tagline,usage,description,features},
 overview,
 editorial:{audiences,workflow,insights,faq},
 included,guides
});
export const b06={
 'elevenlabs':product(
 'ElevenLabs','Turn an approved script into a carefully reviewed voiceover.','Text-to-speech, voice direction and multilingual dubbing',
 'ElevenLabs offers text-to-speech, voice controls and dubbing for narrations and audio projects. Compare voices with a short script first, then refine timing and pronunciations before export.',
 [
 ['Text to Speech','Paste a script, select an appropriate voice and model, then review pronunciation, pauses and emphasis in the generated audio.'],
 ['Voice library and design','Audition suitable voices or explore Voice Design where enabled; choose a delivery that matches the subject and audience.'],
 ['Voice Changer','Where enabled, transform a permitted voice performance while preserving pacing and expression instead of recreating every line with text prompts.'],
 ['Multilingual dubbing','Translate and review dialogue across languages in Dubbing Studio where supported; verify named entities, timing and speaker attribution.']
 ],
 'For a product tutorial, record the approved script in short passages, test pronunciation of brand names and build a clean narration track. A bilingual version needs translation and timing review before being added to the edit. Voice cloning, dubbing, API calls, sound effects and audio exports have distinct permission and credit requirements.',
 [
 ['Narration editors','Record instructional voiceovers and check pronunciation against an approved script.'],
 ['Podcast producers','Build short promo segments and test voice delivery for introductions or explanatory sections.'],
 ['Localization teams','Compare translated dialogue with the original meaning and picture timing.'],
 ['Learning designers','Prepare accessible audio explanations while checking technical terms and reading speed.']
 ],
 [
 ['Prepare a rights-cleared script','Mark speaker turns, names, technical vocabulary and the target language.'],
 ['Audition short samples','Select a voice and test several lines before committing the entire script.'],
 ['Generate and review passages','Listen for dropped words, pronunciation errors and awkward pauses, then regenerate only affected lines.'],
 ['Export into an editor','Check voice permissions, file format and credit balance before mixing narration into the finished project.']
 ],
 [
 ['Voice ownership and verification','Professional Voice Cloning is intended for your own voice and requires the vendor’s verification; another person’s permission does not let you create their professional clone yourself.'],
 ['Credits differ by task','Speech, voice changing, dubbing and music may use different credit allowances.']
 ],
 [
 ['Is ElevenLabs only for text-to-speech?','No. The vendor also provides voice changing and dubbing, but their availability is dependent on this account and its credits.'],
 ['Can I clone someone else’s voice?','Do not create a Professional Voice Clone of someone else, even with their consent. ElevenLabs requires the voice owner to complete the relevant verification and share a permitted voice through supported vendor controls. This managed listing does not confirm cloning access.'],
 ['Can I generate multilingual voiceovers?','ElevenLabs provides multilingual speech and dubbing tools. Check supported languages, dubbing permissions and remaining credits.'],
 ['Are commercial voice rights included?','Do not assume commercial licensing from this reseller listing. Verify the specific plan, voice and use case before publishing.'],
 ['Are unlimited generations included at $10?','No unlimited-credit or model entitlement is established. Check the current monthly allowance and accessible interface before buying.']
 ],
 [
 'Verify which Text to Speech models, voices and export formats are available in the managed account.',
 'Check dubbing, Voice Changer and Voice Design separately. Professional Voice Cloning requires the voice owner to complete vendor verification; its availability is not assumed.',
 'Confirm monthly generation credits, per-task deductions and whether saved projects persist.',
 'Ask about commercial rights, privacy, consent and whether API access or personal voice history is supported.'
 ],
 [
 ['Recording a concise product tutorial','Split a three-minute script into intro, demonstration and conclusion. Generate a brief voice sample, fix jargon pronunciation and then build each segment using the same chosen delivery.'],
 ['Choosing a natural narration voice','Compare several voices with identical text. Assess clarity, accent and pacing instead of selecting the most dramatic sample for every subject.'],
 ['Correcting difficult words','Create a small pronunciation list for names, abbreviations and numerical values. Regenerate only the incorrect sentences and compare transitions in the edit.'],
 ['Directing emotion without exaggeration','Mark which lines should sound calm, urgent or reassuring. Test modest wording and pacing changes before relying on expressive controls.'],
 ['Making a bilingual version','Translate the approved script independently, generate short clips and compare each line with the original meaning and video timing.'],
 ['Using Voice Changer responsibly','Record a performance you have rights to use and check speech clarity, timing and speaker identity. Do not use a changed voice to impersonate another person or bypass ElevenLabs voice-ownership checks.'],
 ['Managing the production credit budget','Estimate passages and retries before starting a long project. Verify displayed credit cost and keep successful takes outside the shared session.'],
 ['Choosing personal access for private voice work','Direct vendor access is better for protected source recordings, personal voice profiles, persistent project libraries and clearly defined licensing.']
 ]
 ),
 'gamma-ai':product(
 'Gamma AI','Build an editable story from an outline, then refine each card.','AI presentations, visual documents and webpages',
 'Gamma can turn a topic or imported document into a presentation, visual guide or webpage. Its cards and themes help structure ideas, while exports and workspace controls depend on the active plan.',
 [
 ['Prompt to presentation','Turn an audience-specific outline into an initial deck of cards, then check the logic and source material.'],
 ['Document and webpage formats','Create visual reports or short shareable web pages instead of forcing every project into slides.'],
 ['Import and beautify','Bring in a PDF, DOCX or PPTX and test the current Import or Beautify modes while checking layout fidelity.'],
 ['Editable cards and exports','Refine cards, images and themes; test PowerPoint, PDF, PNG or Google Slides output against the intended audience.']
 ],
 'For a project proposal, write the key decision first, group evidence by section and import any approved existing notes. Generate a draft deck, edit each card for accuracy and export to the client’s preferred format. Preserved imported layouts and editable PPTX export are vendor capabilities, not confirmed managed-account entitlements.',
 [
 ['Business presenters','Build an executive deck from a concise recommendation and supporting evidence.'],
 ['Teachers','Convert lesson notes into short explanatory cards and illustrative examples.'],
 ['Freelancers','Prepare a clearly structured client proposal that can be revised after feedback.'],
 ['Content teams','Adapt an approved report into a web presentation or social carousel.']
 ],
 [
 ['Outline the story','Set the audience, main decision, evidence and number of sections before generating cards.'],
 ['Import or prompt','Provide a non-sensitive brief or permitted source file, then choose Presentation, Document or Webpage.'],
 ['Edit each card','Check claims, images, visual hierarchy and the transitions between sections.'],
 ['Test the deliverable','Export a sample or inspect the shared page to validate layout, privacy and branding.']
 ],
 [
 ['A generated deck is a first draft','The tool cannot independently validate statistics, citations or confidential business claims.'],
 ['Import and export fidelity vary','Check the actual PPTX, PDF or page output before promising editable slides.']
 ],
 [
 ['Can Gamma generate slides from an outline?','Gamma supports creating a presentation from prompts and structured material; credits and output size depend on the account.'],
 ['Can I import a PowerPoint or PDF?','Gamma offers PPTX and PDF imports, although the available mode and layout retention must be checked.'],
 ['Can Gamma export an editable PowerPoint?','PPTX is a vendor export format; verify export access, branding and actual editability in the current session.'],
 ['Does access include a private workspace?','A private personal workspace and retained files are not guaranteed under independently managed access.'],
 ['Can I publish a Gamma webpage?','Gamma provides webpages and sharing tools, but verify publishing rights and access privacy before using client information.']
 ],
 [
 'Confirm the available Create, Import, Beautify and card editing modes, including AI credits.',
 'Check maximum slides or cards, image generation rights and custom branding.',
 'Test PDF, PPTX, PNG and Google Slides export or webpage sharing with a non-sensitive file; check if the active workspace permits each action.',
 'Verify whether personal projects, private links, workspaces and stored uploads are supported.'
 ],
 [
 ['Starting a pitch deck from a short brief','Specify the recipient, problem, evidence and desired next action. Ask for a small set of cards, then replace vague claims with actual results and sources.'],
 ['Importing an existing slide deck','Upload an authorized PPTX and compare the imported typography, images and tables against the original. Rebuild anything that is flattened or misaligned.'],
 ['Turning meeting notes into a summary','Group decisions, owners and dates before creating a document. Use one card for each action area and confirm that assigned people and deadlines remain correct.'],
 ['Improving card hierarchy','Place one central message on each card, reduce text density and use a chart only where it reveals a real comparison.'],
 ['Testing visual themes for readability','Choose a high-contrast theme and inspect small text at presentation size. Avoid relying solely on automatic image suggestions.'],
 ['Building a client-ready proposal','Structure the deck around scope, milestones, deliverables and approval steps. Keep pricing and contract details from the signed proposal.'],
 ['Exporting to PPTX, PDF or Google Slides','Export a short sample in the required format. Inspect whether tables stay editable in PowerPoint, check fonts and image cropping, and remember that PDF output is static.'],
 ['Choosing direct access for sensitive content','A personally owned account may be required for confidential briefs, approved team sharing, asset management or dependable export credits.']
 ]
 ),
 'creative-fabrica':product(
 'Creative Fabrica','Choose fonts and craft assets that fit the finished product and its license.','Fonts, SVG craft files, graphics and design resources',
 'Creative Fabrica is a marketplace of fonts, craft SVGs, illustrations and other design resources. Preview the required format, read the asset-specific license and test one downloaded file in your target software.',
 [
 ['Fonts and typography','Compare font family styles and check whether the file and intended commercial use are permitted.'],
 ['Craft SVG and cut files','Review layered SVG or cutting files for Cricut, Silhouette and other compatible craft workflows.'],
 ['Graphics and illustrations','Choose illustrations, patterns or design elements with suitable resolution and editing formats.'],
 ['Bundles and project resources','Evaluate related graphic packs and templates against your actual deliverable, rather than downloading an entire catalog.']
 ],
 'For a printed sticker collection, shortlist a craft asset, open it in your cutting or illustration software and inspect paths, layers and contours. Creative Fabrica distinguishes marketplace purchases, subscription downloads, crafts and AI Studio rights, so a reseller login alone does not establish licensing for finished merchandise.',
 [
 ['Craft sellers','Choose cutting files that produce clean layers and readable small shapes.'],
 ['Print-on-demand designers','Adapt authorized illustrations or typography into original product compositions.'],
 ['Brand designers','Pair suitable fonts with existing brand assets after checking font embedding and modification rights.'],
 ['Teachers and hobbyists','Prepare classroom craft or learning materials in formats their printers and cutters can use.']
 ],
 [
 ['Define the output','Write the product size, print process and software format needed before browsing.'],
 ['Inspect the asset','Open the full product page and review font characters, SVG layers or image resolution.'],
 ['Check the actual license','Confirm what the download rights permit for this item and this account arrangement.'],
 ['Test a small project','Import the file into the intended software and inspect cuts, print quality and required attribution.']
 ],
 [
 ['Craft and font license terms differ','Under the official subscription terms, Crafts have continuing commercial rights after cancellation, while new saleable designs using Fonts or Graphics generally require active rights. A managed account may not grant you that license.'],
 ['File compatibility matters','A decorative SVG may require repairs before a clean cut or commercial print.']
 ],
 [
 ['Are Creative Fabrica fonts included?','Fonts are part of the vendor marketplace; exact download categories must be verified for this managed account.'],
 ['Can I use SVG files with Cricut?','Many craft files are provided as SVGs, but compatibility depends on the asset and the cutting software.'],
 ['Does the $5 listing give unlimited downloads?','No download allowance has been verified. Confirm permitted categories, limits and account restrictions.'],
 ['Can I sell products using downloaded assets?','Only if the asset category, subscription period and actual license permit the intended product. Creative Fabrica distinguishes Crafts from Fonts and Graphics for certain post-subscription rights; this reseller access alone does not establish a transferable commercial license.'],
 ['Is Creative Fabrica AI Studio included?','AI Studio and its coins or credits are distinct vendor offerings; they are not confirmed by this listing.']
 ],
 [
 'Confirm access to font, craft and graphic categories and any account-level download allowance.',
 'Check formats including SVG, DXF, PNG, OTF or TTF for your selected item.',
 'Verify subscription license or specific asset license permissions for commercial products.',
 'Ask whether AI Studio, saved collections, license documentation and private project history are accessible.'
 ],
 [
 ['Selecting a font for a client logo','Test the alphabet, numerals and diacritics used in the identity. Examine the asset-specific font license before delivering editable files.'],
 ['Preparing an SVG for cutting','Open the craft file in the target cutting app, inspect paths and weld overlapping contours where needed. Run a small paper test before cutting expensive material.'],
 ['Checking a print-on-demand design','Use the actual garment or mug template, review artwork dimensions and ensure you have licensing permission for printed merchandise.'],
 ['Separating crafts from graphic elements','Check whether you need a layered cut file, high-resolution PNG or editable vector. Do not choose by preview appearance alone.'],
 ['Assessing a design bundle','Check that the bundle contains the exact formats and subject styles needed. Record which items you actually download and their license details.'],
 ['Composing an original pattern','Combine authorized motif elements into a new repeat and test seam alignment at the intended scale.'],
 ['Understanding Craft, Font and AI Studio rights','Review each download category separately. Under official subscription terms, craft files and Fonts/Graphics have different post-cancellation design rights; AI Studio uses its own credits and terms. Verify the account and license agreement first.'],
 ['Choosing personal licensing for a business','When proof of rights, ongoing file ownership or large-volume products matters, use an account and license agreement your business can document.']
 ]
 ),
 'storyblocks':product(
 'Storyblocks','Find the right B-roll, soundtrack and graphics for your edit.','Stock footage, audio and media templates',
 'Storyblocks supplies stock footage, background clips, audio and creator resources. Search for a scene with a concrete shot description, preview media quality and verify license scope before using it in a published video.',
 [
 ['Stock footage and B-roll','Search by subject, camera movement, framing and resolution; preview whether clips match the actual shot list.'],
 ['Music and sound effects','Select audio by mood, tempo and action, and inspect how it sits under voice and dialogue.'],
 ['Templates and motion backgrounds','Review available title packs, motion graphics and After Effects templates for software compatibility.'],
 ['Graphics and media formats','Check file dimensions, codecs and suitability for vertical, horizontal or broadcast exports.']
 ],
 'For a short documentary edit, create a shot list with location, action and mood. Use Storyblocks to fill missing establishing or cutaway shots, then organize downloaded footage by scene. Licenses, download quantities, company coverage and use of editorial-only or released material need confirmation for each production.',
 [
 ['Video editors','Find scene-appropriate establishing and transition shots rather than using generic fillers.'],
 ['Documentary teams','Select clear archival-style cutaways and verify captions and visual claims independently.'],
 ['Marketing producers','Build licensed video sequences and background audio for product storytelling.'],
 ['Educators','Add diagrams, footage and supporting audio to explanatory videos.']
 ],
 [
 ['List missing shots','Define location, action, duration, frame rate and intended aspect ratio.'],
 ['Search and preview','Use related terms, inspect framing and watch the clip rather than relying only on the thumbnail.'],
 ['Verify asset details','Check release status, license category, resolution, codec and authorized download rights.'],
 ['Integrate and document','Match grade and audio levels in the edit and retain licensed source records.']
 ],
 [
 ['Royalty-free still has conditions','Editorial-only media, resale and standalone redistribution can be restricted.'],
 ['One stock clip rarely tells the story','Match timing, camera angle and lighting before using B-roll as a cutaway.']
 ],
 [
 ['Does Storyblocks include music and video?','The platform offers stock footage and audio; the specific library coverage of this managed account remains unconfirmed.'],
 ['Are Storyblocks assets free to resell?','No. Vendor license terms generally restrict resale or redistribution of standalone stock assets.'],
 ['Can footage be used in monetized videos?','Vendor licenses can cover embedded use in videos, subject to the actual account license and project terms.'],
 ['Are unlimited downloads included here?','The reseller listing does not prove unrestricted download quotas. Confirm limits before a large production.'],
 ['Can I use editorial-only footage in advertising?','Do not assume so. Review the clip designation and required releases for the intended commercial use.']
 ],
 [
 'Check footage, music, sound effects, motion backgrounds and template-library access.',
 'Confirm available HD/4K, download quotas, file formats and project storage.',
 'Verify whether media releases, individual versus business license and editorial-only restrictions apply.',
 'Ask about commercial export, client work, music claims and retention of download/license records.'
 ],
 [
 ['Building a purposeful stock shot list','Match each planned sequence to a specific visual: location, action, movement, duration and orientation. Search those attributes instead of broad motivational keywords.'],
 ['Finding usable B-roll for a talking head','Select clips that directly illustrate the spoken fact, then verify the subject and framing. Use longer handles around edits to avoid awkward cuts.'],
 ['Choosing a background music track','Test a few royalty-cleared options against dialogue. Compare tempo, entry timing and the ability to duck music under narration.'],
 ['Selecting impact sound effects','Choose short effects for actual on-screen actions, set consistent levels and avoid distracting transitions.'],
 ['Choosing resolution for the timeline','Check HD or 4K source dimensions, frame rate and compression before committing a clip to a high-resolution sequence.'],
 ['Working with motion backgrounds','Check whether a loop repeats cleanly and whether overlays need alpha channels or a blend mode.'],
 ['Documenting commercial license coverage','Save the asset URL, download date, applicable account license and project context. Editorial-only media cannot simply be repurposed as advertising, and stock files cannot be redistributed or stockpiled as standalone assets.'],
 ['Choosing direct access for recurring production','A controlled company account may be needed for client licensing, team history, predictable download quotas and proof of usage rights.']
 ]
 ),
 'motionarray':product(
 'Motion Array','Match editing templates and media to your software and timeline.','Video templates, presets, plugins, footage and audio',
 'Motion Array brings video templates, motion graphics, presets, plugins, stock footage and audio into a creator library. Check software version, required plugins and export rights before selecting a downloadable asset.',
 [
 ['Editable video templates','Choose an After Effects, Premiere Pro or other supported template that matches the exact editor and version.'],
 ['Presets and LUTs','Compare title animations, transitions and color treatments while testing their appearance on actual footage.'],
 ['Footage, music and SFX','Use stock media to fill missing shots or match the timing and tone of an edit.'],
 ['Plugins and additional assets','Verify whether the active account supports requested plugins, graphics or AI voice features before planning a workflow.']
 ],
 'For a product video, choose one intro template compatible with your editor, replace sample media and fonts, then add selected footage and music. Test all missing dependencies in a duplicate timeline first. The vendor offers broad asset types, but access, licensing and downloading rights in a managed seat need separate confirmation.',
 [
 ['Motion designers','Adapt title packs, transitions and animations to real client brand kits.'],
 ['YouTube editors','Speed up recurring intros, lower thirds and end cards in their preferred editor.'],
 ['Agency producers','Choose licensed video and audio assets for multi-format campaigns.'],
 ['Short-form creators','Apply compatible effects and transitions without compromising timing or readability.']
 ],
 [
 ['Define software requirements','Record the editor version, frame size, plugins and footage specifications before searching.'],
 ['Inspect a template preview','Check animation timing and the asset description for dependencies or restricted use.'],
 ['Run a test project','Open a copy, replace text and media, and verify fonts and third-party plugin requirements.'],
 ['Export and review','Check output resolution, audio mix, license scope and file portability.']
 ],
 [
 ['Templates are not standalone editors','Many Motion Array downloads must be opened inside compatible editing software.'],
 ['Licensing and plugin rights are distinct','Availability of a file does not itself grant all commercial rights or required plugin subscriptions.']
 ],
 [
 ['Does Motion Array edit videos for me?','It primarily supplies creator assets and templates. Many files require a separate video editor to customize.'],
 ['Are Premiere Pro and After Effects templates available?','Yes, the vendor lists templates for those applications, but any specific download and version support must be checked.'],
 ['Can I download music and sound effects?','The vendor provides media categories; exact access and download quotas depend on the current managed account.'],
 ['Are plugin and AI voice features included?','Do not assume extra plugin, AI voice or premium editor rights unless the enabled modules are verified.'],
 ['Are all assets commercially licensed via this group buy?','No universal license is established by this listing. Verify the relevant license and the project’s intended usage.']
 ],
 [
 'Confirm Premiere Pro, After Effects and other editor template access plus supported versions.',
 'Check available music, footage, graphics, preset, LUT and plugin categories and download limits.',
 'Verify missing plugin dependencies, licensed use, editorial-only assets and project/client rights.',
 'Ask whether AI voice generation, saved collections and account-level media history are enabled.'
 ],
 [
 ['Choosing an After Effects title package','Open the project requirements and compare the supported application version with your system. Test fonts, expressions and replacement footage on a short composition.'],
 ['Selecting a Premiere Pro transition pack','Confirm project sequence dimensions and the transition’s timing. Apply a single transition in a duplicate project to check for missing effects or black frames.'],
 ['Applying LUTs without crushing detail','Inspect highlights, skin tones and contrast using representative footage. Adjust strength rather than applying a stylized LUT at full intensity to every scene.'],
 ['Customizing a lower-third graphic','Replace placeholder names and colors, ensure text is readable on mobile and check safe areas for subtitles or UI overlays.'],
 ['Mixing music and sound effects','Choose audio that matches the pace of cuts. Reduce music during spoken lines and inspect export for peaks or missing channels.'],
 ['Finding stock footage to fill a shot gap','Match focal length, direction, action and frame rate where possible. Confirm footage permissions before exporting a commercial piece.'],
 ['Checking editor plugin dependencies','Read the asset page for required plugins or installed fonts. Resolve missing dependencies before editing a full timeline.'],
 ['Comparing a personal plan with managed access','A direct vendor account may be preferable for license documentation, team projects, downloaded-asset history and repeatable production quotas.']
 ]
 )
};
