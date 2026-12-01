/** Section 4: same Toolsurf line icons, eyebrow and visual structure. Preserve CMS six headings/descriptions. */
const paths=[
 '<rect x="3" y="4" width="8" height="7" rx="1.7"/><rect x="13" y="4" width="8" height="7" rx="1.7"/><rect x="3" y="13" width="8" height="7" rx="1.7"/><rect x="13" y="13" width="8" height="7" rx="1.7"/>',
 '<path d="M4 7h15m0 0-4-4m4 4-4 4"/><path d="M20 17H5m0 0 4-4m-4 4 4 4"/>',
 '<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2"/><circle cx="17.5" cy="14.5" r="2"/><path d="M19.5 14.5H22m-1 0v2"/>',
 '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-3.5 4-3.5 14 0 18M12 3c3.5 4 3.5 14 0 18"/>',
 '<path d="M6 2h9l4 4v16l-3-2-4 2-4-2-3 2V3a1 1 0 0 1 1-1z"/><path d="M14 2v5h5M9 11h6M9 15h6"/>',
 '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/><path d="m15.5 8.5 6-6"/>'
];
const svg=body=>'<svg viewBox="0 0 24 24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+body+'</svg>';
export function upgradeBenefits(markup){
 const begin=markup.indexOf('<section class="stgb-features');
 if(begin<0)return markup;
 const end=markup.indexOf('</section>',begin);
 if(end<0)return markup;
 let part=markup.slice(begin,end+10);
 if(part.includes('stgb-features__eyebrow'))return markup;
 const head='<div class="stgb-features__head">';
 const eyebrow='<p class="stgb-features__eyebrow">'+svg(paths[3])+'SEO Tools Group Buy</p>';
 if(!part.includes(head))return markup;
 part=part.replace(head,head+eyebrow);
 let n=0;
 part=part.replace(/(<div class="stgb-features__icon-wrap">)<svg[\s\S]*?<\/svg>(<\/div>)/g,(_whole,open,close)=>{
   const icon=paths[n++];return icon?open+svg(icon)+close:_whole;
 });
 if(n!==6)return markup;
 // Approved document text mapped into the EXISTING six cards.
 const approved={"heading":"Why Consider SEOToolsGroupBuy.us?","intros":["When looking for an SEO tools provider, you need to do more than just pick the lowest advertised price. It's important to understand what you're buying and what access you can get at it.","SEOToolsGroupBuy.us provides visitors with a starting point to compare the categories of tools and packages that are available."],"points":["Several categories of tools: Try different types of SEO, content, design and ecommerce research.","Compare plans: See the details of the package before deciding to buy.","For tools which require individual accounts: Check availability of individual accounts.","Accessibility around the world: Check payment and access possibilities for your country.","Make sure to understand the pricing, applications included, account terms, and policies prior to purchase.","Our goal is to enable you to make the best decision for your specific job and budget."],"titles":["Several categories of tools","Compare plans","Individual accounts","Accessibility around the world","Pricing and account terms","Our goal"]};
 const esc=value=>value.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
 part=part.replace(/(<div class="stgb-features__head">[\s\S]*?<h2>)[\s\S]*?(<\/h2>)/,(_all,a,b)=>a+esc(approved.heading)+b);
 const hStart=part.indexOf('<div class="stgb-features__head">');
 const hClose=hStart<0?-1:part.indexOf('</div>',hStart);
 if(hClose<0)return markup;
 const intro='<div class="stgb-features__intro"><span class="stgb-features__intro-accent" aria-hidden="true"></span><div class="stgb-features__intro-text">'+approved.intros.map((s,i)=>'<p class="stgb-features__intro-paragraph stgb-features__intro-paragraph--'+(i===0?'lead':'support')+'">'+esc(s)+'</p>').join('')+'</div></div>';
 part=part.slice(0,hClose)+intro+part.slice(hClose);
 let cardIndex=0;
 part=part.replace(/(<h3>)[\s\S]*?(<\/h3>\s*<p>)[\s\S]*?(<\/p>)/g,(all,a,b,c)=>{
   if(cardIndex>=6)return all;
   const i=cardIndex++;
   return a+esc(approved.titles[i])+b+esc(approved.points[i])+c;
 });
 if(cardIndex!==6)return markup;
 return markup.slice(0,begin)+part+markup.slice(end+10);
}
