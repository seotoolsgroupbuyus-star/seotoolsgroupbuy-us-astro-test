import {readFileSync,mkdirSync,writeFileSync} from 'node:fs';
import {b02} from '../src/lib/product-b02-priority.js';
import {b03Canva} from '../src/lib/product-b03-canva-priority.js';
import {b03Remaining} from '../src/lib/product-b03-remaining.js';
import {b04} from '../src/lib/product-b04-priority.js';
import {b05} from '../src/lib/product-b05-priority.js';
import {b06} from '../src/lib/product-b06-priority.js';
import {b07} from '../src/lib/product-b07-priority.js';
import {b08} from '../src/lib/product-b08-priority.js';
import {b09} from '../src/lib/product-b09-priority.js';
import {b10} from '../src/lib/product-b10-priority.js';
import {b11} from '../src/lib/product-b11-priority.js';
import {b12} from '../src/lib/product-b12-priority.js';
import {b13} from '../src/lib/product-b13-priority.js';
const dataset={...b02,canva:b03Canva,...b03Remaining,...b04,...b05,...b06,...b07,...b08,...b09,...b10,...b11,...b12,...b13};
const manifest=[...readFileSync('docs/product-audit-master-batch-ledger-2026-12-05.md','utf8').matchAll(/^### B(0[1-9]|1[0-3]):[^\n]*$/gm)];
const ledger=readFileSync('docs/product-audit-master-batch-ledger-2026-12-05.md','utf8');
const scope=manifest.flatMap((m,i)=>{const end=i+1<manifest.length?manifest[i+1].index:ledger.indexOf('### B14:',m.index);const section=ledger.slice(m.index,end>0?end:undefined);return [...section.matchAll(/^\| `([a-z0-9-]+)` \|/gm)].map(a=>({slug:a[1],batch:'B'+m[1]}))});
const issues=[],blocks=new Map();
const report=(severity,slug,code,info)=>issues.push({severity,slug,code,info});
const clean=s=>String(s||'').replace(/<[^>]+>/g,' ').replace(/&[a-z#0-9]+;/gi,' ').replace(/\s+/g,' ').trim();
const normalize=s=>clean(s).toLowerCase().replace(/\b(?:canva|envato elements|grammarly|chatgpt|freepik|wordai|jasper|midjourney|moz|quillbot|serpstat|spyfu|surfer seo|seranking|similarweb|ahrefs|writesonic|helium 10|jungle scout|buzzsumo|vidiq|gamma ai|elevenlabs|storyblocks|motion array|deepflush|creator ai|creaitor ai|copygenius|copymatic|coursera|doodly|designs ai|crunchyroll|adspy|creative fabrica|designs\.ai|adheart|capcut|claude|bramework|buzzstream|frase|kwfinder|ubersuggest|majestic)\b/gi,'[product]').replace(/[^a-z0-9 ]/g,'').replace(/\s+/g,' ').trim();
const copy=[];for(const {slug,batch} of scope){
 const item=dataset[slug];if(!item){if(!['quillbot','moz','ubersuggest','kwfinder','majestic'].includes(slug))report('P1',slug,'no_new_module','Missing B02-B13 dedicated dataset');continue}
 const e=item.editorial||{},p=item.profile||{};
 const f=p.features||[],g=item.guides||[],aud=e.audiences||[],work=e.workflow||[],faq=e.faq||[];
 if(f.length!==4)report('P1',slug,'feature_count',f.length);
 if(aud.length!==4)report('P1',slug,'audience_count',aud.length);
 if(work.length!==4)report('P1',slug,'workflow_count',work.length);
 if(g.length<8)report('P1',slug,'deep_guides_below_8',g.length);
 if(faq.length!==5)report('P1',slug,'faq_count',faq.length);
 const unique=(arr,what)=>{let n=new Set(arr.map(x=>normalize(x[0])));if(n.size<arr.length)report('P1',slug,'repeated_'+what,'Internal repeated heading')};unique(f,'feature');unique(g,'guide');unique(faq,'faq');
 const fields=[['description',p.description],['overview',item.overview],...f.map((x,i)=>['feature'+i,x[1]]),...aud.map((x,i)=>['audience'+i,x[1]]),...work.map((x,i)=>['workflow'+i,x[1]]),...g.map((x,i)=>['guide'+i,x[1]]),...faq.map((x,i)=>['faq'+i,x[1]])];
 for(const [where,value] of fields){const val=normalize(value);if(val.length>=65){const prev=blocks.get(val)||[];prev.push({slug,where,batch});blocks.set(val,prev)}}
 copy.push({slug,batch,features:f.length,audiences:aud.length,workflow:work.length,guides:g.length,faqs:faq.length});
}
for(const [copy,locations] of blocks)if(new Set(locations.map(x=>x.slug)).size>=2)report('P1',locations.map(x=>x.slug).join(','),'cross_product_duplicate',JSON.stringify({text:copy.slice(0,190),occurrences:locations}));
const result={pagesWithModules:copy.length,batchStats:Object.fromEntries([...new Set(copy.map(x=>x.batch))].map(b=>[b,{pages:copy.filter(x=>x.batch===b).length,guides:copy.filter(x=>x.batch===b).map(x=>x.guides)}])),issues};
mkdirSync('reports/cross-batch',{recursive:true});
writeFileSync('reports/cross-batch/editorial.json',JSON.stringify(result,null,2));
console.log('EDITORIAL_COVERAGE',JSON.stringify(result.batchStats));
for(const i of issues)console.log('EDITORIAL_ISSUE',JSON.stringify(i));
console.log('EDITORIAL_TOTAL',issues.length);
