/** Homepage FAQ content from the approved Google Doc; keep original native details design and FAQ link. */
const approvedFaqs=[{"question":"What is SEOToolsGroupBuy.us?","answer":"SEOToolsGroupBuy.us is a website that provides a variety of packages of digital tools, including SEO research, content creation, design, e-commerce, and more. Check out the list of tools and pricing page for up-to-date information on packages."},{"question":"What group buy SEO tools are?","answer":"Group buy SEO tools refer to the services that provide access to certain software in a package or shared cost. Access to accounts and licensing requirements are dependent on the provider. For any kind of individual account, please confirm the arrangement before buying."},{"question":"Do you offer individual SEO tool accounts?","answer":"The need for this purchase journey is individual account accessing. Each application and package will require availability confirmation. Before paying for the tool, check with the provider to confirm it is the right type of account and the cost."},{"question":"Which SEO tools are available?","answer":"The website offers applications for SEO research, backlink analysis, content writing, design, AI and e-commerce. The specific selection is dependent on the current package. Check the tools available page for the current list of tools."},{"question":"How much do group buy SEO tools cost?","answer":"The cost varies based on package and applications. Please check the latest pricing page before ordering. If the price of the tool is not stated in the individual account, request the price of that tool."},{"question":"Are cheap group buy SEO tools a good choice for beginners?","answer":"Consider them if they offer the features you need and are within your budget. For beginners, it's important to understand the type of account, its usage, customer service, and overall expense. Some basic needs may be met with free tools as well."},{"question":"Can I use these tools for client projects?","answer":"Discuss subscription terms and terms of use of the software owner before using for clients. Not all packages allow for commercial use or give the same access rights."},{"question":"Do you offer group buy SEO tools coupons or discount codes?","answer":"Only use a coupon when it's published by the provider and is still active. Check the discount, terms and final price at the checkout. Don't assume that there's a discount code unless you check."},{"question":"Can I cancel my subscription?","answer":"Please read the closing dates for current cancellations before buying. Contact support if the policy isn't specified on the website to verify how the policy works, when future billing will cease and whether there is a refund."},{"question":"Are group buy SEO tools safe?","answer":"Safety relies on the account setup, provider practices, data management, and the initial software's conditions. Please check these conditions before buying. Do not provide client information to tools that do not fit the bill when it comes to privacy and security."},{"question":"Do SEO tools guarantee higher Google rankings?","answer":"No. SEO tools offer research information and suggestions, however they can't ensure improved rankings, traffic or conversion rates. The results will vary depending upon: website, content, competition, technical health, and implementation."},{"question":"What is the difference between shared and individual accounts?","answer":"An arrangement may have more than one user that share a common account with it. Individual account - designed to be used by one person, based on subscription terms of the software. Differences in features, permissions, and privacy features exist among providers."}];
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
