import fs from 'node:fs';
const base='https://www.googleapis.com/pagespeedonline/v5/runPagespeed';
const sites=['https://seotoolsgroupbuy.us/','https://seotoolsgroupbuy.us/ahrefs/','https://seotoolsgroupbuy.us/ai-content-labs/','https://seotoolsgroupbuy.us/theoptimizer/'];
const out=[];
for(const url of sites)for(const strategy of ['mobile','desktop']){
 const endpoint=base+'?'+new URLSearchParams({url,strategy,category:'performance'});
 const entry={url,strategy};
 try{
  const r=await fetch(endpoint,{signal:AbortSignal.timeout(45000)});
  entry.status=r.status;
  const json=await r.json();
  if(!r.ok){entry.error=json?.error?.message||JSON.stringify(json).slice(0,400)}
  else{
   const cat=json.lighthouseResult?.categories?.performance;
   entry.labScore=cat?.score??null;
   const audits=json.lighthouseResult?.audits||{};
   entry.labLcpMs=audits['largest-contentful-paint']?.numericValue??null;
   entry.labCls=audits['cumulative-layout-shift']?.numericValue??null;
   const field=json.loadingExperience?.metrics||{};
   const origin=json.originLoadingExperience?.metrics||{};
   const read=(metrics,key)=>metrics[key]?.percentile??null;
   entry.field={scope:Object.keys(field).length?'url':Object.keys(origin).length?'origin':'not-enough-data',
    lcpMs:read(field,'LARGEST_CONTENTFUL_PAINT_MS')??read(origin,'LARGEST_CONTENTFUL_PAINT_MS'),
    inpMs:read(field,'INTERACTION_TO_NEXT_PAINT')??read(origin,'INTERACTION_TO_NEXT_PAINT'),
    cls:read(field,'CUMULATIVE_LAYOUT_SHIFT_SCORE')??read(origin,'CUMULATIVE_LAYOUT_SHIFT_SCORE')};
  }
 }catch(e){entry.error=String(e)}
 console.log('PSI_METRIC',JSON.stringify(entry));out.push(entry);
}
fs.mkdirSync('reports',{recursive:true});fs.writeFileSync('reports/phase2-cwv-pagespeed.json',JSON.stringify({checkedAt:new Date().toISOString(),results:out},null,2)+'\n');
console.log('PSI_SUMMARY',JSON.stringify({calls:out.length,successful:out.filter(x=>x.status===200).length,fieldAvailable:out.filter(x=>x.field?.scope&&x.field.scope!=='not-enough-data').length,errors:out.filter(x=>x.error).map(x=>({url:x.url,strategy:x.strategy,error:x.error}))}));
