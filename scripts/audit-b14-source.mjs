import {readFileSync,existsSync} from 'node:fs';
import {b14,b14CardSummary,b14CopyQuality} from '../src/lib/product-b14-priority.js';
const slugs=['dreamart-image-ai','ecomhunt','epidemicsound','exploding-topics','findniche'];
const expectedRelated={
 'dreamart-image-ai':['leonardo-ai','midjourney','canva','freepik'],
 ecomhunt:['findniche','niche-scraper','jungle-scout','viral-launch'],
 epidemicsound:['audio-block','storyblocks','envato-elements','elevenlabs'],
 'exploding-topics':['buzzsumo','similarweb','semrush-group-buy','keywordrevealer'],
 findniche:['ecomhunt','niche-scraper','jungle-scout','adspy']
};
const read=path=>readFileSync(path,'utf8');
const renderer=read('src/pages/[...slug].astro');
const template=read('src/components/BatchProductPage.astro');
const hero=read('src/components/BatchProductHero.astro');
const shop=read('src/components/ToolsMarketplace.astro');
const errors=[];
const check=(valid,message)=>{if(!valid)errors.push(message)};
check(Object.keys(b14).sort().join(',')===slugs.slice().sort().join(','),'exact five B14 records');
check(renderer.includes('b14Related[entry.slug]')&&renderer.includes('b14[entry.slug]'),'router missing');
check(template.includes('data-b14-version')&&template.includes('b14CopyQuality[entry.slug]'),'template missing');
check(shop.includes('b14CardSummary[p.slug]'),'shop summaries missing');
check(hero.includes("'dreamart-image-ai','ecomhunt','epidemicsound','exploding-topics','findniche'"),'hero missing');
for(const slug of slugs){
 const path='content/products/'+slug+'.json',p=JSON.parse(read(path)),record=b14[slug];
 const prefix=slug+': ';
 check(p.slug===slug&&p.status==='publish'&&p.stockStatus==='instock',prefix+'published identity');
 check(p.price==='5'&&p.salePrice==='5'&&p.regularPrice==='10',prefix+'stored price altered');
 check(p.externalUrl==='https://seotoolsgroupbuy.us/contact/'&&p.buttonText==='Order Now',prefix+'original order route altered');
 check(p.seoTitle&&p.seoDescription&&p.seoTitle.length<=68&&p.seoDescription.length<=175,prefix+'metadata missing/too long');
 check(record?.profile?.features.length===4,prefix+'four features');
 check(record?.editorial?.audiences.length===4,prefix+'four audiences');
 check(record?.editorial?.workflow.length===4,prefix+'four workflow steps');
 check(record?.editorial?.insights.length===2,prefix+'two limitations');
 check(record?.editorial?.faq.length===5,prefix+'five FAQs');

 const htmlFaq=String(p.content||'').slice(String(p.content||'').lastIndexOf('<h2>'));
 const sourceFaqHeadings=[...htmlFaq.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/gi)].map(x=>x[1].replace(/<[^>]*>/g,'').trim());
 const moduleFaqHeadings=(record?.editorial?.faq||[]).map(x=>x[0]);
 check(sourceFaqHeadings.length===moduleFaqHeadings.length&&moduleFaqHeadings.every((question,i)=>question===sourceFaqHeadings[i]),prefix+'legacy CMS FAQs differ from visible FAQs');

 check(record?.guides.length===8,prefix+'eight guides');
 check(record?.included.length===4,prefix+'four account checks');
 check(record?.detail&&Object.keys(record.detail).length>=10,prefix+'detailed intros');

 const firstStep=record?.editorial?.workflow?.[0]?.[1]||'';
 check(record?.detail?.howIntro!==firstStep,prefix+'how-to intro duplicates first workflow step');
 const firstFeature=record?.profile?.description||'';
 check(record?.detail?.featureIntro!==firstFeature,prefix+'feature intro duplicates profile description');

 check(!!b14CardSummary[slug]&&!!b14CopyQuality[slug],prefix+'shop/detail descriptions');
 const body=p.content.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
 check(body.split(/\s+/).length>=330,prefix+'CMS body too short');
 check(!/[—–]/.test([p.content,p.excerpt,p.shortDescription,p.seoTitle,p.seoDescription,JSON.stringify(record)].join(' ')),prefix+'long dash punctuation');
 check(!/fake review|testimonial|guaranteed success|guaranteed profit/i.test(body),prefix+'unverified claims');
 const headings=[...p.content.matchAll(/<h[2-6][^>]*>([\s\S]*?)<\/h[2-6]>/gi)].map(x=>x[1].toLowerCase());
 check(headings.length>=12&&new Set(headings).size===headings.length,prefix+'heading repetition');
 const blocks=[...record.profile.features,...record.editorial.audiences,...record.editorial.workflow,...record.guides,...record.editorial.faq];
 check(new Set(blocks.map(x=>x[0].toLowerCase())).size===blocks.length,prefix+'repeated heading across sections');
 check(!/competitor zip|source archive|research notes|internal audit|provider source/i.test([p.content,JSON.stringify(record)].join(' ')),prefix+'internal research leakage');
 const related=expectedRelated[slug];
 check(related.length===4&&new Set(related).size===4,prefix+'related tool count');
 for(const ref of related){
  const target='content/products/'+ref+'.json';
  check(existsSync(target),prefix+'related missing '+ref);
  if(existsSync(target)){const other=JSON.parse(read(target));check(other.status==='publish'&&other.stockStatus!=='outofstock',prefix+'related not live '+ref);}
 }
 if(slug==='findniche'){
  check(/free/i.test(record.overview)&&/free/i.test(p.seoDescription),prefix+'2026 current free service fact missing');
  check(/Classic membership/i.test(record.profile.description)&&/Classic membership/i.test(p.content),prefix+'separate continuing Classic membership not explained');
  check(/Etsy/i.test(record.profile.description)&&/Etsy/i.test(p.content),prefix+'new free Etsy research missing');
  check(/Classic/i.test(record.editorial.faq.map(x=>x.join(' ')).join(' ')),prefix+'Classic rights FAQ missing');
 }
 if(slug==='ecomhunt'){
  check(p.categories.some(c=>c.slug==='ecom-tools')&&!p.categories.some(c=>c.slug==='seo-tools'),prefix+'incorrect SEO category');
  check(/Lucky/.test(JSON.stringify(record.profile.features))&&/Tracker/.test(JSON.stringify(record.profile.features)),prefix+'actual research modules missing');
 }
 if(slug==='exploding-topics')check(/Meta Trends/.test(record.overview)&&/Channel Breakdowns/.test(record.profile.description),prefix+'current trend modules not covered');

 if(slug==='epidemicsound')check(/license/i.test(record.overview)&&/safelist/i.test(p.content),prefix+'music licensing warning missing');
 if(slug==='dreamart-image-ai')check(/unverified|not independently confirmed|not established/i.test(record.profile.description),prefix+'unidentified current provider warning missing');
 console.log('B14 RECORD',slug,record.guides.length,'guides',record.editorial.faq.length,'faqs',body.split(/\s+/).length,'CMS words');
}
console.log('B14 RESULT',errors.length?('FAIL '+errors.length):'PASS 5/5 CMS, modules, four links, protected fields');
for(const e of errors)console.error('B14 FAIL',e);
if(errors.length)process.exitCode=1;
