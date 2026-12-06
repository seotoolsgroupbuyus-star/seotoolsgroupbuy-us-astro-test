import {chromium} from 'playwright';
import {mkdirSync,writeFileSync} from 'node:fs';
const base='https://seotoolsgroupbuy.us';
const entries=[
 ['B01','quillbot'],['B01','moz'],['B01','ubersuggest'],['B01','kwfinder'],['B01','majestic'],
 ['B02','serpstat'],['B02','spyfu'],['B02','similarweb'],['B02','surfer-seo'],['B02','seranking']
];
const sizes=[['mobile',375,812],['tablet',768,1024],['desktop',1440,900]];
const run={tested:[],failures:[],shop:[]};
mkdirSync('reports/cross-batch/b01-b02-live',{recursive:true});
const browser=await chromium.launch({headless:true});
for(const [batch,slug] of entries){
 for(const [size,width,height] of sizes){
  const page=await browser.newPage({viewport:{width,height}});
  const issues=[];
  try{
   const response=await page.goto(base+'/'+slug+'/?cross-audit=b01-b02-20261206-faq-fix',{waitUntil:'domcontentloaded',timeout:35000});
   if(!response||response.status()!==200)issues.push('Response '+(response?.status()||'none'));
   const data=await page.evaluate(()=>({
    h1:[...document.querySelectorAll('h1')].map(e=>e.textContent.trim()),
    h2:[...document.querySelectorAll('h2')].map(e=>e.textContent.trim()),
    title:document.title,
    meta:document.querySelector('meta[name="description"]')?.content||'',
    canonical:document.querySelector('link[rel="canonical"]')?.href||'',
    images:[...document.querySelectorAll('img')].filter(e=>e.complete&&!e.naturalWidth).map(e=>e.src),
    width:document.documentElement.scrollWidth,
    inner:innerWidth,
    body:document.body.innerText,
    order:[...document.querySelectorAll('a[href]')].filter(a=>/order now|buy now|check availability/i.test(a.textContent||'')).map(a=>a.href),
    symbols:[...document.querySelectorAll('svg use')].map(e=>e.getAttribute('href')||'').filter(x=>x.startsWith('#')&&!document.getElementById(x.slice(1))),
    faq:[...document.querySelectorAll('script[type="application/ld+json"]')].flatMap(x=>{try{const parsed=JSON.parse(x.textContent);const nodes=Array.isArray(parsed)?parsed:[parsed];return nodes.flatMap(node=>[node,...(node['@graph']||[])])}catch{return[]}}).filter(x=>x['@type']==='FAQPage').flatMap(x=>x.mainEntity||[]).length,
    links:[...document.querySelectorAll('a[href^="/"]')].map(x=>x.getAttribute('href')).filter(x=>x!=='/')
   }));
   if(data.h1.length!==1)issues.push('H1 '+data.h1.length);
   if(!data.canonical.endsWith('/'+slug+'/'))issues.push('Canonical mismatch');
   if(!data.meta)issues.push('Missing description');
   if(data.images.length)issues.push('Broken images: '+data.images.slice(0,3));
   if(data.width>data.inner+4)issues.push('Horizontal overflow '+data.width+' vs '+data.inner);
   if(data.symbols.length)issues.push('Missing SVG symbols '+data.symbols.slice(0,5));
   if(!data.order.length)issues.push('No displayed ordering link');
   if(data.faq<4)issues.push('FAQ schema coverage '+data.faq);
   if(/(?:source archive|competitor zip|internal audit)/i.test(data.body))issues.push('Internal editing notes in public page');
   const title=data.h1[0]||'';
   if(slug==='serpstat'&&/\$5\b/.test(title+' '+data.meta))issues.push('Outdated Serpstat $5 claim');
   if(slug==='serpstat'){
    const overview=data.body.split('What is Serpstat Group Buy?')[1]?.split('Serpstat features and workflows')[0]||'';
    if(!/Serpstat combines several SEO research tasks/.test(overview))issues.push('Serpstat-specific overview missing');
    if(/Majestic is a backlink research platform|Trust Flow, Citation Flow and Topical Trust Flow/.test(overview))issues.push('Majestic overview leaked into Serpstat page');
   }
   await page.screenshot({path:'reports/cross-batch/b01-b02-live/'+slug+'-'+size+'.png',fullPage:true});
  }catch(e){issues.push(String(e).slice(0,250))}
  if(issues.length)run.failures.push({batch,slug,size,issues});
  run.tested.push({batch,slug,size,result:issues.length?'FAIL':'PASS',issues});
  console.log('CROSSBATCH_LIVE',batch,slug,size,issues.length?'FAIL '+issues.join('; '):'PASS');
  await page.close();
 }
}
const shop=await browser.newPage({viewport:{width:1440,height:900}});
try{
 const response=await shop.goto(base+'/shop/',{waitUntil:'domcontentloaded',timeout:35000});
 if(response?.status()!==200)run.failures.push({slug:'shop',issues:['Response '+response?.status()]});
 for(const [batch,slug]of entries){
  await shop.locator('#shop-catalog-search').fill(slug.replaceAll('-',' '));
  await shop.waitForTimeout(220);
  const data=await shop.evaluate(slug=>{
   const cards=[...document.querySelectorAll('[data-static-card]')];
   const matches=cards.filter(e=>e.querySelector('a[href]')?.pathname==='/'+slug+'/');
   return {found:matches.length,visible:matches.filter(e=>!e.hidden&&getComputedStyle(e).display!=='none').length};
  },slug);
  if(!data.visible)run.failures.push({batch,slug,size:'shop',issues:['Missing visible search card']});
  run.shop.push({batch,slug,...data});
 }
}catch(e){run.failures.push({slug:'shop',issues:[String(e).slice(0,200)]})}
await shop.close();await browser.close();
writeFileSync('reports/cross-batch/b01-b02-live/report.json',JSON.stringify(run,null,2));
console.log('CROSSBATCH_LIVE_SUMMARY',JSON.stringify({views:run.tested.length,passes:run.tested.filter(x=>x.result==='PASS').length,shop:run.shop.length,failures:run.failures.length}));
if(run.failures.length)process.exitCode=1;
