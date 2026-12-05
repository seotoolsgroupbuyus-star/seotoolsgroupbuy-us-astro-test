import { chromium } from 'playwright';
import {mkdirSync,writeFileSync} from 'node:fs';

const BASE='https://seotoolsgroupbuy.us';
const slugs=['helium-10','jungle-scout','buzzsumo','vidiq','midjourney'];
const sizes=[{name:'mobile',width:375,height:812},{name:'tablet',width:768,height:1024},{name:'desktop',width:1440,height:900}];
const expectedGuide={
 'helium-10':'Finding an Amazon product niche with Black Box',
 'jungle-scout':'Building a shortlist in Product Database',
 buzzsumo:'Researching an article topic with Content Analyzer',
 vidiq:'Selecting a YouTube topic with search intent',
 midjourney:'Planning a coherent visual mood board'
};
mkdirSync('reports/b05-live',{recursive:true});
const browser=await chromium.launch({headless:true});
const report={checkedAt:new Date().toISOString(),base:BASE,batch:'B05',pages:[],failures:[]};
for(const slug of slugs){
 const p={slug,viewports:[]};
 for(const vp of sizes){
  const page=await browser.newPage({viewport:{width:vp.width,height:vp.height},deviceScaleFactor:1,hasTouch:vp.name==='mobile',isMobile:vp.name==='mobile'});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  try {
   const response=await page.goto(BASE+'/'+slug+'/',{waitUntil:'domcontentloaded',timeout:45000});
   await page.waitForTimeout(850);
   await page.evaluate(async()=>{
     const imgs=[...document.querySelectorAll('img[loading="lazy"]')];
     for(const el of imgs)el.loading='eager';
     await Promise.all(imgs.map(el=>el.decode?.().catch(()=>{})||Promise.resolve()));
   });
   const data=await page.evaluate(()=>({
     title:document.title,
     canonical:document.querySelector('link[rel="canonical"]')?.href||'',
     description:document.querySelector('meta[name="description"]')?.content||'',
     ogImage:document.querySelector('meta[property="og:image"]')?.content||'',
     productSchemaImage:[...document.querySelectorAll('script[type="application/ld+json"]')].flatMap(el=>{try {const j=JSON.parse(el.textContent);return [j,...(j['@graph']||[])].filter(v=>v['@type']==='Product').map(v=>v.image||'')}catch{return []}})[0]||'',
     h1:[...document.querySelectorAll('h1')].map(el=>el.textContent.trim()),
     h2:[...document.querySelectorAll('h2')].map(el=>el.textContent.trim()),
     faqCount:document.querySelectorAll('.qb-faq details').length,
     featureCount:document.querySelectorAll('#bp-features .qb-home-benefit-card').length,
     guideCount:document.querySelectorAll('#bp-expert-guide .batch-deep-dive__article').length,
     related:[...document.querySelectorAll('#bp-alternatives .qb-tool[href]')].map(a=>a.getAttribute('href')),
     images:[...document.images].map(img=>({src:img.getAttribute('src'),alt:img.alt,loaded:img.complete&&img.naturalWidth>0,width:img.naturalWidth,height:img.naturalHeight})),
     seoSchemas:[...document.querySelectorAll('script[type="application/ld+json"]')].map(el=>{try {const j=JSON.parse(el.textContent);return [j['@type'],...(j['@graph']||[]).map(e=>e['@type'])]}catch{return ['INVALID_JSON']}}).flat(),
     overflow:document.documentElement.scrollWidth>document.documentElement.clientWidth+2,
     width:document.documentElement.scrollWidth,
     viewport:document.documentElement.clientWidth,
     text:document.body.innerText,
     hrefs:[...document.querySelectorAll('a[href]')].map(el=>({text:el.innerText.slice(0,60),href:el.href})),
     heroLogo:document.querySelector('.tzt-card-brand-logo')?.getAttribute('src')||null,
     quickFactCount:document.querySelectorAll('.qb-page .qb-facts').length,
     heroPriceCount:document.querySelectorAll('#tzt-hero .tzt-hero-price').length,
     heroPriceText:document.querySelector('#tzt-hero .tzt-hero-price')?.textContent?.trim()||'',
     heroOrderHref:document.querySelector('#tzt-hero .tzt-hero-actions a.btn')?.href||'',
     heroOrderCount:document.querySelectorAll('#tzt-hero .tzt-hero-actions a.btn').length,
     duplicateCardPrice:document.querySelectorAll('#tzt-hero .tzt-card-pricebox').length,
     duplicateCardOrder:document.querySelectorAll('#tzt-hero .tzt-card-button').length,
     howIntro:document.querySelector('#bp-how .qb-section__heading > p')?.textContent?.trim()||'',
     usefulHabit:document.querySelector('#bp-how .qb-tip p')?.textContent?.trim()||'',
     featureIntro:document.querySelector('#bp-features .qb-section__heading > p')?.textContent?.trim()||'',
     duplicateParagraphs:(()=>{
       const c={};
       for(const p of document.querySelectorAll('.qb-page p')){
         const t=(p.textContent||'').trim().replace(/\s+/g,' ');
         if(t.length>=85)c[t]=(c[t]||0)+1;
       }
       return Object.entries(c).filter(([,n])=>n>1).map(([text,n])=>({text,n}));
     })(),
     duplicateFaqs:(()=>{
       const a=[...document.querySelectorAll('.qb-faq summary')].map(el=>el.textContent.toLowerCase().replace(/\s+/g,' ').trim());
       return a.filter((x,i)=>a.indexOf(x)!==i);
     })(),
     missingIcons:[...new Set([...document.querySelectorAll('.qb-page use[href^="#"]')].map(el=>el.getAttribute('href').slice(1)).filter(id=>!document.getElementById(id)))],
     deadJumpLinks:[...document.querySelectorAll('.qb-jump a[href^="#"]')].map(el=>el.getAttribute('href')).filter(href=>!document.getElementById(href.slice(1)))
   }));
   const fail=[];
   if(response?.status()!==200)fail.push('HTTP '+response?.status());
   if(data.h1.length!==1)fail.push('Expected one H1, found '+data.h1.length);
   if(!data.canonical.endsWith('/'+slug+'/'))fail.push('Canonical mismatch '+data.canonical);
   if(!data.description)fail.push('Missing description');
   const expectedBrandImage=BASE+'/assets/images/product-logos/'+slug+'.png';
   if(data.ogImage!==expectedBrandImage)fail.push('Incorrect social image '+data.ogImage+' expected '+expectedBrandImage);
   if(data.productSchemaImage!==expectedBrandImage)fail.push('Incorrect Product JSON-LD image '+data.productSchemaImage);
   const imageResponse=await page.request.get(expectedBrandImage,{timeout:18000});
   if(imageResponse.status()!==200||!String(imageResponse.headers()['content-type']).includes('image/png'))fail.push('Product social PNG unavailable or wrong MIME '+imageResponse.status());
   if(slug==='helium-10'&&!data.text.includes('Magnet into Cerebro'))fail.push('Missing official Helium 10 2026 Cerebro merger update');
   if(slug==='buzzsumo'&&!data.text.includes('Tracing content backlinks'))fail.push('BuzzSumo backlink monitoring guide missing');
   if(slug==='midjourney'&&!data.text.includes('image-to-video'))fail.push('Midjourney image-to-video use case missing');
   if(slug==='vidiq'&&/Placeit-1-5\.jpg/i.test(data.ogImage+data.productSchemaImage))fail.push('Old Placeit featured image leaked into vidIQ metadata');
   const expectedPrice=slug==='midjourney'?10:5;
   if(!new RegExp('\\$\\s*'+expectedPrice+'(?![0-9])').test(data.heroPriceText))fail.push('Incorrect primary price: '+data.heroPriceText+' expected 
   if(data.featureCount!==4)fail.push('Feature count '+data.featureCount);
   if(data.guideCount!==8)fail.push('Guide count '+data.guideCount);
   if(data.faqCount<5)fail.push('FAQ count '+data.faqCount);
   if(data.related.length!==4)fail.push('Related count '+data.related.length);
   if(new Set(data.h2.map(x=>x.toLowerCase())).size!==data.h2.length)fail.push('Duplicate H2 headings');
   if(!data.text.includes(expectedGuide[slug]))fail.push('Missing updated source guide');
   if(data.overflow)fail.push('Horizontal overflow '+data.width+'/'+data.viewport);
   if(data.images.filter(x=>!x.loaded).length)fail.push('Broken images '+data.images.filter(x=>!x.loaded).map(x=>x.src).join(';'));
   if(data.quickFactCount!==0)fail.push('Duplicate quick facts after hero');
   if(data.heroPriceCount!==1||data.heroOrderCount!==1||data.duplicateCardPrice!==0||data.duplicateCardOrder!==0)fail.push('Hero should have exactly one price and purchase CTA: '+[data.heroPriceCount,data.heroOrderCount,data.duplicateCardPrice,data.duplicateCardOrder].join('/'));
   if(!data.howIntro||data.howIntro.includes('Use the tool to support a clearly defined project'))fail.push('Generic How to use');
   if(!data.usefulHabit||data.usefulHabit.includes('Start with a small test, verify the results'))fail.push('Generic useful habit');
   if(!data.featureIntro||data.featureIntro.includes('Explore the tasks this tool can support'))fail.push('Generic feature introduction');
   if(data.duplicateParagraphs.length)fail.push('Repeated full paragraphs '+JSON.stringify(data.duplicateParagraphs).slice(0,300));
   if(data.duplicateFaqs.length)fail.push('Repeated FAQs '+data.duplicateFaqs.join('; '));
   if(data.missingIcons.length)fail.push('Missing SVG icon IDs '+data.missingIcons.join('; '));
   if(data.deadJumpLinks.length)fail.push('Dead section jumps '+data.deadJumpLinks.join('; '));
   if(!data.heroLogo)fail.push('No local hero logo');
   if(!data.heroLogo?.includes('/assets/images/product-logos/'))fail.push('B05 product local brand image missing');
   if(!data.seoSchemas.includes('Product'))fail.push('Missing Product schema');
   if(!data.seoSchemas.includes('BreadcrumbList'))fail.push('Missing BreadcrumbList schema');
   if(!data.seoSchemas.includes('FAQPage'))fail.push('Missing FAQPage schema');
   if(data.seoSchemas.includes('INVALID_JSON'))fail.push('Malformed JSON-LD');
   if(errors.length)fail.push('JS errors '+errors.join(' | '));
   await page.screenshot({path:'reports/b05-live/'+slug+'-'+vp.name+'.png',fullPage:true,animations:'disabled'});
   p.viewports.push({viewport:vp.name,status:response?.status(),h1:data.h1,h2:data.h2,canonical:data.canonical,description:data.description,ogImage:data.ogImage,productSchemaImage:data.productSchemaImage,faqCount:data.faqCount,featureCount:data.featureCount,guideCount:data.guideCount,related:data.related,images:data.images,seoSchemas:data.seoSchemas,overflow:data.overflow,heroLogo:data.heroLogo,quickFactCount:data.quickFactCount,heroPriceCount:data.heroPriceCount,heroPriceText:data.heroPriceText,heroOrderHref:data.heroOrderHref,heroOrderCount:data.heroOrderCount,duplicateCardPrice:data.duplicateCardPrice,duplicateCardOrder:data.duplicateCardOrder,howIntro:data.howIntro,usefulHabit:data.usefulHabit,featureIntro:data.featureIntro,duplicateParagraphs:data.duplicateParagraphs,duplicateFaqs:data.duplicateFaqs,missingIcons:data.missingIcons,deadJumpLinks:data.deadJumpLinks,errors,fail});
   for(const reason of fail)report.failures.push({slug,viewport:vp.name,reason});
   console.log(slug,vp.name,fail.length?'FAIL '+fail.join(' | '):'PASS');
  }catch(err){
   const message=String(err?.message||err);
   p.viewports.push({viewport:vp.name,error:message});
   report.failures.push({slug,viewport:vp.name,reason:message});
   console.log(slug,vp.name,'ERROR',message);
  }finally{await page.close()}
 }
 report.pages.push(p);
}
const shop=await browser.newPage({viewport:{width:1440,height:900}});
try{
 const response=await shop.goto(BASE+'/shop/',{waitUntil:'domcontentloaded',timeout:45000});
 const expected={
   'helium-10':'/assets/images/product-logos/helium-10.svg',
   'jungle-scout':'/assets/images/product-logos/jungle-scout.svg',
   buzzsumo:'/assets/images/product-logos/buzzsumo.svg',
   vidiq:'/assets/images/product-logos/vidiq.svg',
   midjourney:'/assets/images/product-logos/midjourney.svg'
 };
 const originalCount=await shop.locator('.stgb-tools-list-grid .stgb-product-card-item').count();
 const cards=[];
 const terms={'helium-10':'Helium 10','jungle-scout':'Jungle Scout',buzzsumo:'BuzzSumo',vidiq:'vidIQ',midjourney:'Midjourney'};
 for(const [slug,src] of Object.entries(expected)){
   await shop.locator('[data-static-search]').fill(terms[slug]);
   await shop.waitForTimeout(450);
   const item=shop.locator('.stgb-tools-list-grid a[href="/'+slug+'/"]');
   const found=(await item.count())>0;
   const actual=found?await item.first().locator('.stgb-related-card__media img').getAttribute('src'):null;
   const brief=found?(await item.first().locator('.stgb-related-card__brief').textContent().catch(()=>'')):'';
   cards.push({slug,expected:src,actual,brief,found,search:terms[slug],resultCount:await shop.locator('.stgb-tools-list-grid .stgb-product-card-item').count()});
 }
 report.shopCards={status:response?.status(),initialCardCount:originalCount,cards};
 console.log('SHOP_SEARCH_INVENTORY',JSON.stringify(report.shopCards));
 for(const c of cards){
   if(!c.brief||c.brief.trim().length<55)report.failures.push({slug:c.slug,viewport:'shop-search',reason:'Missing meaningful two-line product description'});
   if(!c.found||c.actual!==c.expected)report.failures.push({slug:c.slug,viewport:'shop-search',reason:'Shop search expected '+c.expected+'; found='+c.found+'; saw '+c.actual});
 }
 console.log('Shop card local-logo verification:',cards.map(c=>c.slug+':'+(c.actual===c.expected?'PASS':'FAIL')).join(', '));
}catch(err){report.failures.push({slug:'shop',viewport:'desktop',reason:String(err.message||err)})}
finally{await shop.close()}
await browser.close();
const uniqueFields=['howIntro','usefulHabit','featureIntro'];
for(const field of uniqueFields){
 const sentences=report.pages.map(p=>({slug:p.slug,value:p.viewports.find(v=>v.viewport==='desktop')?.[field]}));
 for(let i=0;i<sentences.length;i++)for(let j=i+1;j<sentences.length;j++){
   if(sentences[i].value&&sentences[i].value===sentences[j].value)
     report.failures.push({slug:sentences[j].slug,viewport:'cross-product',reason:'Identical '+field+' across '+sentences[i].slug+' and '+sentences[j].slug});
 }
}
report.passed=report.failures.length===0;
writeFileSync('reports/b05-live/report.json',JSON.stringify(report,null,2));
console.log('B05 audit:',report.passed?'PASSED':'FAILED',report.failures.length,'issues');
if(!report.passed)process.exitCode=1;
+expectedPrice);
   if(!data.heroOrderHref||data.heroOrderHref==='#')fail.push('Primary Order Now link empty or invalid');
   if(slug==='jungle-scout'&&!data.text.includes('Catalyst seller platform'))fail.push('Jungle Scout Catalyst current-platform context missing');
   if(slug==='vidiq'&&!data.text.includes('AI Coach'))fail.push('vidIQ AI Coach optional feature context missing');
   if(data.featureCount!==4)fail.push('Feature count '+data.featureCount);
   if(data.guideCount!==8)fail.push('Guide count '+data.guideCount);
   if(data.faqCount<5)fail.push('FAQ count '+data.faqCount);
   if(data.related.length!==4)fail.push('Related count '+data.related.length);
   if(new Set(data.h2.map(x=>x.toLowerCase())).size!==data.h2.length)fail.push('Duplicate H2 headings');
   if(!data.text.includes(expectedGuide[slug]))fail.push('Missing updated source guide');
   if(data.overflow)fail.push('Horizontal overflow '+data.width+'/'+data.viewport);
   if(data.images.filter(x=>!x.loaded).length)fail.push('Broken images '+data.images.filter(x=>!x.loaded).map(x=>x.src).join(';'));
   if(data.quickFactCount!==0)fail.push('Duplicate quick facts after hero');
   if(data.heroPriceCount!==1||data.heroOrderCount!==1||data.duplicateCardPrice!==0||data.duplicateCardOrder!==0)fail.push('Hero should have exactly one price and purchase CTA: '+[data.heroPriceCount,data.heroOrderCount,data.duplicateCardPrice,data.duplicateCardOrder].join('/'));
   if(!data.howIntro||data.howIntro.includes('Use the tool to support a clearly defined project'))fail.push('Generic How to use');
   if(!data.usefulHabit||data.usefulHabit.includes('Start with a small test, verify the results'))fail.push('Generic useful habit');
   if(!data.featureIntro||data.featureIntro.includes('Explore the tasks this tool can support'))fail.push('Generic feature introduction');
   if(data.duplicateParagraphs.length)fail.push('Repeated full paragraphs '+JSON.stringify(data.duplicateParagraphs).slice(0,300));
   if(data.duplicateFaqs.length)fail.push('Repeated FAQs '+data.duplicateFaqs.join('; '));
   if(data.missingIcons.length)fail.push('Missing SVG icon IDs '+data.missingIcons.join('; '));
   if(data.deadJumpLinks.length)fail.push('Dead section jumps '+data.deadJumpLinks.join('; '));
   if(!data.heroLogo)fail.push('No local hero logo');
   if(!data.heroLogo?.includes('/assets/images/product-logos/'))fail.push('B05 product local brand image missing');
   if(!data.seoSchemas.includes('Product'))fail.push('Missing Product schema');
   if(!data.seoSchemas.includes('BreadcrumbList'))fail.push('Missing BreadcrumbList schema');
   if(!data.seoSchemas.includes('FAQPage'))fail.push('Missing FAQPage schema');
   if(data.seoSchemas.includes('INVALID_JSON'))fail.push('Malformed JSON-LD');
   if(errors.length)fail.push('JS errors '+errors.join(' | '));
   await page.screenshot({path:'reports/b05-live/'+slug+'-'+vp.name+'.png',fullPage:true,animations:'disabled'});
   p.viewports.push({viewport:vp.name,status:response?.status(),h1:data.h1,h2:data.h2,canonical:data.canonical,description:data.description,ogImage:data.ogImage,productSchemaImage:data.productSchemaImage,faqCount:data.faqCount,featureCount:data.featureCount,guideCount:data.guideCount,related:data.related,images:data.images,seoSchemas:data.seoSchemas,overflow:data.overflow,heroLogo:data.heroLogo,quickFactCount:data.quickFactCount,heroPriceCount:data.heroPriceCount,heroPriceText:data.heroPriceText,heroOrderHref:data.heroOrderHref,heroOrderCount:data.heroOrderCount,duplicateCardPrice:data.duplicateCardPrice,duplicateCardOrder:data.duplicateCardOrder,howIntro:data.howIntro,usefulHabit:data.usefulHabit,featureIntro:data.featureIntro,duplicateParagraphs:data.duplicateParagraphs,duplicateFaqs:data.duplicateFaqs,missingIcons:data.missingIcons,deadJumpLinks:data.deadJumpLinks,errors,fail});
   for(const reason of fail)report.failures.push({slug,viewport:vp.name,reason});
   console.log(slug,vp.name,fail.length?'FAIL '+fail.join(' | '):'PASS');
  }catch(err){
   const message=String(err?.message||err);
   p.viewports.push({viewport:vp.name,error:message});
   report.failures.push({slug,viewport:vp.name,reason:message});
   console.log(slug,vp.name,'ERROR',message);
  }finally{await page.close()}
 }
 report.pages.push(p);
}
const shop=await browser.newPage({viewport:{width:1440,height:900}});
try{
 const response=await shop.goto(BASE+'/shop/',{waitUntil:'domcontentloaded',timeout:45000});
 const expected={
   'helium-10':'/assets/images/product-logos/helium-10.svg',
   'jungle-scout':'/assets/images/product-logos/jungle-scout.svg',
   buzzsumo:'/assets/images/product-logos/buzzsumo.svg',
   vidiq:'/assets/images/product-logos/vidiq.svg',
   midjourney:'/assets/images/product-logos/midjourney.svg'
 };
 const originalCount=await shop.locator('.stgb-tools-list-grid .stgb-product-card-item').count();
 const cards=[];
 const terms={'helium-10':'Helium 10','jungle-scout':'Jungle Scout',buzzsumo:'BuzzSumo',vidiq:'vidIQ',midjourney:'Midjourney'};
 for(const [slug,src] of Object.entries(expected)){
   await shop.locator('[data-static-search]').fill(terms[slug]);
   await shop.waitForTimeout(450);
   const item=shop.locator('.stgb-tools-list-grid a[href="/'+slug+'/"]');
   const found=(await item.count())>0;
   const actual=found?await item.first().locator('.stgb-related-card__media img').getAttribute('src'):null;
   const brief=found?(await item.first().locator('.stgb-related-card__brief').textContent().catch(()=>'')):'';
   cards.push({slug,expected:src,actual,brief,found,search:terms[slug],resultCount:await shop.locator('.stgb-tools-list-grid .stgb-product-card-item').count()});
 }
 report.shopCards={status:response?.status(),initialCardCount:originalCount,cards};
 console.log('SHOP_SEARCH_INVENTORY',JSON.stringify(report.shopCards));
 for(const c of cards){
   if(!c.brief||c.brief.trim().length<55)report.failures.push({slug:c.slug,viewport:'shop-search',reason:'Missing meaningful two-line product description'});
   if(!c.found||c.actual!==c.expected)report.failures.push({slug:c.slug,viewport:'shop-search',reason:'Shop search expected '+c.expected+'; found='+c.found+'; saw '+c.actual});
 }
 console.log('Shop card local-logo verification:',cards.map(c=>c.slug+':'+(c.actual===c.expected?'PASS':'FAIL')).join(', '));
}catch(err){report.failures.push({slug:'shop',viewport:'desktop',reason:String(err.message||err)})}
finally{await shop.close()}
await browser.close();
const uniqueFields=['howIntro','usefulHabit','featureIntro'];
for(const field of uniqueFields){
 const sentences=report.pages.map(p=>({slug:p.slug,value:p.viewports.find(v=>v.viewport==='desktop')?.[field]}));
 for(let i=0;i<sentences.length;i++)for(let j=i+1;j<sentences.length;j++){
   if(sentences[i].value&&sentences[i].value===sentences[j].value)
     report.failures.push({slug:sentences[j].slug,viewport:'cross-product',reason:'Identical '+field+' across '+sentences[i].slug+' and '+sentences[j].slug});
 }
}
report.passed=report.failures.length===0;
writeFileSync('reports/b05-live/report.json',JSON.stringify(report,null,2));
console.log('B05 audit:',report.passed?'PASSED':'FAILED',report.failures.length,'issues');
if(!report.passed)process.exitCode=1;
