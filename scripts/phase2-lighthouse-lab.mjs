import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
fs.mkdirSync('reports/lighthouse',{recursive:true});
const results=[];
const targets=[{slug:'home',url:'https://seotoolsgroupbuy.us/'},{slug:'ahrefs',url:'https://seotoolsgroupbuy.us/ahrefs/'},{slug:'batch15-content',url:'https://seotoolsgroupbuy.us/ai-content-labs/'}];
for(const page of targets)for(const mode of ['mobile','desktop']){
 const out='reports/lighthouse/'+page.slug+'-'+mode+'.json';
 const args=[page.url,'--output=json','--output-path='+out,'--chrome-flags=--headless --no-sandbox --disable-dev-shm-usage','--quiet','--only-categories=performance'];
 if(mode==='desktop')args.push('--preset=desktop');
 const start=Date.now();
 const run=spawnSync('node_modules/.bin/lighthouse',args,{encoding:'utf8',timeout:110000});
 let entry={url:page.url,mode,exit:run.status,durationSeconds:Math.round((Date.now()-start)/1000),error:run.error?.message||run.stderr?.slice(-400)||null};
 if(fs.existsSync(out)){
  const data=JSON.parse(fs.readFileSync(out,'utf8'));
  entry={...entry,labPerformanceScore:data.categories?.performance?.score??null,labLCPms:data.audits?.['largest-contentful-paint']?.numericValue??null,labCLS:data.audits?.['cumulative-layout-shift']?.numericValue??null,labTBTms:data.audits?.['total-blocking-time']?.numericValue??null,fieldINPms:null,notes:'Lighthouse lab test; INP needs real-user field data from CrUX or GSC'};
 }
 results.push(entry);console.log('LIGHTHOUSE_RESULT',JSON.stringify(entry));
}
fs.writeFileSync('reports/phase2-lighthouse-lab.json',JSON.stringify({checkedAt:new Date().toISOString(),results},null,2)+'\n');
console.log('LIGHTHOUSE_SUMMARY',JSON.stringify({runs:results.length,valid:results.filter(x=>x.labLCPms!==null&&x.labLCPms!==undefined).length}));
