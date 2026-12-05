import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';
const base='https://seotoolsgroupbuy.us';
const batchSixteenRoutes=["/ad-ecommerce/","/deepflush/","/graphicstock/","/spyhero/","/youai/","/exploding-topics/","/prezi/","/coursera/","/elevenlabs/","/murf-ai/"];
const routes=['/ahrefs/',...batchSixteenRoutes];
const sizes=[{name:'mobile',width:390,height:844},{name:'small-mobile',width:320,height:720},{name:'desktop',width:1440,height:900}];
mkdirSync('reports/visual-health',{recursive:true});
const browser=await chromium.launch({headless:true});
const results=[];
const contentSnapshots=[];
for(const size of sizes) {
 const page=await browser.newPage({viewport:{width:size.width,height:size.height},deviceScaleFactor:1});
 for(const route of routes) {
  const failures=[],jsErrors=[];
  const onPageError=e=>jsErrors.push(String(e.message||e));
  page.on('pageerror',onPageError);
  let status=0,error=null;
  try {
   const response=await page.goto(base+route,{waitUntil:'domcontentloaded',timeout:30000});
   status=response?.status()||0;
   await page.waitForTimeout(400);
   await page.evaluate(async()=>{
    const delta=Math.max(350,window.innerHeight);
    for(let y=0;y<Math.min(document.documentElement.scrollHeight,50000);y+=delta){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,55))}
    window.scrollTo(0,0);
   });
   await page.waitForTimeout(650);
   const data=await page.evaluate(()=>{
    const vw=document.documentElement.clientWidth,sw=document.documentElement.scrollWidth;
    const imgs=[...document.images].filter(i=>i.currentSrc||i.src).map(i=>({src:i.currentSrc||i.src,alt:i.alt,complete:i.complete,loaded:i.complete&&i.naturalWidth>0,width:i.naturalWidth,visible:!!(i.offsetWidth||i.offsetHeight||i.getClientRects().length)}));
    const overflowing=[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();const cs=getComputedStyle(e);return r.width>15&&r.right>vw+4&&cs.position!=='fixed'&&cs.visibility!=='hidden'}).slice(0,10).map(e=>({tag:e.tagName,cls:String(e.className||'').slice(0,70),right:Math.round(e.getBoundingClientRect().right)}));
    const canonical=document.querySelector('link[rel="canonical"]')?.href||'';
    const jsonLd=[...document.querySelectorAll('script[type="application/ld+json"]')].map(e=>{try{JSON.parse(e.textContent);return true}catch{return false}});
    return {viewport:vw,scrollWidth:sw,overflow:sw>vw+2,overflowing,missingImages:imgs.filter(i=>i.visible&&i.complete&&!i.loaded).slice(0,30),pendingImages:imgs.filter(i=>i.visible&&!i.complete).slice(0,30),imagesChecked:imgs.length,canonical,h1:document.querySelectorAll('h1').length,jsonLdValid:jsonLd.every(Boolean),jsonLdCount:jsonLd.length,hasMainNav:!!document.querySelector('nav'),availabilityDisclosure:!!document.querySelector('.tzt-access-pill')?.textContent?.includes('Check availability')&&!!document.querySelector('.tzt-hero-price')?.textContent?.includes('Listed from'),batchSections:['bp-overview','bp-features','bp-inside','bp-audience','bp-how','bp-limits','bp-access','bp-compare','bp-plans','bp-faq'].filter(id=>!!document.getElementById(id)),orderCta:!!Array.from(document.querySelectorAll('a[href^="https://pay.seotoolsgroupbuy.us"]')).find(a=>a.textContent.trim().includes('Order Now')),relatedCardImageCount:document.querySelectorAll('#bp-alternatives .qb-tool img').length,relatedWordmarkCount:document.querySelectorAll('#bp-alternatives .qb-tool__logo-fallback').length,tables:[...document.querySelectorAll('table')].map(t=>({scrollWidth:t.scrollWidth,containerWidth:t.parentElement?.clientWidth||0})).slice(0,10)};
   });
   if(batchSixteenRoutes.includes(route)&&size.name==='mobile') await page.screenshot({path:'reports/visual-health/'+route.replaceAll('/','_')+'-mobile.png',fullPage:true});
   if(data.overflow) {
    const suspects=await page.evaluate(()=>{
     const vw=document.documentElement.clientWidth;
     return [...document.body.querySelectorAll('*')].map(e=>{
      const r=e.getBoundingClientRect(),cs=getComputedStyle(e);
      if(r.right<=vw+2||r.left>=vw||r.width<4||cs.display==='none'||cs.visibility==='hidden')return null;
      let clipped=false,p=e.parentElement;const ancestors=[];
      while(p&&p!==document.documentElement){
       const style=getComputedStyle(p),box=p.getBoundingClientRect();
       if(/hidden|clip|scroll|auto/.test(style.overflowX)&&box.right<=vw+2){clipped=true;break}
       if(ancestors.length<4)ancestors.push((p.tagName||'')+'.'+String(p.className||'').split(' ')[0]);
       p=p.parentElement;
      }
      if(clipped||cs.position==='fixed'||String(e.className||'').includes('drawer')||String(e.className||'').includes('shimmer'))return null;
      return {tag:e.tagName,cls:String(e.className||'').slice(0,80),id:e.id||'',right:Math.round(r.right),left:Math.round(r.left),width:Math.round(r.width),overflowX:cs.overflowX,position:cs.position,ancestors};
     }).filter(Boolean).sort((a,b)=>b.right-a.right).slice(0,35)
    });
    const detail=await page.evaluate(()=>{
     const vw=document.documentElement.clientWidth;
     const widthOffenders=[...document.querySelectorAll('body *')].map(e=>{
       const box=e.getBoundingClientRect(),cs=getComputedStyle(e),r=Math.round(box.right);
       if(r<vw+2||r>vw+180)return null;
       return {tag:e.tagName,cls:String(e.className||'').slice(0,100),left:Math.round(box.left),right:r,width:Math.round(box.width),position:cs.position,overflow:cs.overflowX,transform:cs.transform.slice(0,100),parent:String(e.parentElement?.className||'').slice(0,70)};
     }).filter(Boolean).slice(0,75);
     const scrollContainers=[document.documentElement,document.body,...document.querySelectorAll('body *')].filter(e=>e.clientWidth>0&&e.scrollWidth>e.clientWidth+30).map(e=>({tag:e.tagName,cls:String(e.className||'').slice(0,80),client:e.clientWidth,scroll:e.scrollWidth,cssOverflow:getComputedStyle(e).overflowX})).slice(0,60);
     return {htmlScroll:document.documentElement.scrollWidth,bodyScroll:document.body.scrollWidth,widthOffenders,scrollContainers};
    });
    console.log('MOBILE_OVERFLOW_DIAGNOSTICS',JSON.stringify({route,size:size.name,...detail}));
    console.log('MOBILE_OVERFLOW_SUSPECTS',JSON.stringify({route,size:size.name,viewport:data.viewport,scrollWidth:data.scrollWidth,suspects}));
   }
   const ahrefsLogo=await page.evaluate(()=>{const img=document.querySelector('.stgb-product-detail__logo-img');if(!img)return null;const style=getComputedStyle(img);return {src:img.currentSrc,objectFit:style.objectFit,objectPosition:style.objectPosition,width:Math.round(img.getBoundingClientRect().width),height:Math.round(img.getBoundingClientRect().height),naturalWidth:img.naturalWidth,naturalHeight:img.naturalHeight,inline:img.getAttribute('style')}});
   if(ahrefsLogo)console.log('AHREFS_LOGO_COMPUTED',JSON.stringify({route,size:size.name,...ahrefsLogo}));
   if(size.name==='desktop'&&batchSixteenRoutes.includes(route))await page.screenshot({path:'reports/visual-health/'+route.replaceAll('/','_')+'-desktop.png',fullPage:false});
   if(size.name==='desktop'&&batchSixteenRoutes.includes(route)){const text=await page.locator('article.batch-product-page').innerText();contentSnapshots.push({route,text});}
   const imageStatus=await page.evaluate(async (imgs)=>Promise.all(imgs.map(async i=>{try{const r=await fetch(i.src,{method:'HEAD',cache:'no-store'});return {src:i.src,status:r.status}}catch(e){return {src:i.src,error:String(e)}}})),data.missingImages);
   results.push({route,size:size.name,status,...data,imageStatus,jsErrors});
  }catch(e){error=String(e.message||e);results.push({route,size:size.name,status,error,jsErrors})}
  page.removeListener('pageerror',onPageError);
  console.log('VISUAL_ROUTE',JSON.stringify({route,size:size.name,status,error,overflow:results.at(-1).overflow,overflowing:results.at(-1).overflowing,images:results.at(-1).imageStatus,jsErrors:jsErrors.length}));
 }
 await page.close();
}
let contactFlow={status:0,whatsapp:false,messenger:false,email:false,error:null};
try{
 const contactPage=await browser.newPage();
 const response=await contactPage.goto(base+'/contact/',{waitUntil:'domcontentloaded',timeout:30000});
 contactFlow.status=response?.status()||0;
 contactFlow.whatsapp=await contactPage.locator('a[href^="https://wa.me/"]').count()>0;
 contactFlow.messenger=await contactPage.locator('a[href^="https://m.me/"]').count()>0;
 contactFlow.email=await contactPage.locator('a[href^="mailto:"]').count()>0;
 await contactPage.close();
}catch(e){contactFlow.error=String(e.message||e)}
console.log('CONTACT_ROUTE_CHECK',JSON.stringify(contactFlow));
await browser.close();
const report={checkedAt:new Date().toISOString(),base,contactFlow,results,summary:{pages:results.length,httpFailures:results.filter(x=>x.status!==200).length,mobileOverflow:results.filter(x=>x.size!=='desktop'&&x.overflow).map(x=>({route:x.route,size:x.size,overflowing:x.overflowing})),missingImages:results.flatMap(x=>(x.missingImages||[]).map(i=>({route:x.route,size:x.size,...i}))),pendingImages:results.flatMap(x=>(x.pendingImages||[]).map(i=>({route:x.route,size:x.size,...i}))),invalidSchema:results.filter(x=>x.jsonLdValid===false).map(x=>({route:x.route,size:x.size})),missingBatchSections:results.filter(x=>batchSixteenRoutes.includes(x.route)&&((x.batchSections||[]).length<10)).map(x=>({route:x.route,size:x.size,found:x.batchSections||[]})),missingOrderCta:results.filter(x=>batchSixteenRoutes.includes(x.route)&&!x.orderCta).map(x=>({route:x.route,size:x.size,status:x.status})),staleDeploymentLabels:results.filter(x=>batchSixteenRoutes.includes(x.route)&&!x.availabilityDisclosure).map(x=>({route:x.route,size:x.size,status:x.status})),badH1:results.filter(x=>batchSixteenRoutes.includes(x.route)&&x.h1!==1).map(x=>({route:x.route,size:x.size,h1:x.h1})),badCanonical:results.filter(x=>batchSixteenRoutes.includes(x.route)&&x.canonical!==base+x.route).map(x=>({route:x.route,size:x.size,canonical:x.canonical})),unexpectedRelatedImages:results.filter(x=>batchSixteenRoutes.includes(x.route)&&x.relatedCardImageCount>0).map(x=>({route:x.route,size:x.size,count:x.relatedCardImageCount})),jsErrors:results.filter(x=>x.jsErrors?.length).map(x=>({route:x.route,size:x.size,errors:x.jsErrors}))}};
writeFileSync('reports/visual-health/report.json',JSON.stringify(report,null,2)+'\n');
writeFileSync('reports/visual-health/content-snapshots.json',JSON.stringify(contentSnapshots,null,2)+'\n');
console.log('VISUAL_HEALTH_SUMMARY',JSON.stringify({pages:report.summary.pages,httpFailures:report.summary.httpFailures,mobileOverflow:report.summary.mobileOverflow.length,missingImages:report.summary.missingImages.length,pendingLazyImages:report.summary.pendingImages.length,missingSections:report.summary.missingBatchSections.length,missingOrderCta:report.summary.missingOrderCta.length,staleDeploymentLabels:report.summary.staleDeploymentLabels.length,badH1:report.summary.badH1.length,badCanonical:report.summary.badCanonical.length,unexpectedRelatedImages:report.summary.unexpectedRelatedImages.length,invalidSchema:report.summary.invalidSchema.length,jsErrors:report.summary.jsErrors.length}));
const fatal=report.summary.httpFailures||report.summary.mobileOverflow.length||report.summary.missingImages.length||report.summary.missingBatchSections.length||report.summary.missingOrderCta.length||report.summary.staleDeploymentLabels.length||report.summary.badH1.length||report.summary.badCanonical.length||report.summary.unexpectedRelatedImages.length||report.summary.invalidSchema.length||report.summary.jsErrors.length||contactFlow.status!==200||!contactFlow.whatsapp||!contactFlow.email;
if(fatal){console.error('VISUAL_HEALTH_AUDIT_FAILED',JSON.stringify({contactFlow,summary:report.summary}));process.exitCode=1;}
