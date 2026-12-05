const writingSlugs=new Set(['grammarly','wordai','writesonic','copyai','frase','jasper-ai','rytr-me','wordhero','article-forge','prowritingaid','peppertype','closerscopy','wordtune','spinrewriter','quetext','turnitin','jenni-ai','copymatic-ai','smartcopy','article-builder','texta-ai','chatgpt','neuronwriter','aiseo-ai','bramework','copygenius','hyperwrite-ai','katteb-ai','nichess','smodin','stealthwriterai','hixai','youai']);
const creativeSlugs=new Set(['canva','freepik','gamma-ai','invideo-io','pictory','storyblocks','envato-elements','placeit','vecteezy','vyond','motionarray','graphicstock','midjourney','leonardo-ai','capcut','renderforest','prezi','picmonkey','iconscout','lovepik','creative-fabrica','fotojet','pixteller','get-stencil','slidebean','lumen5','picsart','videoblocks']);
const advertisingSlugs=new Set(['spyhero','ad-ecommerce','adspy','bigspy','ecomhunt','adheart-me']);
const amazonResearchSlugs=new Set(['helium-10','jungle-scout','viral-launch','amztrackers']);
const ecommerceResearchSlugs=new Set(['niche-scraper','sellthetrend','findniche','pexda','salehoo']);
const streamingSlugs=new Set(['prime-video','netflix']);
const outreachSlugs=new Set(['buzzstream']);
const landingSlugs=new Set(['unbounce']);
const affiliateSlugs=new Set(['cbengine']);
const indexingSlugs=new Set(['indexification']);
const audioSlugs=new Set(['elevenlabs','murf-ai','lovo-ai','play-ht']);
const learningSlugs=new Set(['udemy','skillshare','coursera','linkedin-learning','scribd']);
const seoSlugs=new Set(['keywordrevealer','spamzilla','exploding-topics','frase','surfer-seo','kwfinder','moz','writerzen','serpstat','spyfu','majestic','similarweb','buzzsumo','answerthepublic','ubersuggest','mangools','seoptimer','seoscout','woorank','keywordtool-io','seranking','seobility','seositecheckup','topicmojo']);

export function productBuyingGuidance(slug,profile){
  const name=profile.name;
  const feature=profile.features.map(x=>x[0]);
  const first=feature[0]||'core features';
  const second=feature[1]||'additional features';
  const third=feature[2]||'reporting';
  let outputCopy;
  if(streamingSlugs.has(slug)) outputCopy='Confirm legal account and household permissions, regional title availability, supported devices, watch history privacy and any download restrictions. The service provider can restrict shared access.';
  else if(outreachSlugs.has(slug)) outputCopy='Do not connect a private email account or upload customer contact records to an unverified shared CRM. Follow applicable outreach and privacy rules.';
  else if(landingSlugs.has(slug)) outputCopy='Do not store real lead data or attach a production domain to a pooled workspace until privacy, publishing and integration permissions are verified.';
  else if(affiliateSlugs.has(slug)) outputCopy='Affiliate popularity and commission indicators are not confirmed conversions or profit. Verify offer quality, program restrictions and real campaign economics.';
  else if(learningSlugs.has(slug)) outputCopy='Confirm course or document availability, personal learner identity, progress history, download rights and certificate eligibility. Shared access does not establish course ownership or verified credentials.';
  else if(amazonResearchSlugs.has(slug)) outputCopy='Use marketplace figures as research estimates. Confirm seller fees, supplier reliability and actual search intent, and do not connect a private Seller Central account without explicit permission.';
  else if(ecommerceResearchSlugs.has(slug)) outputCopy='Product popularity or store spying is not proof of sales. Verify suppliers, shipping, margins, paid-ad rights and any store connection before acting.';
  else if(indexingSlugs.has(slug)) outputCopy='A processed submitted URL does not guarantee Google indexing. Inspect live links, their crawlability and content quality separately.';
  else if(advertisingSlugs.has(slug)) outputCopy='Check data dates, ad-platform coverage, creative rights and original evidence. A displayed advertisement does not establish another advertiser\'s sales or profit.';
  else if(audioSlugs.has(slug)) outputCopy='Review recording permissions, voice consent, audio rights and credit usage before creating or distributing speech outputs.';
  else if(creativeSlugs.has(slug)) outputCopy='Before using assets or exports in client work, inspect licensing terms, edit permissions and the output formats supplied with '+name+'.';
  else if(['quetext','turnitin','smodin','stealthwriterai'].includes(slug)) outputCopy='Treat similarity, rewriting or detection results as aids to review. Examine actual passages and context; scores alone do not prove authorship or misconduct.';
  else if(seoSlugs.has(slug)) outputCopy='Check the report date, geographic scope and data source before acting on '+name+' estimates. Use live search and site evidence to confirm important decisions.';
  else if(writingSlugs.has(slug)) outputCopy='Read generated or rewritten passages in context. Verify factual claims, meaning, citations and publication rights before using the output.';
  else outputCopy='Review results against the original project requirements and verify important claims before using the output.';
  return [
    ['Current tool permissions','Check the following '+name+' functions: '+first+'; '+second+'. Confirm which are enabled, plus any daily, project or credit limits.'],
    ['Account and project privacy','Ask where research, drafts, uploaded files or saved projects appear. Do not use confidential client material until account visibility is understood.'],
    ['Quality and permitted use',outputCopy],
    ['Exports, support and interruptions',creativeSlugs.has(slug)?'Test the file format, export quality, saved-project access and support route before a deadline. Confirm which premium media or editing tools are actually enabled.':learningSlugs.has(slug)?(slug==='scribd'?'Check whether the required document format can be read or downloaded, what reuse rights apply and how access interruptions are handled.':'Check the available course catalog, lesson downloads, progress records, certificate eligibility and how support handles interruptions.'): 'If your workflow depends on '+third+', check its availability, export options and any support path before starting a time-sensitive project.']
  ];
}

