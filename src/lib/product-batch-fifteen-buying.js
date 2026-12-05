export const batchFifteenBuyingChecks={
  "ai-content-labs": {
    "core": "Confirm which models, writing templates and flows are enabled; model-provider API keys may be separately billed.",
    "privacy": "Never add a private AI-provider API key or client manuscript to a pooled account without verified isolation.",
    "rights": "Validate model usage charges, output rights and credit limits before producing commercial content."
  },
  "designsai": {
    "core": "Check current branding, image, video, audio and slide tools; older maker names do not identify present plan rights.",
    "privacy": "Avoid uploading protected brand guidelines, client portraits or unpublished logos into a shared workspace.",
    "rights": "Confirm export resolution, model credits, audio permissions and commercial asset licenses."
  },
  "dreamart-image-ai": {
    "core": "First verify the exact provider, active image generator, supported styles and account credits.",
    "privacy": "Do not submit private photographs, client likenesses or unpublished reference art to an unverified app.",
    "rights": "Confirm image license, generation quota, export formats and commercial rights."
  },
  "nobuna": {
    "core": "Require the actual WordPress theme or plugin catalog, publisher identity and current file versions.",
    "privacy": "Never upload administrator credentials or production backups to a shared download service.",
    "rights": "Verify licensing, secure delivery, developer support, updates and extension compatibility."
  },
  "peppercontent": {
    "core": "Confirm whether access covers content briefs, creator coordination or a current AI assistant; these are not interchangeable.",
    "privacy": "Keep unreleased campaign briefs, private contributors and client analytics out of unverified shared projects.",
    "rights": "Clarify editorial output ownership, revisions, team access and any usage limitations."
  },
  "steven-ai": {
    "core": "Verify which current video application is actually provided and whether script, scenes and export modes work.",
    "privacy": "Do not upload private training scripts, client videos or voice recordings to an unidentified service.",
    "rights": "Check avatar/voice consent, stock assets, render credits and commercial distribution terms."
  },
  "textwizard": {
    "core": "Confirm the genuine writing product and its live editor before assuming any text creation or proofreading tools.",
    "privacy": "Avoid submitting contracts or unpublished manuscripts without provider and workspace verification.",
    "rights": "Check supported editor integrations, text retention, output ownership and request quotas."
  },
  "theoptimizer": {
    "core": "Confirm supported ad networks, rule permissions and reporting; never assume shared access allows production integrations.",
    "privacy": "Do not connect a live ad account, conversion tracker or API credential to a pooled seat.",
    "rights": "Require explicit account-owner permission and spend safeguards before any action that changes bids or budgets."
  },
  "wrytly": {
    "core": "Ask for the active writing and editing modules and current generation quota.",
    "privacy": "Do not upload confidential business material to an unverified writing seat.",
    "rights": "Verify content rights and factual accuracy; no SEO ranking result is guaranteed."
  },
  "onlinetools-ai": {
    "core": "Require the product website, an active login and an exact included-tool list before purchase.",
    "privacy": "Do not upload documents or credentials until the actual provider and data visibility are established.",
    "rights": "Confirm rights, quotas, pricing and activation; an unnamed tools catalog is not evidence of a working subscription."
  }
};
export function batchFifteenBuyingGuidance(slug){
 const v=batchFifteenBuyingChecks[slug];if(!v)return null;
 return [['Included functions',v.core],['Project and account privacy',v.privacy],['Licensing and permissions',v.rights],['Access and support','Ask for an active demonstration, confirm the current listed price, activation method and support for interruptions before paying.']];
}
export function batchFifteenBuyingSteps(slug,profile){
 const v=batchFifteenBuyingChecks[slug];if(!v)return null;
 return {review:'Confirm the listed starting price and exact access conditions for '+profile.name+'. '+v.core,after:'Test a small non-sensitive task. '+v.privacy};
}
export function batchFifteenAccessOverview(slug){
 const v=batchFifteenBuyingChecks[slug];if(!v)return null;
 return 'This independent listing does not establish an official individual subscription. '+v.core+' '+v.privacy;
}
export function batchFifteenComparison(slug){
 const v=batchFifteenBuyingChecks[slug];if(!v)return null;
 return 'An official personal subscription and an independent managed seat may differ in enabled modules, private projects, ownership and support. '+v.rights;
}
