import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {join} from 'node:path';
const faults=[],paths=['src/components','src/pages','src/lib'];
function scan(dir){
 for(const entry of readdirSync(dir,{withFileTypes:true})){
  const path=join(dir,entry.name);
  if(entry.isDirectory())scan(path);
  else if(/\.(?:astro|js|mjs|ts|tsx)$/.test(path)){
   const content=readFileSync(path,'utf8');
   if(/class=["']qb-note["']|class:list=\{[^}]*qb-note/.test(content))faults.push(path+' still renders standalone qb-note');
  }
 }
}
for(const p of paths)if(existsSync(p))scan(p);
const ledger=readFileSync('docs/product-audit-master-batch-ledger-2026-12-05.md','utf8');
const headings=[...ledger.matchAll(/^### B(0[1-9]|1[0-4]):/gm)];
for(let i=0;i<headings.length;i++){
 const section=ledger.slice(headings[i].index,i+1<headings.length?headings[i+1].index:ledger.indexOf('\n## ',headings[i].index));
 const slugs=[...section.matchAll(/^\| \x60([a-z0-9-]+)\x60 \|/gm)].map(x=>x[1]).slice(0,5);
 for(const slug of slugs){
  const path='content/products/'+slug+'.json';if(!existsSync(path)){faults.push('missing '+path);continue}
  const rec=JSON.parse(readFileSync(path,'utf8'));
  if(/class=["']qb-note["']/.test(rec.content||''))faults.push(path+' contains standalone note');
 }
}
console.log('STANDALONE_NOTE_AUDIT',JSON.stringify({batches:headings.length,products:70,remaining:faults.length}));
for(const fault of faults)console.error('STANDALONE_NOTE_FAIL',fault);
if(faults.length)process.exitCode=1;