export function productComparisonNote(slug,profile){
  const [first,second]=profile.features.map(x=>x[0]);
  const parts=[first,second].filter(Boolean).join(' and ');
  if(streamingSlugs.has(slug))return 'Compare permitted household and device use, country libraries, playback quality, private profiles and download entitlements. A third-party seat is not automatically a lawful personal subscription.';
  if(outreachSlugs.has(slug))return 'Compare prospect research, permitted email integration, private contact records, CRM history and collaboration rights before placing client communications in the account.';
  if(landingSlugs.has(slug))return 'Compare publishing domains, conversion test allowances, lead collection rights, integrations and project privacy in the exact subscription.';
  if(affiliateSlugs.has(slug))return 'Compare ClickBank research history, product filters, saved lists and export allowances. Treat affiliate demand scores as estimates, not earnings proof.';
  if(learningSlugs.has(slug))return 'Compare the exact course or document catalog, learner identity, ownership of progress, certificate eligibility and download rights. Check the two main product functions separately: '+first+'; '+second+'.';
  if(amazonResearchSlugs.has(slug))return 'Compare available Amazon marketplaces, product research tools, request limits, keyword databases and whether seller-account integrations are permitted.';
  if(ecommerceResearchSlugs.has(slug))return 'Compare product sources, store coverage, saved lists, export rights and whether store integrations require a personal account.';
  if(indexingSlugs.has(slug))return 'Compare submission quotas, available discovery methods and processing logs. Neither direct nor shared access can guarantee indexing.';
  if(advertisingSlugs.has(slug))return 'Compare the available ad channels, historical coverage, search filters, saved searches and export rights in the exact official and shared plans.';
  if(audioSlugs.has(slug))return 'Compare voice rights, generation credits, export quality and '+parts+' in the relevant subscription.';
  if(creativeSlugs.has(slug))return 'Compare commercial-use rights, project privacy, file exports and the actual account access. Test these relevant functions separately: '+first+'; '+second+'.';
  if(seoSlugs.has(slug))return 'Compare location settings, project quotas, data refresh and '+parts+' between the official plan and offered shared access.';
  return 'Check whether '+parts+' are available in each plan and whether project history, credits and privacy differ.';
}

