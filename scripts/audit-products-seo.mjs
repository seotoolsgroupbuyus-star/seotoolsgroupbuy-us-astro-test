import fs from 'node:fs';
import path from 'node:path';
import {redirects} from '../src/lib/route-fixes.js';

const root=process.cwd();
const groups=['products','pages','posts'];
const records=groups.flatMap(group=>fs.readdirSync(path.join(root,'content',group))
  .filter(f=>f.endsWith('.json')).map(file=>({group,file,entry:JSON.parse(fs.readFileSync(path.join(root,'content',group,file),'utf8'))})));
const products=records.filter(x=>x.group==='products');
const published=records.filter(x=>x.entry.status==='publish');
const slugs=new Set(published.map(x=>x.entry.slug));
const routes=new Set(['','blog','category/seo-tools-blog','sitemap.xml',...slugs]);
const result={counts:{products:products.length,publishedProducts:products.filter(x=>x.entry.status==='publish').length},p0:[],p1:[],review:[],thinProducts:[],htmlCleanup:[]};
const add=(level,code,source,details)=>result[level].push({code,source,details});
const normalize=s=>String(s||'').replace(/<[^>]+>/g,' ').replace(/&(?:amp|nbsp|#\d+);/gi,' ').replace(/\s+/g,' ').trim();
const seenSlugs=new Map(),seenTitles=new Map(),seenDescriptions=new Map();
for(const {group,file,entry:e} of published){
 const source=group+'/'+file,slug=e.slug||'';
 if(seenSlugs.has(slug))add('p0','duplicate-slug',source,'Also used by '+seenSlugs.get(slug));
 else seenSlugs.set(slug,source);
 for(const [field,map] of [['seoTitle',seenTitles],['seoDescription',seenDescriptions]]){
  const v=normalize(e[field]).toLowerCase();
  if(!v){add('p1','missing-'+field,source,'Empty metadata');continue;}
  if(map.has(v))add('p0','duplicate-'+field,source,'Identical to '+map.get(v));
  else map.set(v,source);
 }
 if(group!=='products')continue;
 const html=String(e.content||'');
 const words=normalize(html).split(/\s+/).filter(Boolean).length;
 const junk=html.match(/\sdata-(?:message-[\w-]+|start|end|testid|turn-id)\s*=\s*(?:"[^"]*"|'[^']*')/gi)||[];
 if(junk.length){add('p1','editor-html',source,junk.length+' editor-only attributes');result.htmlCleanup.push(source);}
 if(words<100){result.thinProducts.push({source,words});add('p1','thin-content',source,words+' words');}
 const price=Number(e.salePrice||e.price||'');
 if(Number.isFinite(price)&&price>0&&price<5&&e.slug!=='alexa')
  add('review','price-below-5',source,'Configured '+price+' USD; verify approved pricing before editing');
 if(/\$\s*[0-4](?:\.\d{1,2})?\b/.test(html)&&Number.isFinite(price)&&price>=5)
  add('review','historical-low-price-in-copy',source,'Possible older amount in description; manually confirm context');
 if(!/<h2\b/i.test(html))add('p1','missing-h2',source,'No H2 in product description');
 if(!/faq|frequently asked|questions about/i.test(html))add('p1','faq-review',source,'No recognizable visible FAQ section (heuristic)');
 const questions=[...html.matchAll(/class\s*=\s*["'][^"']*schema-faq-question[^"']*["'][^>]*>([\s\S]*?)<\/strong>/gi)].map(x=>normalize(x[1]).toLowerCase());
 const seen=new Set();for(const q of questions){if(seen.has(q))add('p0','duplicate-faq',source,q);seen.add(q);}
 for(const m of html.matchAll(/href\s*=\s*["']([^"']+)["']/gi)){
  const raw=m[1].replace(/&amp;/g,'&');
  if(/^(?:#|mailto:|tel:|javascript:)/i.test(raw))continue;
  let u;
  try{u=new URL(raw,'https://seotoolsgroupbuy.us');}catch{add('review','invalid-link',source,raw.slice(0,120));continue;}
  if(!/^(?:www\.|app\.)?seotoolsgroupbuy\.us$/i.test(u.hostname))continue;
  const route=decodeURIComponent(u.pathname).replace(/^\/+|\/+$/g,'');
  if(!route||routes.has(route)||redirects[route]||/^(assets|media|wp-content|category|product-category|product-tag|blog|users)\//.test(route))continue;
  add('review','unmatched-internal-link',source,u.pathname);
 }
 const priceRaw=String(e.salePrice||e.price||e.regularPrice||'').trim();
 if(priceRaw&&!Number.isFinite(Number(priceRaw)))add('p0','invalid-product-price',source,'Non-numeric price field');

}
const summary={counts:{...result.counts,thin:result.thinProducts.length,editorMarkup:result.htmlCleanup.length,p0:result.p0.length,p1:result.p1.length,manualReview:result.review.length},p0:result.p0,p1:result.p1,review:result.review,thinProducts:result.thinProducts,htmlCleanup:result.htmlCleanup};
fs.mkdirSync(path.join(root,'audit-output'),{recursive:true});
fs.writeFileSync(path.join(root,'audit-output','products-seo.json'),JSON.stringify(summary,null,2)+'\n');
console.log(JSON.stringify(summary.counts,null,2));
console.log('P1_BY_TYPE',JSON.stringify(Object.fromEntries([...new Set(result.p1.map(x=>x.code))].map(code=>[code,result.p1.filter(x=>x.code===code).length]))));
console.log('REVIEW_BY_TYPE',JSON.stringify(Object.fromEntries([...new Set(result.review.map(x=>x.code))].map(code=>[code,result.review.filter(x=>x.code===code).length]))));
console.log('EDITOR_MARKUP_FILES',JSON.stringify(result.htmlCleanup));
console.log('MISSING_METADATA',JSON.stringify(result.p1.filter(x=>x.code.startsWith('missing-seo'))));
console.log('THIN_CONTENT_FIRST_30',JSON.stringify(result.thinProducts.sort((a,b)=>a.words-b.words).slice(0,30)));
for(const x of result.p0.slice(0,60))console.log('P0',x.code,x.source,x.details);
if(process.argv.includes('--strict')&&result.p0.length)process.exitCode=1;
