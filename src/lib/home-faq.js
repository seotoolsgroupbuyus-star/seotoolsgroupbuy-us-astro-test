/** Homepage FAQ content from the approved Google Doc; keep original native details design and FAQ link. */
const approvedFaqs=[{"question":"What is SEOToolsGroupBuy.us?","answer":"SEOToolsGroupBuy.us is a website that provides a variety of packages of digital tools, including SEO research, content creation, design, e-commerce, and more. Check the current tools list and pricing page for up-to-date package information."},{"question":"What are group buy SEO tools?","answer":"Group buy SEO tools are services that provide access to selected software through packages or shared-cost arrangements. Account access and licensing requirements depend on the provider. If you need an individual account, confirm the arrangement before buying."},{"question":"Do you offer individual SEO tool accounts?","answer":"Individual account availability depends on the application and package. Before paying, confirm with the provider whether the required account type is available and what it costs."},{"question":"Which SEO tools are available?","answer":"The website lists applications for SEO research, backlink analysis, content writing, design, AI, and e-commerce. Availability depends on the package. Check the tools list for the current selection."},{"question":"How much do group buy SEO tools cost?","answer":"Costs vary by package and application. Check the current pricing page before ordering. If an individual tool's price is not listed, ask the provider to confirm it."},{"question":"Are cheap group buy SEO tools a good choice for beginners?","answer":"Consider them if they offer the features you need at a price within your budget. Beginners should check the account type, usage conditions, support options, and total cost. Free tools may also meet some basic needs."},{"question":"Can I use these tools for client projects?","answer":"Review the subscription terms and the software owner's terms of use before using these tools for client projects. Not all packages permit commercial use or provide the same access rights."},{"question":"Do you offer group buy SEO tools coupons or discount codes?","answer":"Use a coupon only if the provider has published it and it is still valid. Check the discount, conditions, and final checkout price. Do not assume a discount code is available without verifying it."},{"question":"Can I cancel my subscription?","answer":"Read the cancellation terms before buying. If they are unclear, contact support to confirm the process, when future billing stops, and whether a refund is available."},{"question":"Are group buy SEO tools safe?","answer":"Safety depends on the account setup, provider practices, data handling, and the software's terms. Review these conditions before buying. Avoid entering sensitive client information into tools without appropriate privacy and security protections."},{"question":"Do SEO tools guarantee higher Google rankings?","answer":"No. SEO tools provide research data and recommendations, but they cannot guarantee improvements in rankings, traffic, or conversions. Results depend on the website, content, competition, technical condition, and implementation."},{"question":"What is the difference between shared and individual accounts?","answer":"Shared accounts may be used by more than one person. Individual accounts are intended for one user, subject to the software's subscription terms. Features, permissions, and privacy protections can differ by provider."}];
const escapeHtml=value=>String(value).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
export function upgradeHomeFaq(markup){
 const begin=markup.indexOf('<section class="s5-faq"');
 if(begin<0)return markup;
 const end=markup.indexOf('</section>',begin);
 if(end<0)return markup;
 let section=markup.slice(begin,end+10);
 const listOpen='<div class="s5-faq__list">';
 const pos=section.indexOf(listOpen);
 if(pos<0)return markup;
 const bodyStart=pos+listOpen.length;
 const bodyEnd=section.indexOf('</div>',bodyStart);
 // The first closing div belongs to a nested answer, not to the list. Locate the
 // closing list marker after the final <details> instead.
 const lastDetails=section.lastIndexOf('</details>');
 const listEnd=section.indexOf('</div>',lastDetails);
 if(bodyEnd<0||lastDetails<0||listEnd<0)return markup;
 const faqsHtml=approvedFaqs.map(({question,answer})=>'<details class="s5-faq__item"><summary class="s5-faq__q">'+escapeHtml(question)+'</summary><div class="s5-faq__a">'+escapeHtml(answer)+'</div></details>').join('\n');
 section=section.slice(0,bodyStart)+'\n'+faqsHtml+'\n'+section.slice(listEnd);
 // Keep the existing header and Browse FAQ link behavior from the design enhancement.
 if(!section.includes('s5-faq__more')){
   const marker='    <div class="s5-faq__list">';
   const replacement='      <a class="s5-faq__more" href="/frequently-asked-questions-faqs-for-an-seo-group-buy/">Browse the full FAQ <span aria-hidden="true">→</span></a>\n    </div>\n\n'+marker;
   section=section.replace('    </div>\n\n'+marker,replacement);
 }
 return markup.slice(0,begin)+section+markup.slice(end+10);
}
