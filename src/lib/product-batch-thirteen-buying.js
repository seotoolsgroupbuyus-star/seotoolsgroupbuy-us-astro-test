export const batchThirteenBuyingChecks={
  "chaupal-tv": {
    "privacy": "Check whether viewing profiles and watch history are shared or visible to other members.",
    "rights": "Confirm household rules, location and device limits. Shared access does not automatically grant authorized separate household viewing.",
    "limits": "Ask whether the exact film, season, playback quality and supported TV app are included."
  },
  "semscoop": {
    "privacy": "Avoid storing confidential client keywords and project notes without a private workspace.",
    "rights": "Check whether SERP analysis, backlink research and rank monitoring modules are included in this account.",
    "limits": "Confirm query quotas, supported countries, data dates and any exports before building client reports."
  },
  "epidemicsound": {
    "privacy": "Do not link personal creator channels or upload unpublished client projects unless account separation is confirmed.",
    "rights": "Downloading a music file does not establish commercial sync or public distribution rights for your channel.",
    "limits": "Confirm sound-effects, stems, downloads, current catalog and licensing eligibility for the actual subscription."
  },
  "authority-labs": {
    "privacy": "Keep confidential client property lists and reporting recipients out of unverified pooled projects.",
    "rights": "Check whether API integrations, scheduled reports, exports and geographic tracking are enabled.",
    "limits": "Confirm keyword volume limits, selected market/device and rank update frequency."
  },
  "animoto": {
    "privacy": "Do not upload private photos, business assets or unpublished client media without checking shared project visibility.",
    "rights": "Confirm the active export license, music rights and watermark conditions for paid commercial projects.",
    "limits": "Check upload size, supported template formats, export resolution and project retention."
  },
  "doodly": {
    "privacy": "Keep unreleased lesson scripts and customer media out of shared projects unless privacy is confirmed.",
    "rights": "Check whether character packs, imported drawings and commercial video exports are licensed in the supplied account.",
    "limits": "Confirm audio upload limits, scene libraries, downloadable format and export quotas."
  },
  "ispionage": {
    "privacy": "Do not expose client ad account credentials or campaign budgets in a shared research workspace.",
    "rights": "Use competitor advertisements as research context, not text or creative you are entitled to reuse.",
    "limits": "Verify current ad-network coverage, search markets, history windows and report exports."
  },
  "lsigraph": {
    "privacy": "Avoid uploading unpublished content or client keyword maps until shared account visibility is confirmed.",
    "rights": "LSIGraph is a legacy brand name. Confirm whether access is to the current SurgeGraph product and which modules are active.",
    "limits": "Verify keyword volume, intent tools, content writer access and actual request limits."
  },
  "marmalead": {
    "privacy": "Do not connect private Etsy shop credentials to an unverified shared account.",
    "rights": "Verify whether Etsy integrations, listing research and seasonal trend tools are enabled.",
    "limits": "Check available keyword searches, supported shop locations and data refresh intervals."
  },
  "selleramp": {
    "privacy": "Do not share Seller Central credentials, sourcing lists or supplier invoices on a pooled seat.",
    "rights": "Marketplace approval and product restrictions must be checked in the actual seller account.",
    "limits": "Confirm supported Amazon marketplaces, browser-extension permissions, lookup quotas and calculator access."
  }
};
export function batchThirteenBuyingGuidance(slug,profile){
 const data=batchThirteenBuyingChecks[slug];
 if(!data)return null;
 return [
  ['Included features and quotas',data.limits],
  ['Privacy and account separation',data.privacy],
  ['Rights and correct use',data.rights],
  ['Help and continuity','Before committing to a deadline, confirm the published price, activation method, current access status, interruption policy and seller support channel.']
 ];
}
export function batchThirteenBuyingSteps(slug,profile){
 const data=batchThirteenBuyingChecks[slug];
 if(!data)return null;
 return {
  review:'Confirm the exact available features and limits of '+profile.name+'. '+data.limits,
  after:'Verify a small non-sensitive example first. '+data.privacy
 };
}
export function batchThirteenComparison(slug){
 const data=batchThirteenBuyingChecks[slug];
 if(!data)return null;
 return 'Direct subscription rights and the features of a managed seat can differ. '+data.rights+' '+data.limits;
}
export function batchThirteenAccessCopy(slug){
 const data=batchThirteenBuyingChecks[slug];
 if(!data)return null;
 return 'This independent access listing does not establish an official individual license. '+data.rights+' '+data.privacy;
}
