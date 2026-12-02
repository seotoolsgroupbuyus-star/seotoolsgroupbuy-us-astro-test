import fs from 'node:fs';
import path from 'node:path';
const root=process.cwd();
const groups=['products','posts','pages'];
const records=groups.flatMap(group=>fs.readdirSync(path.join(root,'content',group)).filter(x=>x.endsWith('.json')).map(file=>({...JSON.parse(fs.readFileSync(path.join(root,'content',group,file),'utf8')),_group:group}))).filter(x=>x.status==='publish'&&x.slug&&x.slug!=='home');
const clean=s=>String(s||'').replace(/<[^>]+>/g,' ').replace(/&(?:amp|nbsp);/gi,' ').toLowerCase().replace(/[’'“”]/g,'').replace(/[^a-z0-9]+/g,' ').replace(/\s+/g,' ').trim();
const stop=new Set(['group','buy','tools','tool','seo','access','affordable','cheap','premium','best','for','the','and','with','from','us','com','2026','2025','review','of','a','in','to','your','vs','is','how','what','all','an','our','at','on','services','service','online','guide','you','get','paid','which','one']);
const tokens=s=>[...new Set(clean(s).split(' ').filter(w=>w.length>2&&!stop.has(w)))];
const pages=records.map(x=>({slug:x.slug,kind:x._group,title:x.title,seoTitle:x.seoTitle||x.title,description:x.seoDescription||'',intent:x._group==='products'?'purchase':x._group==='posts'?'informational':'navigation',terms:tokens(x.seoTitle||x.title)}));
const sameTitle=new Map();for(const p of pages){const name=clean(p.seoTitle);if(!sameTitle.has(name))sameTitle.set(name,[]);sameTitle.get(name).push(p.slug)}
const exactDuplicates=[...sameTitle.entries()].filter(([title,slugs])=>slugs.length>1).map(([title,slugs])=>({title,slugs}));
const candidates=[];
for(let i=0;i<pages.length;i++)for(let k=i+1;k<pages.length;k++){
 const a=pages[i],b=pages[k];if(!a.terms.length||!b.terms.length)continue;
 const intersection=a.terms.filter(w=>b.terms.includes(w));const union=new Set([...a.terms,...b.terms]);
 const jaccard=intersection.length/union.size;
 const overlap=intersection.length/Math.min(a.terms.length,b.terms.length);
 if((intersection.length>=2&&jaccard>=.45)||(intersection.length>=2&&overlap>=.8&&jaccard>=.25)||(intersection.length===1&&overlap===1&&a.terms[0]===b.terms[0])){
  const distinctIntent=a.intent!==b.intent;
  candidates.push({a:{url:'/'+a.slug+'/',title:a.seoTitle,type:a.kind},b:{url:'/'+b.slug+'/',title:b.seoTitle,type:b.kind},sharedTerms:intersection,similarity:Number(jaccard.toFixed(3)),overlap:Number(overlap.toFixed(3)),classification:distinctIntent?'different-page-types-review-before-any-merger':'possible-same-intent-review',action:'KEEP both pending GSC query-page evidence and live SERP overlap; no automatic redirect'});
 }
}
candidates.sort((a,b)=>b.similarity-a.similarity||b.overlap-a.overlap);
const pairs=[
['/shop/','/single-tools-list/','Both navigational commerce catalog pages; compare exact page function and GSC query/page before canonical, noindex or merge changes'],
['/ahrefs/','/ahrefs-review/','Product transaction vs editorial review; likely distinct purpose, check SERP before merging'],
['/how-seotoolsgroupbuy-us-works/','/step-by-step-guide-joining-a-group-buy-for-seo-tools/','Service explanation vs procedural joining guide; topic near but distinct task may justify both'],
['/seo-group-buy-tools-vs-free-seo-tools-which-one-is-worth-it/','/group-buy-vs-standard-subscriptions-for-seo-tools-which-is-right-for-you/','Free alternative comparison vs direct subscription comparison; distinct comparison axes'],
['/your-ultimate-guide-to-affordable-group-buy-tools/','/the-best-seo-tools-to-use-with-group-buy-services/','General how/what-to-buy guide vs curated tool selection; needs explicit intent distinction'],
['/seotooladda-review/','/seotoolsgroupbuy-us-the-best-seo-tools-adda-alternative-in-2025/','Competitor review vs alternatives/brand comparison; verify SERP overlap and actual editorial differentiation']
];
const existing=new Set(pages.map(x=>'/'+x.slug+'/'));
const targeted=pairs.map(([a,b,reason])=>({primaryCandidate:a,otherURL:b,existsA:existing.has(a),existsB:existing.has(b),reason,mergerRecommended:false,needs:'GSC Queries+Pages and, if borderline, live top-10 search result overlap'}));
const report={asOf:new Date().toISOString(),method:'published SEO title token overlap + manually listed intent pairs; no rank/impression data',publishedRecords:pages.length,exactDuplicateSeoTitleGroups:exactDuplicates,algorithmicCandidates:candidates.slice(0,120),algorithmicCandidateCount:candidates.length,targetedPairs:targeted,notes:['Title similarity alone is NOT proof of cannibalization','GSC URL switching or split impressions cannot be verified without query/page export','Do not merge, canonicalize, delete, noindex or 301 any approved page automatically','Published product pages are commercial; guides are informational until validated by SERP and page content']};
fs.mkdirSync('reports',{recursive:true});fs.writeFileSync('reports/phase2-step3-overlap-inventory.json',JSON.stringify(report,null,2)+'\n');
console.log('PHASE2_STEP3_SUMMARY',JSON.stringify({published:pages.length,exactTitleDuplicateGroups:exactDuplicates.length,candidatePairs:candidates.length,handReviewedPairs:targeted.length}));
console.log('PHASE2_STEP3_TOP_CANDIDATES',JSON.stringify(candidates.slice(0,25)));
console.log('PHASE2_STEP3_TARGETED',JSON.stringify(targeted));
