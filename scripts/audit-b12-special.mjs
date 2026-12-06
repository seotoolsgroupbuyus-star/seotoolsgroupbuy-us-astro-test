import {chromium} from 'playwright';
import {mkdirSync,writeFileSync} from 'node:fs';
const browser=await chromium.launch({headless:true});
const base='https://seotoolsgroupbuy.us';
const cases=[
{slug:'content-and-writing',kind:'category'},
{slug:'content-samurai',kind:'retired'}
];
const sizes=[['mobile',375,812],['tablet',768,1024],['desktop',1440,900]];
const report={batch:'B12 special records',pages:[],failures:[]};
mkdirSync('reports/b12-special',{recursive:true});
for(const item of cases)for(const [viewport,width,height] of sizes){
 const page=await browser.newPage({viewport:{width,height}});
 const failures=[];
 try{
  const response=await page.goto(base+'/'+item.slug+'/',{waitUntil:'domcontentloaded',timeout:30000});
  if(response.status()!==200)failures.push('HTTP '+response.status());
  const d=await page.evaluate(()=>({
   h1:document.querySelector('h1')?.textContent?.trim()||'',
   h1Count:document.querySelectorAll('h1').length,
   headings:[...document.querySelectorAll('h2,h3')].map(h=>h.textContent.trim()),
   canonical:document.querySelector('link[rel="canonical"]')?.href||'',
   metaDescription:document.querySelector('meta[name="description"]')?.content||'',
   brokenImages:[...document.images].filter(i=>i.complete&&!i.naturalWidth).map(i=>i.src),
   order:[...document.querySelectorAll('a,button')].filter(x=>/^(Order Now|Buy Now)$/i.test(x.textContent.trim())).length,
   browse:[...document.querySelectorAll('a')].filter(x=>x.textContent.includes('Browse writing tools')&&x.getAttribute('href')==='/shop/').length,
   heroPrice:!!document.querySelector('.stgb-product-detail__price-row'),
   sidebarPrice:!!document.querySelector('.stgb-product-detail__sidebar-price'),
   unavailable:document.body.textContent.includes('currently unavailable for purchase'),
   productSchemas:[...document.querySelectorAll('script[type="application/ld+json"]')].flatMap(x=>{try{let v=JSON.parse(x.textContent);return (Array.isArray(v)?v:[v]).flatMap(e=>[e,...(e['@graph']||[])])}catch{return[]}}).filter(x=>x['@type']==='Product').length
  }));
  if(item.slug==='content-and-writing'&&viewport==='mobile')console.log('B12 CATEGORY DIAGNOSTIC',JSON.stringify({url:page.url(),h1:d.h1,order:d.order,browse:d.browse,heroPrice:d.heroPrice,sidebarPrice:d.sidebarPrice,productSchemas:d.productSchemas,links:await page.locator('.stgb-product-detail a').evaluateAll(nodes=>nodes.slice(0,12).map(n=>({label:n.textContent.trim().slice(0,65),href:n.getAttribute('href')})))}));
  if(!d.h1||d.h1Count!==1)failures.push('Missing or duplicate H1');
  if(!d.canonical.endsWith('/'+item.slug+'/'))failures.push('Incorrect canonical');
  if(!d.metaDescription)failures.push('Missing meta description');
  if(d.brokenImages.length)failures.push('Broken images '+d.brokenImages.join(','));
  if(d.order!==0)failures.push('Misleading purchase CTA');
  if(item.kind==='category'){
   if(d.browse<1)failures.push('Category browse CTA missing');
   if(d.heroPrice||d.sidebarPrice)failures.push('Misleading category price displayed');
   if(d.productSchemas)failures.push('Category wrongly emits Product schema');
  }else{
   if(!d.unavailable)failures.push('Retired status message missing');
   if(/group buy|affordable video tools/i.test(d.h1)||!/discontinued|vidnami/i.test(d.h1))failures.push('Retired page H1 still presents an active sale');
   if(d.headings.some(h=>/how to buy content samurai|direct vs group buy access today/i.test(h)))failures.push('Retired content contains purchase-oriented headings');
   if(d.productSchemas)failures.push('Discontinued page still emits Product schema');
   if(d.heroPrice||d.sidebarPrice)failures.push('Retired price displayed');
  }
  await page.screenshot({path:'reports/b12-special/'+item.slug+'-'+viewport+'.png',fullPage:true});
 }catch(e){failures.push(String(e).slice(0,180))}
 report.pages.push({slug:item.slug,viewport,failures});
 for(const message of failures)report.failures.push({slug:item.slug,viewport,message});
 console.log(item.slug,viewport,failures.length?'FAIL '+failures.join('; '):'PASS');
 await page.close();
}
await browser.close();
writeFileSync('reports/b12-special/report.json',JSON.stringify(report,null,2));
console.log('B12 SPECIAL',report.failures.length?'FAIL':'PASS',report.failures.length);
if(report.failures.length)process.exitCode=1;
