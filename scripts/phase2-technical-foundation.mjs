import fs from 'node:fs';
import path from 'node:path';
const BASE='https://seotoolsgroupbuy.us';
const root=process.cwd(),dist=path.join(root,'dist');
const walk=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);
const htmlFiles=walk(dist).filter(x=>x.endsWith('.html'));
const redirects=fs.readFileSync(path.join(dist,'_redirects'),'utf8').split(/\r?\n/).map(x=>x.trim()).filter(x=>/^\/.+\s+\/.+\s+301$/.test(x)).map(x=>{const [from,to]=x.split(/\s+/);return {from,to}});
const rm=new Map(redirects.map(x=>[x.from,x.to]));
const redirectChains=[];
for(const rule of redirects){
 let current=rule.to,hops=[rule.from,rule.to],visited=new Set([rule.from]);
 while(rm.has(current)&&hops.length<12&&!visited.has(current)){visited.add(current);current=rm.get(current);hops.push(current)}
 if(hops.length>2||visited.has(current))redirectChains.push({from:rule.from,hops,loop:visited.has(current)});
}
const linkProblems=[],metaProblems=[],schemaTypes={},breadcrumbPages=[],pages=[];
const routes=new Set(htmlFiles.map(x=>x===path.join(dist,'index.html')?'/':'/'+path.relative(dist,path.dirname(x)).split(path.sep).join('/')+'/'));
const sitemap=fs.readFileSync(path.join(dist,'sitemap.xml'),'utf8');
const listed=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>x[1]);
for(const file of htmlFiles){
 const route=file===path.join(dist,'index.html')?'/':'/'+path.relative(dist,path.dirname(file)).split(path.sep).join('/')+'/';
 const h=fs.readFileSync(file,'utf8');
 const canonical=h.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1]||null;
 const robots=h.match(/<meta\s+name="robots"\s+content="([^"]+)"/i)?.[1]||null;
 const h1=(h.match(/<h1\b/gi)||[]).length;
 const schemas=[...h.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map(x=>{try{return JSON.parse(x[1])}catch{return null}});
 const types=schemas.flatMap(x=>x?Array.isArray(x)?x.map(y=>y['@type']):[x['@type']]:[]);
 types.forEach(t=>{const k=String(t||'unknown');schemaTypes[k]=(schemaTypes[k]||0)+1});
 if(types.includes('BreadcrumbList')){
  breadcrumbPages.push(route);
  const bread=schemas.find(x=>x?.['@type']==='BreadcrumbList');
  const items=bread?.itemListElement||[];
  const nav=h.includes('aria-label="Breadcrumb"');
  const expectedLast=BASE+route;
  if(!nav||items.length!==3||items[0]?.item!==BASE+'/'||items.at(-1)?.item!==expectedLast)
   metaProblems.push({route,kind:'breadcrumb-ui-schema-mismatch',nav,count:items.length,last:items.at(-1)?.item});
 }
 const indexable=!robots?.includes('noindex');
 if(indexable&&canonical!==BASE+route)metaProblems.push({route,kind:'canonical',canonical});
 if(indexable&&h1!==1)metaProblems.push({route,kind:'h1-count',count:h1});
 if(indexable&&!listed.includes(BASE+route))metaProblems.push({route,kind:'not-in-sitemap'});
 pages.push({route,indexable,canonical,h1,types});
 for(const m of h.matchAll(/<a\b[^>]*\bhref=["']([^"'#?]+)(?:\?[^"']*)?["']/gi)){
  const href=m[1];
  if(!href.startsWith('/')||href.startsWith('//')||href==='/')continue;
  if(/\.[a-z0-9]{2,5}$/i.test(href))continue;
  if(!routes.has(href)&&!rm.has(href)&&!routes.has(href+'/'))linkProblems.push({source:route,target:href});
 }
}
const noindex=pages.filter(p=>!p.indexable).map(p=>p.route);
const duplicates=[...new Set(listed.filter((url,i)=>listed.indexOf(url)!==i))];
const report={at:new Date().toISOString(),htmlPages:htmlFiles.length,sitemapUrls:listed.length,redirectRules:redirects.length,redirectChains,duplicateSitemap:duplicates,metaProblems,brokenInternalLinkCandidates:linkProblems.slice(0,100),brokenInternalLinkCount:linkProblems.length,schemaTypes,breadcrumbPageCount:breadcrumbPages.length,noindex,notes:['Static HTML check; does not establish Google Search Console indexing status or measured LCP/INP/CLS','Internal links may be intentional external payment paths or dynamic routes; investigate candidates before changes']};
fs.mkdirSync('reports',{recursive:true});fs.writeFileSync('reports/phase2-step1-technical.json',JSON.stringify(report,null,2)+'\n');
console.log('PHASE2_STEP1_SUMMARY='+JSON.stringify({htmlPages:report.htmlPages,sitemapUrls:report.sitemapUrls,redirectRules:report.redirectRules,redirectChains:report.redirectChains.length,duplicateSitemap:duplicates.length,metaProblems:metaProblems.length,brokenInternalLinkCandidates:linkProblems.length,breadcrumbPageCount:report.breadcrumbPageCount,noindexCount:noindex.length,schemaTypes}));
console.log('PHASE2_STEP1_SAMPLES='+JSON.stringify({redirectChains:redirectChains.slice(0,10),metaProblems:metaProblems.slice(0,18),linkProblems:linkProblems.slice(0,20),noindex:noindex.slice(0,18)}));
