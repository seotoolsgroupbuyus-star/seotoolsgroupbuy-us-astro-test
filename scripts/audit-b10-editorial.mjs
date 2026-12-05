import {readFileSync,mkdirSync,writeFileSync} from 'node:fs';
import {b10,b10CardSummary,b10CopyQuality} from '../src/lib/product-b10-priority.js';
const slugs=['bigspy','blaster-online','bramework','brandoverflow','buzzstream'];
const report={batch:'B10',date:new Date().toISOString(),products:[],failures:[]};
const flagged=/\b(?:amazing results|100% uptime|guaranteed rankings|unlimited free access|instantly boost traffic|best seo tool in the world)\b/i;
for(const slug of slugs){
 const p=b10[slug],c=JSON.parse(readFileSync('content/products/'+slug+'.json','utf8'));
 const fail=[];
 if(!p)fail.push('Missing dedicated profile');
 if(!c||c.status!=='publish'||c.stockStatus!=='instock')fail.push('Unexpected product state');
 if(slug==='bigspy'? (c.price!=='10'||c.salePrice!==''||c.regularPrice!=='10') : (c.price!=='5'||c.salePrice!=='5'||c.regularPrice!=='10'))fail.push('Original price changed');
 if(c.buttonText!=='Order Now')fail.push('Original order label changed');
 if(c.externalUrl!=='https://seotoolsgroupbuy.us/contact/')fail.push('Stored order/contact URL changed');
 if(!c.seoTitle||!c.seoDescription)fail.push('Missing SEO metadata');
 if(p){
  const checks={features:p.profile.features,audiences:p.editorial.audiences,workflow:p.editorial.workflow,faq:p.editorial.faq,guides:p.guides,included:p.included};
  for(const [name,value] of Object.entries(checks)){
   if(!Array.isArray(value)||value.length!==(name==='faq'?5:name==='guides'?8:4))fail.push('Wrong '+name+' count');
   if(new Set(value.map(item=>Array.isArray(item)?item[0].toLowerCase().trim():item.toLowerCase().trim())).size!==value.length)fail.push('Repeated '+name+' headings');
  }
  if(!p.overview||p.overview.length<100||!p.profile.description||p.profile.description.length<100)fail.push('Thin product overview');
  if(!p.profile.tagline||!p.profile.usage)fail.push('Missing product facts');
  if(!b10CopyQuality[slug]?.guideIntro||!b10CopyQuality[slug]?.howIntro)fail.push('Missing unique instructions');
  if(!b10CardSummary[slug]||b10CardSummary[slug].length<55)fail.push('Thin marketplace summary');
  const text=JSON.stringify(p);
  if(/[—–]/.test(text))fail.push('Long dash in authored English');
  if(flagged.test(text))fail.push('Unverifiable sales promise');
  if(/\b(?:the source material|its original description|the competitor|reference archive|copy from|the original source)\b/i.test(text))fail.push('Research-language leak');
  if((text.match(/\b(?:first|then|before|after|choose|select|compare|record|open|draft|check|review|inspect|write|verify|confirm)\b/gi)||[]).length<15)fail.push('Insufficient actionable guidance');
  if(p.editorial.faq.some(([question,answer])=>!question.endsWith('?')||answer.length<65))fail.push('FAQ question/answer incomplete');
 }
 report.products.push({slug,status:fail.length?'FAIL':'PASS',errors:fail,faqCount:p?.editorial.faq?.length,guides:p?.guides?.length,features:p?.profile.features?.length,metadataTitle:c.seoTitle});
 for(const message of fail)report.failures.push({slug,message});
 console.log(slug,fail.length?'FAIL '+fail.join('; '):'PASS');
}
mkdirSync('reports/b10-source',{recursive:true});
writeFileSync('reports/b10-source/report.json',JSON.stringify(report,null,2));
console.log('B10 SOURCE',report.failures.length?'FAIL':'PASS',report.failures.length);
if(report.failures.length)process.exitCode=1;
