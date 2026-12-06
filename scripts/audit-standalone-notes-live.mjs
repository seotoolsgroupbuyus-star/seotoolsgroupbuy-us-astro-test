import {chromium} from 'playwright';
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs';
const ledger=readFileSync('docs/product-audit-master-batch-ledger-2026-12-05.md','utf8');
const headings=[...ledger.matchAll(/^### B(0[1-9]|1[0-4]):/gm)];
const batches=headings.map((m,i)=>{
 const end=i+1<headings.length?headings[i+1].index:ledger.indexOf('\n## ',m.index);
 return {id:'B'+m[1],slugs:[...ledger.slice(m.index,end>0?end:undefined).matchAll(/^\| \x60([a-z0-9-]+)\x60 \|/gm)].map(x=>x[1]).slice(0,5)};
});
const failures=[],results=[];
const browser=await chromium.launch({headless:true});
const page=await browser.newPage({viewport:{width:1280,height:900}});
for(const batch of batches){
 for(const slug of batch.slugs){
  const issues=[];
  try{
   const res=await page.goto('https://seotoolsgroupbuy.us/'+slug+'/?note-audit=20261206-b14',{waitUntil:'domcontentloaded',timeout:30000});
   if(!res||res.status()!==200)issues.push('HTTP '+(res?.status()||'unknown'));
   const data=await page.evaluate(()=>({
    noteCount:document.querySelectorAll('.qb-note').length,
    sections:document.querySelectorAll('.qb-section').length,
    h1:document.querySelectorAll('h1').length,
    hasText:!!document.querySelector('body')?.innerText,
    oldDisclaimers:[...document.querySelectorAll('.qb-table-wrap > p, #bp-account-guide > p')].map(x=>x.textContent.trim()).filter(x=>/managed group-buy account|vendor feature catalogue|not a promise of unlimited|confirm .*access for your specific task/i.test(x))
   }));
   if(data.noteCount)issues.push('Found '+data.noteCount+' standalone qb-note blocks');
   if(data.oldDisclaimers.length)issues.push('Old standalone table or section disclaimer still rendered');
   if(data.h1!==1)issues.push('H1 count '+data.h1);
   if(!data.hasText)issues.push('Page body empty');
  }catch(err){issues.push(String(err).slice(0,250))}
  results.push({batch:batch.id,slug,status:issues.length?'FAIL':'PASS',issues});
  if(issues.length)failures.push({batch:batch.id,slug,issues});
  console.log('NOTES_LIVE',batch.id,slug,issues.length?'FAIL '+issues.join('; '):'PASS');
 }
}
await page.close();await browser.close();
mkdirSync('reports/b01-b14',{recursive:true});
writeFileSync('reports/b01-b14/standalone-notes-live.json',JSON.stringify({tested:results.length,passed:results.length-failures.length,failures,results},null,2));
console.log('NOTES_LIVE_TOTAL',JSON.stringify({batches:batches.length,tested:results.length,passed:results.length-failures.length,failed:failures.length}));
if(results.length!==70||failures.length)process.exitCode=1;
