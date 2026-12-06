import {readdirSync,readFileSync,existsSync,mkdirSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
const ledger=readFileSync('docs/product-audit-master-batch-ledger-2026-12-05.md','utf8');
const hits=[...ledger.matchAll(/^### B(0[1-9]|1[0-4]):/gm)];
const batches=hits.map((h,i)=>{
 const end=i+1<hits.length?hits[i+1].index:ledger.indexOf('\n## ',h.index);
 const section=ledger.slice(h.index,end>h.index?end:undefined);
 const slugs=[...section.matchAll(/^\| \x60([a-z0-9-]+)\x60 \|/gm)].map(x=>x[1]);
 return {name:'B'+h[1],slugs:h[1]==='14'?slugs.slice(0,5):slugs};
});
const unique=[...new Set(batches.flatMap(b=>b.slugs))];
const issues=[];
const tests=[
 ['website-name',/\b(?:seoshope|flikover|seogruopsbuy|groupbuyseotools|gfxtoolz|digitavision|toolcookies|faisalitebtools|seogroupsbuy\.com|seogbtools\.com)\b/gi],
 ['archive-file',/\b[\w.-]+(?:\.zip|\.7z|\.rar)\b/gi],
 ['internal-notes',/\b(?:source archive|source zip|reference zip|competitor zip|copied from (?:the )?source|source website|source site|internal source|scraped (?:from|html)|archived competitor)\b/gi],
 ['source-link',/https?:\/\/(?:www\.)?(?:groupbuyseotools|gfxtoolz|digitavision|toolcookies|flikover|seoshope|faisalitebtools|seogroupsbuy)\.[a-z.]+[^\s"'<>]*/gi]
];
function inspect(path,raw,category){
 const lines=raw.split('\n');
 for(let idx=0;idx<lines.length;idx++){
  for(const [kind,pattern] of tests){
   pattern.lastIndex=0;
   for(const m of lines[idx].matchAll(pattern))issues.push({path,category,kind,line:idx+1,match:m[0],snippet:lines[idx].trim().slice(0,200)});
  }
 }
}
for(const slug of unique){
 const path='content/products/'+slug+'.json';
 if(!existsSync(path)){issues.push({path,category:'missing-product',kind:'missing',line:0});continue}
 const j=JSON.parse(readFileSync(path,'utf8'));
 for(const [key,value] of Object.entries(j))
  if(['content','title','seoTitle','seoDescription','excerpt','shortDescription','featuredAlt'].includes(key)&&typeof value==='string')inspect(path+'#'+key,value,'published-json');
}
const scanDirs=['src/lib','src/components','src/pages','src/layouts'];
function walk(folder){
 if(!existsSync(folder))return;
 for(const ent of readdirSync(folder,{withFileTypes:true})){
  const path=join(folder,ent.name);
  if(ent.isDirectory())walk(path);
  else if(/\.(?:js|mjs|ts|tsx|astro)$/.test(ent.name))inspect(path,readFileSync(path,'utf8'),'site-source');
 }
}
scanDirs.forEach(walk);
const report={batches:batches.map(b=>({batch:b.name,count:b.slugs.length})),productCount:unique.length,filesScanned:scanDirs,issueCount:issues.length,issues};
mkdirSync('reports/b01-b14',{recursive:true});
writeFileSync('reports/b01-b14/source-name-leak-audit.json',JSON.stringify(report,null,2));
console.log('SOURCE_NAME_AUDIT',JSON.stringify({batches:batches.length,productCount:unique.length,issues:issues.length}));
for(const issue of issues)console.log('SOURCE_NAME_LEAK',JSON.stringify(issue));
if(batches.length!==14||unique.length!==70||batches.some(x=>x.slugs.length!==5))process.exitCode=2;
else if(issues.length)process.exitCode=1;
