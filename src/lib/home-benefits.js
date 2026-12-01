/** Section 4: same Toolsurf line icons, eyebrow and visual structure. Preserve CMS six headings/descriptions. */
const paths=[
 '<path d="M19 5 5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
 '<path d="M17.5 19H7a5 5 0 1 1 .9-9.9A6 6 0 0 1 19 11a4 4 0 0 1-1.5 8z"/>',
 '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
 '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
 '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
 '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'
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
 const intro='<div class="stgb-features__intro">'+approved.intros.map(s=>'<p>'+esc(s)+'</p>').join('')+'</div>';
 part=part.slice(0,hClose+6)+intro+part.slice(hClose+6);
 let cardIndex=0;
 part=part.replace(/(<h3>)[\s\S]*?(<\/h3>\s*<p>)[\s\S]*?(<\/p>)/g,(all,a,b,c)=>{
   if(cardIndex>=6)return all;
   const i=cardIndex++;
   return a+esc(approved.titles[i])+b+esc(approved.points[i])+c;
 });
 if(cardIndex!==6)return markup;
 return markup.slice(0,begin)+part+markup.slice(end+10);
}
