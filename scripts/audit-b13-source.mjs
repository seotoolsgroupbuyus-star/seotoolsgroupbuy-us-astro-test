import {readFileSync,existsSync,readdirSync} from 'node:fs';
import {b13} from '../src/lib/product-b13-priority.js';
const cases=['creator-ai','crunchyroll','deepflush','designsai','doodly'];
const expectedPrice='5', expectedRegular='10', expectedUrl='https://seotoolsgroupbuy.us/contact/';
const template=readFileSync('src/components/BatchProductPage.astro','utf8');
const router=readFileSync('src/pages/[...slug].astro','utf8');
const hero=readFileSync('src/components/BatchProductHero.astro','utf8');
const errors=[];
const assert=(condition,message)=>{if(!condition)errors.push(message)};
assert(template.includes('b13[entry.slug]')&&router.includes('b13[entry.slug]'),'B13 render routing missing');
assert(router.includes('b13Related[entry.slug]'),'Curated related routing missing');
assert(hero.includes('b13PendingOriginalLogo'),'Missing unverified logo guard');
const related={
'creator-ai':['frase','surfer-seo','writerzen','neuronwriter'],
crunchyroll:['chaupal-tv','netflix','prime-video','lynda'],
deepflush:['ahrefs','majestic','serpstat','moz'],
designsai:['canva','freepik','envato-elements','creative-fabrica'],
doodly:['vyond','capcut','pictory','invideo-io']
};
for(const slug of cases){
 const item=b13[slug];
 const record=JSON.parse(readFileSync('content/products/'+slug+'.json','utf8'));
 const prefix=slug+': ';
 assert(!!item,prefix+'module absent');if(!item)continue;
 assert(record.status==='publish'&&record.stockStatus==='instock',prefix+'status changed');
 assert(record.slug===slug,prefix+'slug changed');
 assert(record.price===expectedPrice&&record.salePrice===expectedPrice&&record.regularPrice===expectedRegular,prefix+'pricing changed');
 assert(record.externalUrl===expectedUrl,prefix+'checkout changed');
 assert(record.buttonText===(slug==='deepflush'?'Check Availability':'Order Now'),prefix+'order label changed');
 assert(item.profile.features.length===4&&item.editorial.audiences.length===4&&item.editorial.workflow.length===4&&item.editorial.insights.length===2&&item.editorial.faq.length===5,prefix+'editorial coverage incomplete');
 assert(item.guides.length===8&&item.included.length===4,prefix+'guide coverage incomplete');
 assert(related[slug].length===4&&new Set(related[slug]).size===4,prefix+'related list mismatch');
 if(slug==='creator-ai')assert(/creaitor/i.test(item.profile.description)&&/Article Wizard|SERP Beater/i.test(item.profile.features.flat().join(' ')),prefix+'specific software mapping missing');
 for(const other of related[slug]){
  assert(existsSync('content/products/'+other+'.json'),prefix+'related record missing '+other);
  if(existsSync('content/products/'+other+'.json')){
   const x=JSON.parse(readFileSync('content/products/'+other+'.json','utf8'));
   assert(x.status==='publish'&&x.stockStatus!=='outofstock',prefix+'related unavailable '+other);
  }
 }
 const plainBody=(record.content||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
 const bodyHeadings=[...(record.content||'').matchAll(/<h[2-6][^>]*>([\s\S]*?)<\/h[2-6]>/g)].map(x=>x[1].trim());
 assert(plainBody.split(/\s+/).length>=300,prefix+'legacy CMS body remains thin');
 assert(bodyHeadings.length>=7&&new Set(bodyHeadings.map(h=>h.toLowerCase())).size===bodyHeadings.length,prefix+'duplicate or missing CMS headings');
 assert(record.seoTitle&&record.seoDescription&&record.seoTitle.length<75,prefix+'SEO metadata missing or oversized');
 assert(!/[—–]/.test(plainBody+' '+record.excerpt),prefix+'legacy content punctuation');
 if(slug==='deepflush')assert(!/backlink research requirements|backlink tool access/i.test(record.excerpt+' '+record.shortDescription+' '+record.seoTitle),prefix+'unverified backlink offer remains in snippet');
 if(slug==='deepflush'){
   assert(record.categories.some(c=>c.slug==='seo-tools'),prefix+'historical SEO audit category absent');
   assert(!record.categories.some(c=>/backlink/i.test(c.slug)),prefix+'unsupported backlink classification remains');
   assert(/historical|older/i.test(record.content)&&/seo audit/i.test(record.content.toLowerCase()),prefix+'historical SEO audit context missing');
   assert(/not been independently verified|not established|not confirmed/i.test(item.profile.description),prefix+'current provider disclaimer missing');
   assert(/SEO AUDIT \(UNVERIFIED\)/.test(router),prefix+'unverified public category label missing');
 }
 const text=JSON.stringify(item)+' '+record.content;
 assert(!/[—–]/.test(text),prefix+'unnecessary long punctuation');
 assert(!/\b(?:source archive|competitor zip|research notes|copied from)\b/i.test(text),prefix+'internal process wording');
 assert(!/\b(?:guaranteed ranking|guaranteed unlimited reports|100% uptime|plagiarism.free content)\b/i.test(text),prefix+'unsupported sales claim');
 const headings=item.guides.map(x=>x[0]);
 assert(new Set(headings).size===8,prefix+'repeated guide title');
 const questions=item.editorial.faq.map(x=>x[0]);
 assert(new Set(questions).size===5,prefix+'repeated FAQ question');
 if(['deepflush'].includes(slug))assert(/unverified|not established|not confirmed|requires confirmation|does not identify|not independently verifiable|not been independently verified/i.test(item.profile.description),prefix+'identity warning missing');
 console.log('B13 SOURCE',slug,'audited');
}
console.log('B13 SOURCE RESULT',errors.length?'FAIL':'PASS',errors.length);
for(const error of errors)console.error(error);
if(errors.length)process.exitCode=1;

const streamingCandidates=readdirSync('content/products').filter(n=>n.endsWith('.json')).map(n=>{try{return JSON.parse(readFileSync('content/products/'+n,'utf8'))}catch{return null}}).filter(Boolean).filter(p=>p.status==='publish'&&p.stockStatus!=='outofstock'&&/stream|movie|anime|video|television|entertain|series|watch|netflix|prime|chaupal|crunchy|ott/i.test([p.title,p.excerpt,(p.categories||[]).map(c=>c.name).join(' ')].join(' '))).map(p=>({slug:p.slug,title:p.title,category:(p.categories||[]).map(c=>c.name)}));
console.log('B13 PUBLISHED VIDEO-CONTENT INVENTORY',JSON.stringify(streamingCandidates));
