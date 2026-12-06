import {readFileSync,existsSync} from 'node:fs';
import {b15,b15CopyQuality,b15CardSummary} from '../src/lib/product-b15-priority.js';
const slugs=['fotojet','freshdrop','get-stencil','gpl','graphic-stock'];
const related={fotojet:['canva','picmonkey','freepik','picsart'],freshdrop:['spamzilla','seositecheckup','majestic','ahrefs'],'get-stencil':['canva','fotojet','picmonkey','freepik'],gpl:['envato-elements','canva','freepik','creative-fabrica'],'graphic-stock':['storyblocks','envato-elements','freepik','vecteezy']};
const renderer=readFileSync('src/pages/[...slug].astro','utf8');
const page=readFileSync('src/components/BatchProductPage.astro','utf8');
const hero=readFileSync('src/components/BatchProductHero.astro','utf8');
const shop=readFileSync('src/components/ToolsMarketplace.astro','utf8');
const fail=[];
const check=(condition,message)=>{if(!condition)fail.push(message);};
check(Object.keys(b15).sort().join(',')===slugs.slice().sort().join(','),'B15 must have exactly the five reviewed products');
check(renderer.includes('b15Related[entry.slug]')&&renderer.includes('b15[entry.slug]'),'B15 routing missing');
check(renderer.includes("entry.slug!=='freshdrop'&&entry.slug!=='get-stencil'"),'Retired FreshDrop or Stencil may reach paid shared hero');
check(page.includes("data-b15-version")&&page.includes("b15CopyQuality[entry.slug]"),'B15 shared page markup missing');
check(hero.includes("'fotojet','freshdrop','get-stencil','gpl','graphic-stock'"),'B15 shared compact hero not applied');
check(shop.includes("b15CardSummary[p.slug]"),'B15 shop listing summaries missing');
check(page.includes('id="bp-plans"')&&page.includes('href="/pricing-plans/"'),'approved single-tool versus broader-plan section missing');
check(page.includes('id="bp-compare"')&&page.includes('id="bp-faq"'),'comparison and FAQ design missing');
const planHtml=JSON.parse(readFileSync('content/pages/pricing-plans.json','utf8')).content||'';
check(!/Get\s*Stencil|FreshDrop/i.test(planHtml),'discontinued B15 tools still advertised in plan tool lists');
check(/Fotojet/i.test(planHtml)&&/GPL Themes\/Plugins/i.test(planHtml),'previously approved plan tool labels were lost');
for(const slug of slugs){
 const path='content/products/'+slug+'.json';
 const item=JSON.parse(readFileSync(path,'utf8'));
 const p=b15[slug],pre=slug+': ';
 check(item.slug===slug&&item.status==='publish',pre+'published slug');
 if(slug==='freshdrop'||slug==='get-stencil'){
  check(item.stockStatus==='outofstock',pre+'retirement status breached');
  if(slug==='freshdrop')check(!item.externalUrl&&!item.price&&!item.buttonText,pre+'retired FreshDrop commercial fields modified');
  if(slug==='get-stencil')check(item.price==='5'&&item.externalUrl==='https://seotoolsgroupbuy.us/contact/'&&item.buttonText==='Order Now',pre+'Stencil protected stored fields changed');
 }else{
  check(item.stockStatus==='instock'&&item.price==='5'&&item.salePrice==='5'&&item.regularPrice==='10',pre+'protected price changed');
  check(item.externalUrl==='https://seotoolsgroupbuy.us/contact/'&&item.buttonText==='Order Now',pre+'original order action changed');
 }
 check(item.seoTitle?.length>16&&item.seoTitle.length<=70&&item.seoDescription?.length>=80&&item.seoDescription.length<=170,pre+'SEO metadata length');
 check(p.profile.features.length===4&&p.editorial.audiences.length===4&&p.editorial.workflow.length===4,pre+'four-section parity');
 check(p.editorial.insights.length===2&&p.guides.length===8&&p.editorial.faq.length===5&&p.included.length===4,pre+'guide, FAQ, limits parity');
 check(Object.keys(p.detail).length>=10&&!!b15CopyQuality[slug]&&!!b15CardSummary[slug],pre+'specific detail or shop summary missing');
 const actual=item.content.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
 check(actual.split(/\s+/).length>=320,pre+'CMS content too thin');
 const qs=[...item.content.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/gi)].map(x=>x[1]);
 const matches=p.editorial.faq.map(([q])=>q);
 check(matches.every(q=>qs.includes(q)),pre+'CMS and visible FAQ headings inconsistent');
 const titles=[...p.profile.features,...p.editorial.audiences,...p.editorial.workflow,...p.guides,...p.editorial.faq].map(x=>x[0].toLowerCase());
 check(titles.length===new Set(titles).size,pre+'repeated section titles');
 const prose=[item.content,item.seoTitle,item.seoDescription,item.excerpt,JSON.stringify(p)].join(' ');
 check(!/[—–]/.test(prose),pre+'long dash in copy');
 check(!/competitor zip|source archive|internal source|research notes about source/i.test(prose),pre+'provenance leak');
 check(!/class=["']qb-note["']/.test(item.content),pre+'standalone section note');
 check((related[slug]||[]).length===4&&new Set(related[slug]).size===4,pre+'related links must be four unique records');
 for(const other of related[slug]){
  const otherpath='content/products/'+other+'.json';
  check(existsSync(otherpath),pre+'related page missing '+other);
  if(existsSync(otherpath)){const target=JSON.parse(readFileSync(otherpath,'utf8'));check(target.status==='publish'&&target.stockStatus!=='outofstock',pre+'related tool not in stock '+other);}
 }
 if(slug==='get-stencil'){
  check(/closed|discontinued/i.test(p.profile.description)&&/July 2026/.test(item.content)&&/Namecheap/.test(item.content),pre+'Stencil closure incorrectly presented');
  check(!item.featuredImage||!/SEOPTIMER/i.test(item.featuredImage),pre+'wrong-brand SEOPTIMER image still on Stencil');
  check(/closed|discontinued|shut down/i.test(item.excerpt||'')&&/closed|discontinued|shut down/i.test(item.seoDescription||''),pre+'retirement omitted from SEO copy');
}
 if(slug==='graphic-stock')check(/Storyblocks/.test(p.profile.description)&&/Storyblocks/.test(item.content),pre+'historic Storyblocks identity missing');
 if(slug==='gpl')check(/licens/i.test(p.profile.description)&&/staging/i.test(item.content),pre+'GPL safety requirements missing');
 if(slug==='fotojet')check(/collage/i.test(p.overview)&&/Plus/i.test(item.content),pre+'FotoJet collage or premium limits missing');
 console.log('B15 SOURCE',slug,actual.split(/\s+/).length,'words',p.guides.length,'guides',p.editorial.faq.length,'FAQs',['freshdrop','get-stencil'].includes(slug)?'RETIRED':'PUBLISHED');
}
console.log('B15 SOURCE TOTAL',JSON.stringify({products:slugs.length,issues:fail.length}));
fail.forEach(x=>console.error('B15 SOURCE FAIL',x));
if(fail.length)process.exitCode=1;
