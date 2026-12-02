import fs from 'node:fs';
const base='https://seotoolsgroupbuy.us';
const rules=fs.readFileSync('public/_redirects','utf8').split(/\r?\n/).filter(l=>l.startsWith('/')&&l.endsWith(' 301')).map(l=>{const [from,to]=l.split(/\s+/);return {from,to}});
const tests=[
{from:'/ahrefs-group-buy/',to:'/ahrefs/'},
{from:'/semrush/',to:'/semrush-group-buy/'},
{from:'/canva-group-buy/',to:'/canva/'},
{from:'/screaming-frog',to:'/screaming-frog-group-buy/'},
{from:'/blog/',to:'/category/seo-tools-blog/'},
{from:'/product-tag/buy-cheap-ahrefs/',to:'/ahrefs/'},
{from:'/product/ahref-group-buy/',to:'/ahrefs/'},
{from:'/stencil/',to:'/get-stencil/'},
{from:'/single-tools-list/',to:'/shop/'}
];
const outcome=[];
async function probe(name,url,verify){
 try {
  const res=await fetch(url,{redirect:'manual',signal:AbortSignal.timeout(18000),headers:{'User-Agent':'Mozilla/5.0 (compatible; SiteReadinessAudit/1.0)'}});
  const body=(name==='sitemap'||name==='robots')?await res.text():'';
  const item={name,status:res.status,location:res.headers.get('location'),cache:res.headers.get('cache-control'),ok:verify(res,body)};
  outcome.push(item);console.log('DEPLOY_CHECK',JSON.stringify(item));
 }catch(error){const item={name,ok:false,error:String(error)};outcome.push(item);console.log('DEPLOY_CHECK',JSON.stringify(item))}
}
await probe('homepage',base+'/',r=>r.status===200);
await probe('ahrefs',base+'/ahrefs/',r=>r.status===200);
await probe('shop',base+'/shop/',r=>r.status===200);
await probe('sitemap',base+'/sitemap.xml',(r,b)=>r.status===200&&b.includes(base+'/ahrefs/')&&b.includes(base+'/semrush-group-buy/'));
await probe('robots',base+'/robots.txt',(r,b)=>r.status===200&&b.includes('Sitemap: '+base+'/sitemap.xml'));
for(const test of tests){
 const expected=rules.find(x=>x.from===test.from);
 if(expected?.to!==test.to) {outcome.push({name:'redirect:'+test.from,ok:false,error:'Expected rule missing or different'});continue}
 await probe('redirect:'+test.from,base+test.from,r=>{
  if(r.status!==301&&r.status!==308)return false;
  try {return new URL(r.headers.get('location'),base).pathname===test.to}catch{return false}
 });
}
const report={timestamp:new Date().toISOString(),base,ruleCount:rules.length,checks:outcome,passed:outcome.filter(x=>x.ok).length,failed:outcome.filter(x=>!x.ok).length};
fs.mkdirSync('reports',{recursive:true});
fs.writeFileSync('reports/live-deployment-smoke.json',JSON.stringify(report,null,2)+'\n');
console.log('LIVE_DEPLOYMENT_SUMMARY',JSON.stringify({ruleCount:report.ruleCount,passed:report.passed,failed:report.failed}));
if(report.failed)process.exitCode=1;
