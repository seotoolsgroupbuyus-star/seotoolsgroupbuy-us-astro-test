import {chromium} from 'playwright';
import {mkdirSync,writeFileSync} from 'node:fs';
import {b13} from '../src/lib/product-b13-priority.js';
const base='https://seotoolsgroupbuy.us';
const slugs=['creator-ai','crunchyroll','deepflush','designsai','doodly'];
const sizes=[['mobile',375,812],['tablet',768,1024],['desktop',1440,900]];
const report={batch:'B13',pages:[],shop:[],failures:[]};
const browser=await chromium.launch({headless:true});
mkdirSync('reports/b13-live',{recursive:true});
const failed=(slug,viewport,message)=>report.failures.push({slug,viewport,message});
for(const slug of slugs){
 for(const [viewport,width,height] of sizes){
  const page=await browser.newPage({viewport:{width,height}});
  const issues=[];
  try{
   const response=await page.goto(base+'/'+slug+'/?quality=b13-20261206-deepflush',{waitUntil:'domcontentloaded',timeout:35000});
   if(!response||response.status()!==200)issues.push('HTTP page unavailable');
   const data=await page.evaluate(()=>({
    h1Count:document.querySelectorAll('h1').length,
    title:document.querySelector('h1')?.textContent?.trim()||'',
    visibleCategory:document.querySelector('#tzt-hero .eyebrow')?.textContent?.trim()||'',
    canonical:document.querySelector('link[rel="canonical"]')?.href||'',
    description:document.querySelector('meta[name="description"]')?.content||'',
    marker:!!document.querySelector('[data-b13-version="b13-content-v1"]'),
    text:document.body.innerText||'',
    imageFailures:[...document.images].filter(x=>x.complete&&!x.naturalWidth).map(x=>x.src),
    missingSvgIds:[...document.querySelectorAll('.qb-page__body svg use')].map(x=>x.getAttribute('href')||x.getAttribute('xlink:href')||'').filter(v=>v.startsWith('#')&&!document.getElementById(v.slice(1))),
    horizontalOverflow:document.documentElement.scrollWidth>window.innerWidth+3,
    sections:[...document.querySelectorAll('.batch-deep-dive__article h3')].map(x=>x.textContent.trim()),
    faqTitles:[...document.querySelectorAll('#bp-faq h3')].map(x=>x.textContent.trim()),
    orderLinks:[...document.querySelectorAll('a')].filter(a=>a.textContent.trim()==='Order Now').map(a=>a.href),
    related:[...document.querySelectorAll('#bp-alternatives a[href]')].map(a=>a.getAttribute('href')),
    schema:[...document.querySelectorAll('script[type="application/ld+json"]')].flatMap(x=>{try{const o=JSON.parse(x.textContent);return (Array.isArray(o)?o:[o]).flatMap(y=>[y,...(y['@graph']||[])])}catch{return[]}})
   }));
   if(data.h1Count!==1)issues.push('H1 count '+data.h1Count);
   if(!data.canonical.endsWith('/'+slug+'/'))issues.push('Incorrect canonical');
   if(!data.description)issues.push('Meta description missing');
   if(!data.marker)issues.push('Current B13 content marker missing');
   if(slug==='deepflush'&&data.visibleCategory!=='SEO AUDIT (UNVERIFIED)')issues.push('Historical SEO audit listing is not clearly marked unverified');
   if(data.imageFailures.length)issues.push('Broken image');
   if(data.missingSvgIds.length)issues.push('Missing SVG symbols: '+[...new Set(data.missingSvgIds)].join(','));
   if(data.horizontalOverflow)issues.push('Unexpected horizontal overflow');
   if(!data.text.includes(b13[slug].profile.tagline))issues.push('New product introduction missing');
   if(data.sections.length!==8)issues.push('Expected 8 deep guides, found '+data.sections.length);
   const faqData=data.schema.filter(x=>x['@type']==='FAQPage').flatMap(x=>x.mainEntity||[]);
   if(faqData.length!==5)issues.push('Expected 5 structured FAQs');
   if(data.faqTitles.length&&data.faqTitles.length!==5)issues.push('Visible FAQ count mismatch');
   for(const [question] of b13[slug].editorial.faq)if(!faqData.some(x=>x.name===question))issues.push('FAQ missing: '+question);
   if(data.related.filter(x=>/^\/[a-z0-9-]+\/$/.test(x)).length<4)issues.push('Four related links not visible');
   if(!data.orderLinks.length)issues.push('Existing order action missing');
   if(!data.text.includes('$5'))issues.push('Original $5 offer not visible');
   if(slug==='deepflush'&&!/not verified|not established|unverified|unconfirmed|not been independently verified|confirm the exact|does not identify/i.test(data.text))issues.push('Unverified identity caution missing');
   if(/source archive|competitor zip|research notes/i.test(data.text))issues.push('Internal editing language in public text');
   await page.screenshot({path:'reports/b13-live/'+slug+'-'+viewport+'.png',fullPage:true});
  }catch(e){issues.push(String(e).slice(0,200))}
  for(const issue of issues)failed(slug,viewport,issue);
  report.pages.push({slug,viewport,status:issues.length?'FAIL':'PASS',issues});
  console.log('B13 LIVE',slug,viewport,issues.length?'FAIL '+issues.join('; '):'PASS');
  await page.close();
 }
}
const shop=await browser.newPage({viewport:{width:1440,height:900}});
try{
 const res=await shop.goto(base+'/shop/',{waitUntil:'domcontentloaded',timeout:35000});
 if(!res||res.status()!==200)failed('shop','desktop','Shop unavailable');
 await shop.waitForSelector('#shop-catalog-search',{timeout:10000});
 for(const slug of slugs){
  await shop.locator('#shop-catalog-search').fill(b13[slug].profile.name);
  await shop.waitForTimeout(300);
  const data=await shop.evaluate(slug=>{
   const cards=[...document.querySelectorAll('[data-static-card]')];
   const matches=cards.filter(card=>card.querySelector('a[href]')?.pathname==='/'+slug+'/');
   const visible=matches.filter(card=>getComputedStyle(card).display!=='none'&&!card.hidden);
   return {links:matches.length,visible:visible.length,cardTotal:cards.length,hasBrief:!!matches[0]?.querySelector('.stgb-related-card__brief'),hasBrand:!!matches[0]?.querySelector('.stgb-related-card__fallback, .stgb-related-card__img'),brandText:matches[0]?.querySelector('.stgb-related-card__fallback')?.textContent?.trim()||'',brandImage:matches[0]?.querySelector('.stgb-related-card__img')?.getAttribute('src')||''};
  },slug);
  report.shop.push({slug,...data});
  if(!data.links||!data.visible){
   failed('shop',slug,'Product missing from filtered catalog: '+JSON.stringify(data));
  }
  if(data.visible&&(!data.hasBrief||!data.hasBrand))failed('shop',slug,'Missing branded card or informative summary: '+JSON.stringify(data));
  if(data.visible&&slug==='crunchyroll'&&!data.brandImage.includes('/product-logos/crunchyroll.svg'))failed('shop',slug,'Original mark not used');
  if(data.visible&&slug!=='crunchyroll'&&!data.brandText)failed('shop',slug,'Unverified initials shown instead of readable brand name');
  console.log('B13 SHOP',slug,data.visible?'PASS':'FAIL',JSON.stringify(data));
 }
 await shop.screenshot({path:'reports/b13-live/shop-desktop.png',fullPage:true});
}catch(e){failed('shop','desktop',String(e).slice(0,200))}
await shop.close();
await browser.close();
writeFileSync('reports/b13-live/report.json',JSON.stringify(report,null,2));
console.log('B13 LIVE RESULT',report.failures.length?'FAIL':'PASS',report.failures.length);
if(report.failures.length)process.exitCode=1;
