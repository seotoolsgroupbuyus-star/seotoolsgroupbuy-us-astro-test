import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';
const base='https://seotoolsgroupbuy.us';
const routes=['/','/shop/','/single-tools-list/','/pricing-plans/','/contact/','/tools-status/','/ahrefs/','/semrush-group-buy/','/jasper-ai/','/canva/','/moz/','/envato-elements/','/pictory/','/leonardo-ai/','/mangools/'];
const sizes=[{name:'mobile',width:390,height:844},{name:'small-mobile',width:320,height:720},{name:'desktop',width:1440,height:900}];
mkdirSync('reports/visual-health',{recursive:true});
const browser=await chromium.launch({headless:true});
const results=[];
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
    for(let y=0;y<Math.min(document.documentElement.scrollHeight,12000);y+=delta){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,55))}
    window.scrollTo(0,0);
   });
   await page.waitForTimeout(250);
   const data=await page.evaluate(()=>{
    const vw=document.documentElement.clientWidth,sw=document.documentElement.scrollWidth;
    const imgs=[...document.images].filter(i=>i.currentSrc||i.src).map(i=>({src:i.currentSrc||i.src,alt:i.alt,loaded:i.complete&&i.naturalWidth>0,width:i.naturalWidth,visible:!!(i.offsetWidth||i.offsetHeight||i.getClientRects().length)}));
    const overflowing=[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();const cs=getComputedStyle(e);return r.width>15&&r.right>vw+4&&cs.position!=='fixed'&&cs.visibility!=='hidden'}).slice(0,10).map(e=>({tag:e.tagName,cls:String(e.className||'').slice(0,70),right:Math.round(e.getBoundingClientRect().right)}));
    const canonical=document.querySelector('link[rel="canonical"]')?.href||'';
    const jsonLd=[...document.querySelectorAll('script[type="application/ld+json"]')].map(e=>{try{JSON.parse(e.textContent);return true}catch{return false}});
    return {viewport:vw,scrollWidth:sw,overflow:sw>vw+2,overflowing,missingImages:imgs.filter(i=>!i.loaded&&i.visible).slice(0,30),imagesChecked:imgs.length,canonical,h1:document.querySelectorAll('h1').length,jsonLdValid:jsonLd.every(Boolean),jsonLdCount:jsonLd.length,hasMainNav:!!document.querySelector('nav'),tables:[...document.querySelectorAll('table')].map(t=>({scrollWidth:t.scrollWidth,containerWidth:t.parentElement?.clientWidth||0})).slice(0,10)};
   });
   if(['/', '/shop/','/pricing-plans/','/ahrefs/'].includes(route)&&size.name==='mobile') await page.screenshot({path:'reports/visual-health/'+route.replaceAll('/','_').replace(/^$/,'home')+'-mobile.png',fullPage:true});
   results.push({route,size:size.name,status,...data,jsErrors});
  }catch(e){error=String(e.message||e);results.push({route,size:size.name,status,error,jsErrors})}
  page.removeListener('pageerror',onPageError);
  console.log('VISUAL_ROUTE',JSON.stringify({route,size:size.name,status,error,overflow:results.at(-1).overflow,missingImages:results.at(-1).missingImages?.map(x=>x.src),jsErrors:jsErrors.length}));
 }
 await page.close();
}
await browser.close();
const report={checkedAt:new Date().toISOString(),base,results,summary:{pages:results.length,httpFailures:results.filter(x=>x.status!==200).length,mobileOverflow:results.filter(x=>x.size!=='desktop'&&x.overflow).map(x=>({route:x.route,size:x.size,overflowing:x.overflowing})),missingImages:results.flatMap(x=>(x.missingImages||[]).map(i=>({route:x.route,size:x.size,...i}))),invalidSchema:results.filter(x=>x.jsonLdValid===false).map(x=>({route:x.route,size:x.size})),jsErrors:results.filter(x=>x.jsErrors?.length).map(x=>({route:x.route,size:x.size,errors:x.jsErrors}))}};
writeFileSync('reports/visual-health/report.json',JSON.stringify(report,null,2)+'\n');
console.log('VISUAL_HEALTH_SUMMARY',JSON.stringify({pages:report.summary.pages,httpFailures:report.summary.httpFailures,mobileOverflow:report.summary.mobileOverflow.length,missingImages:report.summary.missingImages.length,invalidSchema:report.summary.invalidSchema.length,jsErrors:report.summary.jsErrors.length}));
