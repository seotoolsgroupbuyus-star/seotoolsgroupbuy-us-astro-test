import {chromium} from 'playwright';
import {mkdirSync,writeFileSync,readFileSync} from 'node:fs';
import {b11} from '../src/lib/product-b11-priority.js';
const base='https://seotoolsgroupbuy.us';
const products=[
 {slug:'capcut',term:'Timeline and keyframes',guide:'Building a 30-second demo',tagline:'Edit short videos with captions, keyframes and practical export controls.',overview:'For a 30-second product demonstration'},
 {slug:'cbengine',term:'Marketplace filters',guide:'Choosing a legitimate niche',tagline:'Compare ClickBank offers using historical rank and gravity research.',overview:'Suppose an affiliate'},
 {slug:'chaupal-tv',term:'Regional movie catalog',guide:'Finding a Punjabi movie',tagline:'Find Punjabi, Haryanvi and Bhojpuri films and series in a regional streaming library.',overview:'If you want to watch a Punjabi'},
 {slug:'claudeai',term:'Writing and analysis',guide:'Debugging a small function',tagline:'Use Claude for writing, document analysis and code review through authorized access.',overview:'For a small programming task'},
 {slug:'closerscopy',term:'Sales frameworks',guide:'Drafting an AIDA message',tagline:'Plan sales messages using copywriting frameworks and a structured editor.',overview:'For a landing page advertising'}
];
const verifiedBrandSlugs=new Set(['capcut','chaupal-tv','closerscopy','claudeai','cbengine']);
const logoMapContent=readFileSync('src/lib/product-logo-assets.js','utf8');
for(const product of products){const count=(logoMapContent.match(new RegExp('\\"'+product.slug+'\\"\\s*:','g'))||[]).length;if(count!==1)throw Error('Duplicate or missing brand asset mapping: '+product.slug+' ('+count+')');}
const expectedRelated={
'capcut':['/invideo-io/','/pictory/','/animoto/','/canva/'],
'cbengine':['/ecomhunt/','/jungle-scout/','/helium-10/','/bigspy/'],
'chaupal-tv':['/crunchyroll/','/netflix/','/storyblocks/','/epidemicsound/'],
'claudeai':['/chatgpt/','/ai-content-labs/','/writesonic/','/frase/'],
'closerscopy':['/copyai/','/writesonic/','/bramework/','/article-forge/']
};
const sizes=[['mobile',375,812],['tablet',768,1024],['desktop',1440,900]];
mkdirSync('reports/b11-live',{recursive:true});
const browser=await chromium.launch({headless:true});
const report={batch:'B11',checkedAt:new Date().toISOString(),views:[],failures:[]};
for(const product of products){
 for(const [device,width,height] of sizes){
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const fail=[];
  try{
   const response=await page.goto(base+'/'+product.slug+'/',{waitUntil:'domcontentloaded',timeout:45000});
   await page.waitForTimeout(650);
   const d=await page.evaluate(()=>({
    pageVersion:document.querySelector('.batch-product-page')?.getAttribute('data-b11-version')||'',
    tagline:document.querySelector('#tzt-hero .tzt-hero-tagline')?.textContent?.trim()||'',
    overview:document.querySelector('#bp-overview .qb-prose')?.textContent?.trim()||'',
    sourceLeak:/(its original description discusses|its product materials discuss|the source material emphasizes|according to the source|copied from competitor)/i.test(document.querySelector('.qb-page')?.innerText||''),
    allFaqSections:document.querySelectorAll('.qb-faq details').length,
    h1:[...document.querySelectorAll('h1')].map(x=>x.textContent.trim()),
    canonical:document.querySelector('link[rel=canonical]')?.href||'',
    description:document.querySelector('meta[name=description]')?.content||'',
    features:document.querySelectorAll('#bp-features .qb-home-benefit-card').length,
    guides:document.querySelectorAll('#bp-expert-guide .batch-deep-dive__article').length,
    guideHeadings:[...document.querySelectorAll('#bp-expert-guide .batch-deep-dive__article h3')].map(x=>x.textContent.trim()),
    faqs:[...document.querySelectorAll('.qb-faq summary')].map(x=>x.textContent.trim()),
    faqSchema:[...document.querySelectorAll('script[type="application/ld+json"]')].flatMap(x=>{try{let y=JSON.parse(x.textContent);return [y,...(y['@graph']||[])].filter(z=>z['@type']==='FAQPage').flatMap(z=>(z.mainEntity||[]).map(q=>q.name))}catch{return []}}),
    schemaTypes:[...document.querySelectorAll('script[type="application/ld+json"]')].flatMap(x=>{try{let y=JSON.parse(x.textContent);return [y,...(y['@graph']||[])].map(z=>z['@type'])}catch{return ['BAD_JSON']}}),
    related:[...document.querySelectorAll('#bp-alternatives a.qb-tool[href]')].map(x=>x.getAttribute('href')),
    text:document.body.innerText,
    buy:document.querySelector('#tzt-hero .tzt-hero-actions a.btn')?.href||'',
    heroPriceCount:document.querySelectorAll('#tzt-hero .tzt-hero-price').length,
    heroOrderCount:document.querySelectorAll('#tzt-hero .tzt-hero-actions a.btn').length,
    heroLogo:document.querySelector('#tzt-hero .tzt-card-brand-logo')?.getAttribute('src')||'',
    brandText:document.querySelector('#tzt-hero .tzt-card-wordmark')?.textContent?.trim()||'',
    duplicateCardPrice:document.querySelectorAll('#tzt-hero .tzt-card-pricebox').length,
    duplicateCardOrder:document.querySelectorAll('#tzt-hero .tzt-card-button').length,
    price:document.querySelector('#tzt-hero .tzt-hero-price')?.textContent||'',
    overflow:document.documentElement.scrollWidth>document.documentElement.clientWidth+2,
    broken:[...document.images].filter(x=>x.complete&&!x.naturalWidth).map(x=>x.src),
    dead:[...document.querySelectorAll('.qb-jump a[href^="#"]')].map(x=>x.getAttribute('href')).filter(x=>!document.getElementById(x.slice(1))),
    missingSVG:[...new Set([...document.querySelectorAll('.qb-page use[href^="#"]')].map(x=>x.getAttribute('href').slice(1)).filter(x=>!document.getElementById(x)))],
    duplicateParagraphs:(()=>{let p=[...document.querySelectorAll('.qb-page p')].map(x=>x.textContent.trim().replace(/\s+/g,' ')).filter(x=>x.length>85);return p.filter((v,i)=>p.indexOf(v)!==i)})()
   }));
   if(response?.status()!==200)fail.push('HTTP '+response?.status());
   if(d.h1.length!==1)fail.push('H1 count '+d.h1.length);
   if(!d.canonical.endsWith('/'+product.slug+'/'))fail.push('Canonical mismatch');
   if(!d.description)fail.push('Missing description');
   if(!d.text.includes(product.term)||!d.text.includes(product.guide))fail.push('B11 specific content not deployed');
   if(d.pageVersion!=='b11-content-v1')fail.push('Current B11 code version not deployed: '+d.pageVersion);
   if(d.tagline!==product.tagline)fail.push('Wrong or stale hero copy: '+d.tagline);
   if(!d.overview.includes(product.overview))fail.push('Wrong or stale overview content');
   if(d.sourceLeak)fail.push('Internal source-process wording visible');
   if(d.allFaqSections!==5)fail.push('Rendered FAQ duplication: '+d.allFaqSections);
   if(verifiedBrandSlugs.has(product.slug)){
    if(d.heroLogo!=='/assets/images/product-logos/'+product.slug+'.png')fail.push('Verified local hero PNG not displayed: '+d.heroLogo);
    const resp=await page.request.get(base+'/assets/images/product-logos/'+product.slug+'.png',{timeout:10000});
    if(resp.status()!==200||!String(resp.headers()['content-type']).includes('image/png'))fail.push('Verified local hero PNG missing');
    else if(!Buffer.from(await resp.body()).equals(readFileSync('public/assets/images/product-logos/'+product.slug+'.png')))fail.push('Deployed logo image bytes differ from local approved PNG');
   }else if(!d.brandText)fail.push('Readable brand wordmark missing');
   if(d.features!==4)fail.push('Feature count '+d.features);
   if(d.guides!==8)fail.push('Guide count '+d.guides);
   if(JSON.stringify(d.guideHeadings)!==JSON.stringify(b11[product.slug].guides.map(g=>g[0])))fail.push('Eight current guide headings not deployed');
   if(d.faqs.length!==5||JSON.stringify(d.faqs)!==JSON.stringify(d.faqSchema))fail.push('FAQ count or JSON-LD mismatch');
   if(JSON.stringify(d.faqs)!==JSON.stringify(b11[product.slug].editorial.faq.map(item=>item[0])))fail.push('FAQ text differs from current B11 module');
   if(!(d.schemaTypes.includes('Product')||d.schemaTypes.includes('WebPage'))||!d.schemaTypes.includes('BreadcrumbList')||!d.schemaTypes.includes('FAQPage'))fail.push('Missing structured data');
   if(d.related.length!==4||JSON.stringify([...d.related].sort())!==JSON.stringify([...expectedRelated[product.slug]].sort()))fail.push('Curated related tools mismatch: '+d.related.join(', '));
   if(d.heroPriceCount!==1||d.heroOrderCount!==1||d.duplicateCardPrice||d.duplicateCardOrder)fail.push('Duplicate hero price or Order Now action');
   if(d.buy!=='https://pay.seotoolsgroupbuy.us/')fail.push('Original public checkout route mismatch: '+d.buy);
   const expectedPrice=product.slug==='claudeai'?10:5;
   if(!d.price.includes('$'+expectedPrice))fail.push('Original price mismatch: '+d.price);
   if(d.overflow)fail.push('Horizontal overflow');
   if(d.broken.length)fail.push('Broken images '+d.broken.join(','));
   
   if(d.dead.length)fail.push('Dead jump links '+d.dead.join(','));
   if(d.missingSVG.length)fail.push('Missing SVG '+d.missingSVG.join(','));
   if(d.duplicateParagraphs.length)fail.push('Repeated paragraphs '+d.duplicateParagraphs.length);
   if(errors.length)fail.push('Browser JS errors '+errors.join(';'));
   await page.screenshot({path:'reports/b11-live/'+product.slug+'-'+device+'.png',fullPage:true,animations:'disabled'});
   report.views.push({slug:product.slug,device,status:response?.status(),version:d.pageVersion,tagline:d.tagline,overview:d.overview.slice(0,140),h1:d.h1,features:d.features,guides:d.guides,faqCount:d.faqs.length,related:d.related,price:d.price,checkout:d.buy,fail});
   for(const message of fail)report.failures.push({slug:product.slug,device,message});
   console.log(product.slug,device,fail.length?'FAIL '+fail.join('; '):'PASS');
  }catch(e){report.failures.push({slug:product.slug,device,message:String(e.message||e)});}
  await page.close();
 }
}
const shop=await browser.newPage({viewport:{width:1440,height:900}});
try{
 const response=await shop.goto(base+'/shop/',{waitUntil:'domcontentloaded',timeout:45000});
 if(response.status()!==200)report.failures.push({slug:'shop',device:'desktop',message:'Shop HTTP '+response.status()});
 report.shopCards=[];
 for(const product of products){
  await shop.locator('[data-static-search]').fill(product.slug.replaceAll('-',' '));
  await shop.waitForTimeout(350);
  const card=shop.locator('.stgb-tools-list-grid a[href="/'+product.slug+'/"]').first();
  const found=await card.count()>0;
  const src=found?await card.locator('.stgb-related-card__media img').getAttribute('src',{timeout:1800}).catch(()=>null):null;
  const brief=found?await card.locator('.stgb-related-card__brief').textContent().catch(()=>''):'';
  const expected='/assets/images/product-logos/'+product.slug+'.png';
  const fail=[];
  if(!found)fail.push('Card not found');
  if(verifiedBrandSlugs.has(product.slug)&&src!==expected)fail.push('Verified shop logo mismatch '+src);
  if(!verifiedBrandSlugs.has(product.slug)){
   const brand=found?await card.locator('.stgb-related-card__fallback').textContent().catch(()=>''):'';
   if(!brand?.trim()||brand.trim().length<6)fail.push('Missing readable brand-name fallback');
  }
  if(!brief||brief.trim().length<50)fail.push('Missing useful card description');
  report.shopCards.push({slug:product.slug,found,src,description:brief,fail});
  for(const message of fail)report.failures.push({slug:product.slug,device:'shop',message});
  console.log('shop',product.slug,fail.length?'FAIL '+fail.join('; '):'PASS');
 }
}catch(e){report.failures.push({slug:'shop',device:'desktop',message:String(e.message||e)})}
finally{await shop.close();}
await browser.close();
report.passed=report.failures.length===0;
writeFileSync('reports/b11-live/report.json',JSON.stringify(report,null,2));
console.log('B11',report.passed?'PASS':'FAIL',report.failures.length);
if(!report.passed)process.exitCode=1;