export function productStepNotes(slug,profile){
  const f=profile.features[0]?.[0]||profile.usage;
  const second=profile.features[1]?.[0]||'other functions';
  return {
    review:learningSlugs.has(slug)?'For '+profile.name+', confirm the exact course, class or document catalog, current starting price and whether progress or downloads are personal.':'For '+profile.name+', confirm '+f+', '+second+', the displayed price and the shared account permissions before buying.',
    after:learningSlugs.has(slug)?'Once access is active, open a relevant lesson or document, check current permissions and keep independent notes in storage you control.':creativeSlugs.has(slug)?'After access begins, produce a small non-sensitive sample, check export quality and licensing, and store the finished file outside any shared workspace.':'When access is active, test a small '+profile.usage.toLowerCase()+' task, check the available controls and save only nonconfidential project information.'
  };
}

export function productAccessOverview(slug,profile){
  const names=profile.features.slice(0,2).map(f=>f[0].toLowerCase()).join('; ');
  if(streamingSlugs.has(slug))return 'This independent access listing does not prove an official personal streaming subscription. Verify regional title availability, permitted account sharing, device access, household rules and support before payment.';
  if(outreachSlugs.has(slug))return 'This outreach research access is independently supplied. Check prospecting functions and CRM data isolation, and avoid adding private contacts or connecting inboxes until access is authorized.';
  if(landingSlugs.has(slug))return 'This landing-page access is offered independently. Confirm which editor and testing modules are active and whether domains, personal leads and integrations can be handled privately.';
  if(affiliateSlugs.has(slug))return 'This is independent ClickBank offer research access, not an affiliate earnings guarantee. Confirm historical data, export limits, sharing rules and applicable promotion policies.';
  if(learningSlugs.has(slug))return 'This listing provides learning or reading access through an independent seller, not a guaranteed personal enrollment. Review these functions: '+names+'. Confirm exactly which course or catalog is included, how private progress is stored and whether certificates or downloads are available under the learner\'s own identity.';
  if(amazonResearchSlugs.has(slug))return 'This listing provides Amazon research access through an independent seller. Confirm the marketplace, available modules, project limits and whether seller account connections are disabled.';
  if(ecommerceResearchSlugs.has(slug))return 'This independent listing is for ecommerce research access, not a guaranteed private store account. Confirm available product sources, export quotas and any store integration rules.';
  if(indexingSlugs.has(slug))return 'This is indexing-support access supplied independently. Check the current URL processing methods and quotas; search engines decide whether pages appear in results.';
  if(advertisingSlugs.has(slug))return 'This listing provides access arranged by an independent seller. Check these functions: '+names+'. Confirm the ad networks, dates, saved searches and export limits actually enabled, rather than assuming that all advertised modules are included.';
  if(audioSlugs.has(slug))return 'This listing offers access through an independent seller. Check these functions: '+names+'. Confirm permitted voice use, generation credits, storage and export quality before relying on the account for a production project.';
  if(creativeSlugs.has(slug))return 'This listing is for access supplied by an independent seller, not an individual account purchased from the original provider. Before using '+profile.name+' for commercial projects, review these functions: '+names+'. Confirm available assets, export formats and applicable license terms.';
  if(seoSlugs.has(slug))return 'Access is arranged through an independent seller rather than an official individual '+profile.name+' subscription. Review these functions: '+names+'. Confirm the reports actually available and the associated project quotas, geographic coverage, update frequency, exports and saved research. Do not assume the account has every function listed on the original provider site.';
  if(writingSlugs.has(slug))return 'This offer supplies access through an independent seller, not a private individual subscription from the original provider. Before working with '+profile.name+', check these functions: '+names+'. Confirm their usage allowances, shared draft history and account restrictions. Keep confidential documents out of the session unless privacy controls have been verified.';
  return 'This product is offered through an independent access seller rather than an official individual plan. Review these functions: '+names+'. Confirm project limits, privacy controls and account permissions before ordering. Features advertised by the software provider are not necessarily included in the account supplied here.';
}

export function productWhyCards(slug,profile){
  const name=profile.name;
  const one=profile.features[0]?.[0]||'primary tools';
  const two=profile.features[1]?.[0]||'supporting tools';
  const three=profile.features[2]?.[0]||'additional tools';
  return [
    ['Listed price','Review the current '+name+' starting price on this page and confirm the account terms before checkout.'],
    ['Existing purchase path','Use the linked order or support route for '+name+'. Verify what is included instead of relying on a general plan description.'],
    ['Relevant product guidance','Compare '+one+', '+two+' and '+three+' with the work you need to do before choosing access.']
  ];
}
