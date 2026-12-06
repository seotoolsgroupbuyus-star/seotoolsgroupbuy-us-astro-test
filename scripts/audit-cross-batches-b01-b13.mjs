import {readdirSync,readFileSync,existsSync,mkdirSync,writeFileSync} from 'node:fs';
const folder='content/products';
const paths=readdirSync(folder).filter(x=>x.endsWith('.json'));
const all=paths.map(file=>{try{return {...JSON.parse(readFileSync(folder+'/'+file,'utf8')),_file:file}}catch(e){return {_file:file,_error:String(e)}}});
const bySlug=new Map(all.filter(x=>x.slug).map(x=>[x.slug,x]));
const ledger=readFileSync('docs/product-audit-master-batch-ledger-2026-12-05.md','utf8');
const batches=[...ledger.matchAll(/^### B(0[1-9]|1[0-3]):[^\n]*$/gm)].map((m,i,arr)=>{const start=m.index,end=i+1<arr.length?arr[i+1].index:ledger.indexOf('### B14:',start);const text=ledger.slice(start,end>start?end:ledger.length);return {id:'B'+m[1],slugs:[...text.matchAll(/^\| `([a-z0-9-]+)` \|/gm)].map(x=>x[1]),note:text.slice(0,400)}})
const items=batches.flatMap(batch=>batch.slugs.map(slug=>({...bySlug.get(slug),batch:batch.id,slug,_notFound:!bySlug.get(slug)})));
const check=(code,detail)=>({code,detail});
const issues=[];
const push=(severity,code,slug,detail)=>issues.push({severity,code,slug,detail});
const clean=x=>String(x||'').replace(/<[^>]*>/g,' ').replace(/&(?:nbsp|amp|quot);/g,' ').replace(/\s+/g,' ').trim();
const exactFields=['title','seoTitle','seoDescription','excerpt','shortDescription'];
for(const p of items){
 if(p._notFound){push('P0','missing_record',p.slug,'Ledger slug has no matching CMS JSON');continue}
 if(p._file!==p.slug+'.json')push('P1','filename_slug',p.slug,p._file);
 if(p.status!=='publish')push('P1','not_published',p.slug,p.status);
 const retired=p.stockStatus==='outofstock'||['alexa','content-samurai'].includes(p.slug);
 const informational=p.slug==='content-and-writing'||p.slug==='ai-content-labs';
 const price=Number(p.price||p.salePrice||p.regularPrice);
 if(!retired&&!informational&&price<5)push('P0','price_below_floor',p.slug,String(price));
 if(!retired&&!informational&&!p.externalUrl)push('P0','checkout_missing',p.slug,'Active product has no order destination');
 if(!retired&&!informational&&p.buttonText!=='Order Now'&&!['deepflush','ai-content-labs'].includes(p.slug))push('P1','order_label',p.slug,p.buttonText||'EMPTY');
 if(retired&&p.externalUrl)push('P1','retired_active_checkout',p.slug,p.externalUrl);
 if(p.slug==='content-and-writing'&&!informational)push('P1','category_track',p.slug,'Category guide classification missing');
 const body=clean(p.content);
 const words=body.split(/\s+/).filter(Boolean).length;
 if(!retired&&!informational&&words<160)push('P1','thin_legacy_body',p.slug,words+' words of legacy CMS HTML');
 if(!retired&&!informational&&words<300)push('P2','short_legacy_body',p.slug,words+' words');
 if(/[—–]/.test([p.content,...exactFields.map(k=>p[k])].join(' ')))push('P2','long_dash',p.slug,'Long dash in customer copy');
 if(/\b(?:competitor zip|source archive|internal audit|copied from competitor)\b/i.test([p.content,...exactFields.map(k=>p[k])].join(' ')))push('P1','source_leak',p.slug,'Internal source or audit notes in customer copy');
 if(!p.seoTitle||!p.seoDescription)push('P1','missing_seo',p.slug,'SEO title or description missing');
 if((p.seoTitle||'').length>70)push('P2','long_seo_title',p.slug,(p.seoTitle||'').length+' chars');
 const hs=[...(p.content||'').matchAll(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi)].map(x=>({level:x[1],text:clean(x[2])}));
 for(const h of hs){
  const match=h.text.match(/(?:group buy|access|offer)[^$]{0,75}\$\s*(\d+(?:\.\d+)?)/i);
  if(match&&Math.abs(Number(match[1])-price)>0.01)push('P1','legacy_heading_price_mismatch',p.slug,'Heading says 
 if(hs.some(h=>h.level==='1'))push('P1','cms_h1_duplicate',p.slug,'H1 inside CMS body');
 const freq=new Map;for(const h of hs){const key=h.text.toLowerCase();freq.set(key,(freq.get(key)||0)+1)}
 for(const [head,n] of freq)if(n>1)push('P2','repeat_cms_heading',p.slug,head+' x'+n);
 // The editorial renderer may resolve a verified local logo separately; empty legacy image is not itself a broken rendered asset.
 if(p.featuredImage&&!/^\//.test(p.featuredImage))push('P1','nonlocal_product_image',p.slug,p.featuredImage.slice(0,120));
 const paras=[...(p.content||'').matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map(x=>clean(x[1]).toLowerCase()).filter(x=>x.length>35);
 const seen=new Set;for(const para of paras){if(seen.has(para))push('P1','duplicate_cms_paragraph',p.slug,para.slice(0,110));seen.add(para)}
}
for(const field of ['seoTitle','seoDescription']){const groups=new Map;for(const p of items){const v=clean(p[field]).toLowerCase();if(!v)continue;const x=groups.get(v)||[];x.push(p.slug);groups.set(v,x)}for(const [key,slugs] of groups)if(slugs.length>1)push('P1','duplicate_'+field,slugs.join(','),key.slice(0,170))}
const overlap=new Map;for(const p of items){const ls=overlap.get(p.slug)||[];ls.push(p.batch);overlap.set(p.slug,ls)}for(const [slug,b] of overlap)if(b.length>1)push('P0','duplicate_batch_assignment',slug,b.join(','));
const oldBatches=batches.slice(0,2).map(b=>b.id);
for(const b of batches)if(b.slugs.length!==5)push('P1','batch_size',b.id,b.slugs.length+' slugs');
for(const b of batches.slice(0,2))push('P1','live_evidence_not_signed_off',b.id,'Ledger explicitly still marks mobile/desktop review pending');
const report={generated:'2026-12-06',scope:'B01-B13',batches:batches.map(b=>({id:b.id,slugs:b.slugs})),recordCount:items.length,uniqueCount:new Set(items.map(x=>x.slug)).size,severityCounts:Object.fromEntries(['P0','P1','P2'].map(level=>[level,issues.filter(x=>x.severity===level).length])),issues};
mkdirSync('reports/cross-batch',{recursive:true});
writeFileSync('reports/cross-batch/b01-b13.json',JSON.stringify(report,null,2));
console.log('CROSSBATCH_SCOPE',report.recordCount,report.uniqueCount,batches.length);
console.log('CROSSBATCH_SEVERITIES',JSON.stringify(report.severityCounts));
for(const issue of issues)console.log('CROSSBATCH_ISSUE',JSON.stringify(issue));
+match[1]+' but recorded offer is 
 if(hs.some(h=>h.level==='1'))push('P1','cms_h1_duplicate',p.slug,'H1 inside CMS body');
 const freq=new Map;for(const h of hs){const key=h.text.toLowerCase();freq.set(key,(freq.get(key)||0)+1)}
 for(const [head,n] of freq)if(n>1)push('P2','repeat_cms_heading',p.slug,head+' x'+n);
 // The editorial renderer may resolve a verified local logo separately; empty legacy image is not itself a broken rendered asset.
 if(p.featuredImage&&!/^\//.test(p.featuredImage))push('P1','nonlocal_product_image',p.slug,p.featuredImage.slice(0,120));
 const paras=[...(p.content||'').matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map(x=>clean(x[1]).toLowerCase()).filter(x=>x.length>35);
 const seen=new Set;for(const para of paras){if(seen.has(para))push('P1','duplicate_cms_paragraph',p.slug,para.slice(0,110));seen.add(para)}
}
for(const field of ['seoTitle','seoDescription']){const groups=new Map;for(const p of items){const v=clean(p[field]).toLowerCase();if(!v)continue;const x=groups.get(v)||[];x.push(p.slug);groups.set(v,x)}for(const [key,slugs] of groups)if(slugs.length>1)push('P1','duplicate_'+field,slugs.join(','),key.slice(0,170))}
const overlap=new Map;for(const p of items){const ls=overlap.get(p.slug)||[];ls.push(p.batch);overlap.set(p.slug,ls)}for(const [slug,b] of overlap)if(b.length>1)push('P0','duplicate_batch_assignment',slug,b.join(','));
const oldBatches=batches.slice(0,2).map(b=>b.id);
for(const b of batches)if(b.slugs.length!==5)push('P1','batch_size',b.id,b.slugs.length+' slugs');
for(const b of batches.slice(0,2))push('P1','live_evidence_not_signed_off',b.id,'Ledger explicitly still marks mobile/desktop review pending');
const report={generated:'2026-12-06',scope:'B01-B13',batches:batches.map(b=>({id:b.id,slugs:b.slugs})),recordCount:items.length,uniqueCount:new Set(items.map(x=>x.slug)).size,severityCounts:Object.fromEntries(['P0','P1','P2'].map(level=>[level,issues.filter(x=>x.severity===level).length])),issues};
mkdirSync('reports/cross-batch',{recursive:true});
writeFileSync('reports/cross-batch/b01-b13.json',JSON.stringify(report,null,2));
console.log('CROSSBATCH_SCOPE',report.recordCount,report.uniqueCount,batches.length);
console.log('CROSSBATCH_SEVERITIES',JSON.stringify(report.severityCounts));
for(const issue of issues)console.log('CROSSBATCH_ISSUE',JSON.stringify(issue));
+price+': '+h.text.slice(0,125));
 }
 const trialTexts=(p.content||'').match(/<p[^>]*>[^<]*(?:free trial|money.back guarantee|unlimited access)[^<]*<\/p>/gi)||[];
 if(trialTexts.length)push('P2','review_legacy_promo_claims',p.slug,trialTexts.length+' potentially outdated trial/unlimited promises');

 if(hs.some(h=>h.level==='1'))push('P1','cms_h1_duplicate',p.slug,'H1 inside CMS body');
 const freq=new Map;for(const h of hs){const key=h.text.toLowerCase();freq.set(key,(freq.get(key)||0)+1)}
 for(const [head,n] of freq)if(n>1)push('P2','repeat_cms_heading',p.slug,head+' x'+n);
 // The editorial renderer may resolve a verified local logo separately; empty legacy image is not itself a broken rendered asset.
 if(p.featuredImage&&!/^\//.test(p.featuredImage))push('P1','nonlocal_product_image',p.slug,p.featuredImage.slice(0,120));
 const paras=[...(p.content||'').matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map(x=>clean(x[1]).toLowerCase()).filter(x=>x.length>35);
 const seen=new Set;for(const para of paras){if(seen.has(para))push('P1','duplicate_cms_paragraph',p.slug,para.slice(0,110));seen.add(para)}
}
for(const field of ['seoTitle','seoDescription']){const groups=new Map;for(const p of items){const v=clean(p[field]).toLowerCase();if(!v)continue;const x=groups.get(v)||[];x.push(p.slug);groups.set(v,x)}for(const [key,slugs] of groups)if(slugs.length>1)push('P1','duplicate_'+field,slugs.join(','),key.slice(0,170))}
const overlap=new Map;for(const p of items){const ls=overlap.get(p.slug)||[];ls.push(p.batch);overlap.set(p.slug,ls)}for(const [slug,b] of overlap)if(b.length>1)push('P0','duplicate_batch_assignment',slug,b.join(','));
const oldBatches=batches.slice(0,2).map(b=>b.id);
for(const b of batches)if(b.slugs.length!==5)push('P1','batch_size',b.id,b.slugs.length+' slugs');
for(const b of batches.slice(0,2))push('P1','live_evidence_not_signed_off',b.id,'Ledger explicitly still marks mobile/desktop review pending');
const report={generated:'2026-12-06',scope:'B01-B13',batches:batches.map(b=>({id:b.id,slugs:b.slugs})),recordCount:items.length,uniqueCount:new Set(items.map(x=>x.slug)).size,severityCounts:Object.fromEntries(['P0','P1','P2'].map(level=>[level,issues.filter(x=>x.severity===level).length])),issues};
mkdirSync('reports/cross-batch',{recursive:true});
writeFileSync('reports/cross-batch/b01-b13.json',JSON.stringify(report,null,2));
console.log('CROSSBATCH_SCOPE',report.recordCount,report.uniqueCount,batches.length);
console.log('CROSSBATCH_SEVERITIES',JSON.stringify(report.severityCounts));
for(const issue of issues)console.log('CROSSBATCH_ISSUE',JSON.stringify(issue));
