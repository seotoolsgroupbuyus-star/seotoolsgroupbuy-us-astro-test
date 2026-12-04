/** Shared product/category utilities. Preserve source fields rather than generating prices. */
export const productCategories = p => Array.isArray(p?.categories)
  ? p.categories.filter(c=>c && (c.domain==='product_cat' || (!c.domain && c.slug)) && !['uncategorized','default'].includes(c.slug)).map(c=>c.slug)
  : [];
export const productCategoryName = p => Array.isArray(p?.categories)
  ? (p.categories.find(c=>c?.domain==='product_cat'&&!['uncategorized','default'].includes(c.slug))?.name || 'SEO TOOLS')
  : 'SEO TOOLS';
export const productPrice = p => {
  const regular=String(p?.regularPrice ?? '').trim();
  const sale=String(p?.salePrice ?? '').trim();
  const normal=String(p?.price ?? '').trim();
  const current=sale!==''?sale:(regular!==''?regular:normal);
  const onSale=regular!==''&&sale!==''&&Number.isFinite(Number(regular))&&Number.isFinite(Number(sale))&&Number(sale)<Number(regular);
  return {regular,sale,current,onSale};
};
export const formatProductPrice = price => {
  const s=String(price??'').trim();
  if(!s)return '';
  return /^[\$£€₹]/.test(s)?s:'$'+s;
};
export const postCategories = p => Array.isArray(p?.categories)
  ? p.categories.filter(c=>c?.name && (!c.domain || c.domain==='category'))
  : [];
export const postCategoryName = p => postCategories(p)[0]?.name || 'Blog';
export const postTags = p => [
  ...(Array.isArray(p?.categories)?p.categories.filter(t=>t && t.domain==='post_tag'):[]),
  ...(Array.isArray(p?.tags)?p.tags:[])
].flatMap(t=>typeof t==='string'?[t]:[t?.name,t?.slug].filter(Boolean));
export const postCategoryTags = p => [
  ...postCategories(p).flatMap(c=>[c.name,c.slug].filter(Boolean)),
  ...postTags(p)
].join(' ').toLowerCase();
/** Select related products only where a specific tool family overlaps.
 * Broad imported categories (e.g. seo-tools) are not enough to prove relevance.
 * Never fall back to random newest products. */
const toolFamilies={
 keyword:/keyword|kwfinder|mangools|ubersuggest|long.?tail|serpstat|semrush|ahrefs|spyfu|serp|rank tracker/i,
 backlink:/backlink|ahrefs|majestic|moz|semrush|link.?building|indexification/i,
 writing:/grammarly|quillbot|wordai|copy\.?(?:ai)|writesonic|rytr|writer|writing|copyscape|quetext|frase|surfer/i,
 design:/canva|freepik|envato|stock|vecteezy|placeit|graphic|design|depositphotos/i,
 video:/video|pictory|invideo|filmora|motion array|storyblocks|vyond|capcut|tubebuddy|vidiq|youtube/i,
 amazon:/amazon|jungle scout|helium|seller|ecomhunt|viral launch/i,
 ai:/chatgpt|claude|perplexity|midjourney|leonardo|gemini|copilot|gamma|elevenlabs/i,
 analytics:/similarweb|analytics|crazy egg|hotjar|semrush|spyfu|buzzsumo/i
};
const families=p=>{
 const name=String(p?.slug||'').replace(/-/g,' ')+' '+String(p?.title||'').replace(/group buy[^|–-]*/gi,'');
 return Object.keys(toolFamilies).filter(k=>toolFamilies[k].test(name));
};
export function relatedProducts(current,products,limit=4) {
 const keys=families(current);
 if(!keys.length)return [];
 const currentCats=productCategories(current).filter(x=>!['seo-tools','all-tools','tools'].includes(x));
 return products.filter(p=>p.slug!==current.slug&&p.slug&&p.title&&p.status==='publish'&&p.stockStatus!=='outofstock')
  .map(p=>{
   const overlap=families(p).filter(k=>keys.includes(k));
   const specificCategories=productCategories(p).filter(x=>currentCats.includes(x));
   const score=overlap.length*3+specificCategories.length*2;
   return {p,score};
  })
  .filter(x=>x.score>=3)
  .sort((a,b)=>b.score-a.score||a.p.title.localeCompare(b.p.title,'en',{sensitivity:'base'}))
  .slice(0,limit).map(x=>x.p);
}
