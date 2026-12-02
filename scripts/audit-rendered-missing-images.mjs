import fs from 'node:fs';
import path from 'node:path';
const ROOT=process.cwd();
const DIST=path.join(ROOT,'dist');
const PUBLIC=path.join(ROOT,'public');
const BASE='https://seotoolsgroupbuy.us';
const walk=dir=>fs.existsSync(dir)?fs.readdirSync(dir,{withFileTypes:true}).flatMap(f=>{const p=path.join(dir,f.name);return f.isDirectory()?walk(p):[p]}):[];
const html=walk(DIST).filter(p=>p.endsWith('.html'));
const assets=new Map();
for(const file of html){
 const source=fs.readFileSync(file,'utf8');
 for(const m of source.matchAll(/<img\b[^>]*>/gi)){
  const match=m[0].match(/\bsrc\s*=\s*["']([^"']+)["']/i);
  if(!match)continue;
  let url;
  try{url=new URL(match[1],BASE)}catch{continue}
  if(url.hostname!=='seotoolsgroupbuy.us'||!url.pathname.startsWith('/wp-content/uploads/'))continue;
  const local=path.join(DIST,url.pathname.replace(/^\/+/,''));
  if(fs.existsSync(local))continue;
  if(!assets.has(url.pathname))assets.set(url.pathname,new Set());
  assets.get(url.pathname).add('/'+path.relative(DIST,file).replaceAll(path.sep,'/').replace(/index\.html$/,''));
 }
}
const allMedia=walk(path.join(PUBLIC,'media','wp-uploads'));
const byFilename=new Map();
for(const file of allMedia){
 const name=path.basename(file).toLowerCase();
 if(!byFilename.has(name))byFilename.set(name,[]);
 byFilename.get(name).push('/'+path.relative(PUBLIC,file).replaceAll(path.sep,'/'));
}
const entries=[...assets.entries()].map(([url,pages])=>({
 url,pages:[...pages],exactNameCandidates:byFilename.get(path.basename(url).toLowerCase())||[]
}));
const concurrency=6;
for(let i=0;i<entries.length;i+=concurrency){
 await Promise.all(entries.slice(i,i+concurrency).map(async entry=>{
  try {
   const response=await fetch(BASE+entry.url,{method:'HEAD',signal:AbortSignal.timeout(12000),redirect:'follow'});
   entry.httpStatus=response.status;
   try {const original=await fetch('https://app.seotoolsgroupbuy.us'+entry.url,{method:'HEAD',signal:AbortSignal.timeout(10000),redirect:'follow'});entry.originSourceStatus=original.status;entry.originSourceType=original.headers.get('content-type')}catch(e){entry.originSourceError=String(e)}
  }catch(e){entry.httpStatus=null;entry.error=String(e)}
 }));
}
const report={
 checkedAt:new Date().toISOString(),
 pageCount:html.length,
 missingImageURLCount:entries.length,
 confirmed404:entries.filter(x=>x.httpStatus===404).length,
 networkUnverified:entries.filter(x=>!x.httpStatus).length,
 exactNameRecoverable:entries.filter(x=>x.exactNameCandidates.length===1).length,
 sourceHostAvailable:entries.filter(x=>x.originSourceStatus===200).length,
 entries
};
fs.mkdirSync(path.join(ROOT,'reports'),{recursive:true});
fs.writeFileSync(path.join(ROOT,'reports','rendered-missing-images.json'),JSON.stringify(report,null,2)+'\n');
console.log('RENDERED_MISSING_MEDIA_SUMMARY='+JSON.stringify({pages:report.pageCount,missingImageURLs:report.missingImageURLCount,confirmed404:report.confirmed404,networkUnverified:report.networkUnverified,exactNameRecoverable:report.exactNameRecoverable,sourceHostAvailable:report.sourceHostAvailable}));
console.log('RENDERED_MISSING_MEDIA_ITEMS='+JSON.stringify(entries));
