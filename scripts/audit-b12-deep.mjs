import {readFileSync,mkdirSync,writeFileSync} from 'node:fs';
import {b12} from '../src/lib/product-b12-priority.js';
const cases=[
{slug:'content-and-writing',kind:'category'},
{slug:'content-samurai',kind:'retired'},
{slug:'copygenius',kind:'active'},
{slug:'copymatic-ai',kind:'active'},
{slug:'coursera',kind:'active'}
];
const report={batch:'B12 deep editorial',checkedAt:new Date().toISOString(),pages:[],failures:[]};
const sourceNames=/\b(?:groupbuyseotools\.org|digitavision\.com|noxtools\.com|toolcookies\.com|source archive|competitor zip)\b/i;
const badClaims=/\b(?:plagiarism.free (?:content|copy) in seconds|guaranteed rankings|unlimited access|100% uptime|instant activation|best writing tool in the world|high.converting copy automatically|every course includes certificates|shared login guarantees certificates)\b/i;
const filler=/\b(?:the modern world is changing rapidly|advanced ai technology makes everything easier|high.quality content in a timely manner is a challenge|this article will explain how)\b/i;
for(const {slug,kind} of cases){
 const record=JSON.parse(readFileSync('content/products/'+slug+'.json','utf8'));
 const errors=[];
 const plain=(record.content||'').replace(/<\/(?:p|h[1-6]|li)>/gi,'\n').replace(/<[^>]+>/g,' ').replace(/&(?:nbsp|mdash|ndash);/g,' ').replace(/&#\d+;/g,' ').replace(/\s+/g,' ').trim();
 const headings=[...(record.content||'').matchAll(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi)].map(x=>x[2].replace(/<[^>]+>/g,' ').trim());
 const paragraphs=[...(record.content||'').matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map(x=>x[1].replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()).filter(x=>x.length>75);
 const normalized=paragraphs.map(x=>x.toLowerCase().replace(/[^a-z0-9 ]/g,'').replace(/\s+/g,' ').trim());
 if(record.status!=='publish')errors.push('Unexpected publish status');
 if(!record.seoTitle||!record.seoDescription)errors.push('SEO metadata missing');
 if(sourceNames.test(plain))errors.push('Competitor or archive attribution leaked');
 if(badClaims.test(plain))errors.push('Unsupported marketing claim in CMS body');
 if(filler.test(plain))errors.push('Generic legacy filler in CMS body');
 if(/[—–]/.test(plain))errors.push('Unnecessary long dash in CMS prose');
 if(/<style\b|style\s*=/i.test(record.content||''))errors.push('Legacy inline styling');
 if(plain.length<1400)errors.push('Legacy CMS explanation too thin');
 if(headings.length<4||new Set(headings.map(h=>h.toLowerCase())).size!==headings.length)errors.push('Missing or duplicated meaningful headings');
 if(new Set(normalized).size!==normalized.length)errors.push('Repeated literal paragraph');
 if((record.excerpt||'').includes('<ul')||(record.excerpt||'').includes('3 Months'))errors.push('Unverified duration price table in excerpt');
 if(kind==='active'){
  if(record.price!=='5'||record.regularPrice!=='10'||record.salePrice!=='5')errors.push('Commercial amount changed');
  if(record.externalUrl!=='https://seotoolsgroupbuy.us/contact/'||record.buttonText!=='Order Now')errors.push('Stored order URL or button changed');
  if(record.stockStatus!=='instock')errors.push('Product unexpectedly not in stock');
  if(record.featuredImage)errors.push('Unverified CMS brand image still attached');
  if(!b12[slug]||b12[slug].guides.length!==8||b12[slug].editorial.faq.length!==5)errors.push('B12 editorial module coverage missing');
 }else if(kind==='category'){
  if(record.price!=='5'||record.regularPrice!=='10'||record.salePrice!=='5')errors.push('Stored category price changed');
  if(record.externalUrl!=='https://seotoolsgroupbuy.us/shop/'||record.buttonText!=='Browse Tools')errors.push('Category browse destination changed');
  if(/how to buy content and writing group buy/i.test(plain))errors.push('Category copy presents universal product purchase');
 }else{
  if(record.stockStatus!=='outofstock'||record.price!==''||record.externalUrl!==''||record.buttonText!=='')errors.push('Retired product erroneously purchasable');
  if(record.featuredImage)errors.push('Unrelated historical image remains');
  if(!/discontinued/i.test(record.title+' '+plain))errors.push('Historical status not clear');
 }
 report.pages.push({slug,kind,status:errors.length?'FAIL':'PASS',bodyWords:plain.split(/\s+/).length,headings:headings.length,paragraphs:paragraphs.length,errors});
 for(const message of errors)report.failures.push({slug,message});
 console.log('B12 DEEP',slug,errors.length?'FAIL: '+errors.join('; '):'PASS');
}
mkdirSync('reports/b12-deep',{recursive:true});
writeFileSync('reports/b12-deep/report.json',JSON.stringify(report,null,2));
console.log('B12 DEEP RESULT',report.failures.length?'FAIL':'PASS',report.failures.length);
if(report.failures.length)process.exitCode=1;
