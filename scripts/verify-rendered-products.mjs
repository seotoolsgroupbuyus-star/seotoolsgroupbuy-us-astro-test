import fs from 'node:fs';
import path from 'node:path';
const domain='https://seotoolsgroupbuy.us';
const productFiles=fs.readdirSync('content/products').filter(x=>x.endsWith('.json'));
const issues=[];
let checked=0;
const record=(code,slug,detail)=>issues.push({code,slug,detail});
for(const file of productFiles){
 const item=JSON.parse(fs.readFileSync(path.join('content/products',file),'utf8'));
 if(item.status!=='publish')continue;
 const slug=item.slug;
 const output=path.join('dist',slug,'index.html');
 if(!fs.existsSync(output)){record('missing-output',slug,output);continue;}
 checked++;
 const html=fs.readFileSync(output,'utf8');
 const h1=[...html.matchAll(/<h1\b[^>]*>/gi)].length;
 if(h1!==1)record('h1-count',slug,String(h1));
 const canonical=html.match(/<link\s+[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/i)?.[1];
 if(canonical!==domain+'/'+encodeURIComponent(slug)+'/')record('canonical',slug,String(canonical||'missing'));
 const scripts=[...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
 if(!scripts.length){record('missing-json-ld',slug,'none found');continue;}
 const data=[];
 for(const s of scripts){try{const parsed=JSON.parse(s[1]);data.push(...(Array.isArray(parsed)?parsed:[parsed]));}catch(e){record('invalid-json-ld',slug,String(e.message||e).slice(0,200));}}
 const product=data.find(x=>x?.['@type']==='Product'||(Array.isArray(x?.['@type'])&&x['@type'].includes('Product')));
 if(!product){record('missing-product-schema',slug,'No Product in JSON-LD');continue;}
 const amount=product.offers?.price;
 if(amount!==undefined&&(!Number.isFinite(Number(amount))||Number(amount)<=0))record('invalid-offer',slug,String(amount));
 if(item.slug==='alexa'&&product.offers)record('retired-offer',slug,'Alexa must not expose live purchase offer');
 if(/data-message-(?:id|model-slug|author-role)=/i.test(html))record('chatgpt-markup',slug,'Editor messages exposed');
}
const breakdown=Object.fromEntries([...new Set(issues.map(i=>i.code))].map(code=>[code,issues.filter(x=>x.code===code).length]));
const report={checked,totalProducts:productFiles.length,issueCount:issues.length,breakdown,issues};
fs.mkdirSync('audit-output',{recursive:true});
fs.writeFileSync('audit-output/rendered-products.json',JSON.stringify(report,null,2)+'\n');
console.log('RENDERED_PRODUCT_SEO',JSON.stringify({checked,issueCount:issues.length,breakdown}));
console.log('RENDERED_PRODUCT_FIRST_40',JSON.stringify(issues.slice(0,40)));
if(process.argv.includes('--strict')&&issues.length)process.exitCode=1;
