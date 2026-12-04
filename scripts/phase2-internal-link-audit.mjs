import fs from 'node:fs';
import path from 'node:path';

const root=process.cwd(), dist=path.join(root,'dist'), reportDir=path.join(root,'reports');
const base='https://seotoolsgroupbuy.us';
const blocked=new Set(['/cart/','/checkout/','/my-account/','/access-tools/']);
const ignoredPrefixes=['/assets/','/media/','/_astro/'];
const normalize=(input,source='/')=>{
  try{
    const u=new URL(input,base+source);
    if(u.origin!==base || !['http:','https:'].includes(u.protocol))return null;
    let pathname=decodeURI(u.pathname);
    if(!pathname.endsWith('/')&&!/\.[a-z0-9]+$/i.test(pathname))pathname+='/';
    return pathname;
  }catch{return null;}
};
const pages=new Map();
function walk(dir){
  for(const de of fs.readdirSync(dir,{withFileTypes:true})){
    const full=path.join(dir,de.name);
    if(de.isDirectory())walk(full);
    else if(de.name==='index.html'){
      const route='/'+path.relative(dist,path.dirname(full)).split(path.sep).filter(Boolean).join('/')+'/';
      pages.set(route==='//'?'/':route,fs.readFileSync(full,'utf8'));
    }
  }
}
if(!fs.existsSync(dist))throw Error('Missing dist; run npm run build first');
walk(dist);
const sitemapFile=path.join(dist,'sitemap.xml');
const sitemap=fs.existsSync(sitemapFile)?fs.readFileSync(sitemapFile,'utf8'):'';
const indexed=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>normalize(m[1])).filter(Boolean);
const targets=new Set(indexed.filter(p=>!blocked.has(p)));
const anchors=new Map(), inlinks=new Map(), outbound=new Map(), broken=[];
const selfLinks=[];
for(const [source,html] of pages){
  const outgoing=new Set(), entries=[];
  // Generated server-side HTML only: scripts and JS-only links are not counted.
  for(const match of html.matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/gi)){
    const tag=match[0];
    const href=tag.match(/\bhref\s*=\s*["']([^"']*)["']/i)?.[1];
    if(!href)continue;
    const target=normalize(href,source);
    if(!target||ignoredPrefixes.some(x=>target.startsWith(x)))continue;
    const title=match[1].replace(/<[^>]*>/g,' ').replace(/&(?:amp|nbsp);/gi,' ').replace(/\s+/g,' ').trim();
    outgoing.add(target);
    entries.push({target,anchor:title,href});
    if(targets.has(target)){
      // A page linking to itself must not count as a distinct inbound source.
      if(source===target){selfLinks.push({source,target});continue;}
      if(!inlinks.has(target))inlinks.set(target,new Set());
      inlinks.get(target).add(source);
    }else if(!pages.has(target)&&!blocked.has(target)&&!/\.[a-z0-9]+$/i.test(target)){
      broken.push({source,target});
    }
  }
  outbound.set(source,outgoing);
  anchors.set(source,entries);
}
const depth=new Map([['/',0]]), queue=['/'];
while(queue.length){
  const from=queue.shift();
  for(const to of outbound.get(from)||[]){
    if(pages.has(to)&&!depth.has(to)){
      depth.set(to,depth.get(from)+1);
      queue.push(to);
    }
  }
}
const data=[...targets].sort().map(url=>({
  url,
  type:url==='/shop/'?'catalog':url.includes('/category/')?'archive':url==='/pricing-plans/'?'pricing':'page',
  uniqueInlinks:inlinks.get(url)?.size||0,
  crawlDepth:depth.get(url)??null,
  outlinks:outbound.get(url)?.size||0,
  rendered:pages.has(url)
}));
const generic=/^(click here|read more|learn more|view more|more|details|here)$/i;
const genericAnchors=[...anchors].flatMap(([source,list])=>list.filter(x=>generic.test(x.anchor)).map(x=>({source,target:x.target,anchor:x.anchor})));
const money=data.filter(x=>x.type==='catalog'||x.type==='pricing'||(x.url!=='/'&&x.type==='page'&&!x.url.includes('/category/')));
const result={
  generatedAt:new Date().toISOString(),
  methodology:'Production-built static HTML anchors, unique inbound source pages excluding self-links; breadth-first homepage graph; URL directory depth is not crawl depth',
  scope:{renderedHtmlPages:pages.size,sitemapUrls:targets.size},
  summary:{unreachableFromHomepage:data.filter(x=>x.crawlDepth===null).length,zeroInlinks:data.filter(x=>x.uniqueInlinks===0).length,oneInlink:data.filter(x=>x.uniqueInlinks===1).length,moneyDepth4Plus:money.filter(x=>x.crawlDepth>=4).length,missingRenderedPages:data.filter(x=>!x.rendered).length,possibleBrokenLocalRoutes:broken.length,genericAnchors:genericAnchors.length,selfLinksExcludedFromInlinks:selfLinks.length},
  unreachable:data.filter(x=>x.crawlDepth===null),
  lowInlinks:data.filter(x=>x.uniqueInlinks<=1),
  deepMoneyPages:money.filter(x=>x.crawlDepth>=4),
  missingRenderedPages:data.filter(x=>!x.rendered),
  genericAnchors:genericAnchors.slice(0,500),
  selfLinks:selfLinks.slice(0,500),
  possibleBrokenLocalRoutes:broken.slice(0,500),
  pages:data
};
fs.mkdirSync(reportDir,{recursive:true});
const output=path.join(reportDir,'phase2-step4-internal-link-graph.json');
fs.writeFileSync(output,JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({output,scope:result.scope,summary:result.summary},null,2));
console.log('BROKEN_LOCAL_ROUTES',JSON.stringify(result.possibleBrokenLocalRoutes.slice(0,30)));
console.log('MISSING_RENDERED_PAGES',JSON.stringify(result.missingRenderedPages.slice(0,10)));
if(data.some(x=>!x.rendered))process.exitCode=1;
