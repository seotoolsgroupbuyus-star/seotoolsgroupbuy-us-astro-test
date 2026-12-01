/**
 * Homepage Section 6 — Toolsurf Group Buy Guide layout.
 * Derive navigation and articles from the six existing CMS H2 content blocks.
 * Original headings, paragraphs, lists and inline links are not rewritten.
 */
const htmlEscape=value=>String(value).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

/* Exact Google Doc paragraphs and lists in the existing guide. */
const approvedGuideTopics=[{"heading":"Individual Accounts: What Should You Check?","content":["If you will be using an individual account, arrange for the software you will be using to have individual account access.","A single account is relevant if you require a separate logon, workspace, settings, or access. These features are dependent on software and subscription, however.","Before purchasing, confirm:","* Whether or not the chosen application is on an individual account.","* What features and constraints are there?","* If the account is provided by software provider or otherwise.","* What happens if Access no longer works?","* If the software provider requires payment for a subscription, whether the subscription is being adhered to.","* The total price, duration and terms for renewal and cancellation.","Not all packages contain the same type of account. Please verify the existing accounts and rates prior to placing the order."]},{"heading":"How to Choose the Best Group Buy SEO Tools","content":["The best group buy SEO tools service is the one that does not impose any undue hassle or cost.","* Begin with work load. Different bloggers and SEO agencies may find different tools useful, such as keyword research tools and content tools for bloggers, or backlink analysis tools, competitor research, and technical audits for SEO agencies.","* Compare the tools used in practice. There can be different applications in two plans with the same name. Check out the list before deciding.","* Review the account setup. If individual access is required, ensure that there is individual access for the tools to be used.","* Check the total expense. Compare billing period, renewal cost, extra fees and cancellation policy. Avoid taking any discounts/coupons unless it is in the current offer and the terms are clearly stated.","* Consider long-term reliability. Before deciding, check the support process, account conditions and software terms.","The low price factor comes with only when the service offers you access in your desired fashion."]},{"heading":"Are Cheap Group Buy SEO Tools Worth It?","content":["Budget-friendly group buy SEO tools may be beneficial for freelance writers, pupils, bloggers, and small companies looking to manage software costs. But the cheapest isn't necessarily the best.","Compare the cost and features that you are going to use. Think about the type of account you need, if software allows you to use the product in the way you want, and if you can seek assistance if you run into an access problem.","If you only need one platform, then an individual subscription or a free platform might be preferable. For instance, Google Search Console can offer info to any website owner about their site's performance in Google Search.","The aim is not to adopt a large number of applications, but to select those that will be useful at an affordable price."]}];
function renderApprovedGuideTopic(topic){
 const esc=htmlEscape;
 const idx=topic.content.findIndex(line=>line.startsWith('* '));
 const before=idx<0?topic.content:topic.content.slice(0,idx);
 const after=idx<0?[]:topic.content.slice(idx).filter(line=>!line.startsWith('* '));
 const list=idx<0?[]:topic.content.filter(line=>line.startsWith('* '));
 const paragraphs=lines=>lines.map(line=>line==='Before purchasing, confirm:'?'<h3>'+esc(line)+'</h3>':'<p class="s4-content__p">'+esc(line)+'</p>').join('');
 return '<h2 class="s4-content__h2">'+esc(topic.heading)+'</h2>'+paragraphs(before)+
 (list.length?'<ul class="s4-content__ul us6-account-checklist">'+list.map(line=>'<li>'+esc(line.slice(2))+'</li>').join('')+'</ul>':'')+paragraphs(after);
}
export function upgradeHomeGuide(markup){
 const start=markup.indexOf('<section class="s4-content">');
 if(start<0)return markup;
 const end=markup.indexOf('</section>',start);
 if(end<0)return markup;
 const original=markup.slice(start,end+10);
 const match=original.match(/^<section class="s4-content">\s*<div class="s4-container">\s*<div class="s4-content__inner">([\s\S]*?)<\/div>\s*<\/div>\s*<\/section>$/);
 if(!match)return markup;
 const blocks=match[1].split(/<hr class="s4-content__hr"\s*\/>/);
 if(blocks.length!==6)return markup;
 approvedGuideTopics.forEach(topic=>blocks.push(renderApprovedGuideTopic(topic)));
 if(blocks.length!==9)return markup;
 // Update only legacy guide claims while retaining all six original guide articles.
 const legacyCorrections=[["Don't risk it with shady SEO tools. We offer 100% legit, legally purchased tools with no shared logins, so you can trust us to keep your account safe and secure.","Before purchasing, confirm whether the application uses shared or individual account access, what features are available, and which software terms apply."],["PREMIUM SUPPORT and LOWEST PRICES.","Review support options and compare the total price before ordering."],["We're the top choice for sharing SEO tools. Get the latest technology, expert help, and smooth service, so you can focus on growing your online presence.","Compare the tools included in each package, account access conditions, and available support before choosing."],["You can get the best SEO tools from Seotoolsgroupbuy. Our service is ideal for digital marketers. We've got 90+ tools, and we offer the best prices and most reliable service out there.","Explore the available SEO and digital marketing tools, and compare package features and access conditions for your work."],["You'll save a lot of money when you join Group SEO Tools. We are top and best SEO Group Buy company in the world.","Compare the total cost of the package with the individual subscriptions for the tools you actually need."],["Our Group Buy Tools give you access to 90+ top-tier tools, including exclusive ones you won't find anywhere else. Perfect for small to medium websites and SEO experts—get the power you need, for less!","Check the current tools list and the features included in the selected package before placing an order."],["Start At $4.99 per month","Check Current Plan Prices"],["SEO Tools Group Buy offers affordable, reliable SEO tools with premium features starting at just <span class=\"s4-content__strong\">$4.99 per month</span>. Our platform is a strong choice for SEO professionals, bloggers, and marketers around the world.","Prices vary by plan and application. Check the current pricing page for the total cost, renewal terms, and included tools before ordering."],["Get access to top-notch SEO tools for a stable and reliable service at an unbeatable price. Available in more than 50 countries, including the US, UK, and Europe. It has a strong history of stability and reliability.","Before ordering, check the available tools, payment options for your country, account conditions and support process."],["SEO Tools Group Buy is a trusted provider of high-quality SEO tools. We offer discounts and expert advice to help you succeed.","Review the current plans and support information. Only use discounts or coupons when they are published as an active offer."],["If you are new to the SEO field and want to use SEO tools but don't have the thousands of dollars to spend on tools, join SEO Group Buy. It's the best and cheapest option for you, especially if you cannot afford expensive tools.","If you are new to SEO, compare the tools you need, their account conditions and total cost before choosing a plan."],["Many providers of group buy SEO tools maintain high uptime and service reliability.","Before deciding, check the support process, account conditions and software terms."]];
 for(let i=0;i<6;i++)for(const [oldText,newText] of legacyCorrections){
   if(blocks[i].includes(oldText))blocks[i]=blocks[i].replace(oldText,newText);
 }
 const headings=blocks.map(block=>block.match(/<h2 class="s4-content__h2">([\s\S]*?)<\/h2>/));
 if(headings.some(h=>!h))return markup;
 const linkItems=headings.map((h,i)=>'<li><a href="#us-guide-'+(i+1)+'"'+(i===0?' aria-current="true"':'')+'>'+h[1]+'</a></li>').join('');
 const railItems=headings.map((h,i)=>'<li><a href="#us-guide-'+(i+1)+'">'+h[1]+'</a></li>').join('');
 const content=blocks.map((block,i)=>{
   const article=block.replace(/<h2 class="s4-content__h2">/, '<h2 class="s4-content__h2 us6-heading" id="us6-heading-'+(i+1)+'">');
   return '<section class="us6-article" id="us-guide-'+(i+1)+'" aria-labelledby="us6-heading-'+(i+1)+'">'+article+'</section>';
 }).join('');
 const guide='<section class="us6-guide section-alt" id="us-group-guide" aria-label="Group buy SEO tools guide"><div class="us6-container us6-guide-shell"><nav class="us6-guide-nav" aria-label="Group buy guide"><p>Group buy guide</p><ol>'+linkItems+'</ol></nav><div class="us6-guide-main"><nav class="us6-guide-rail" aria-label="Guide quick links"><ol>'+railItems+'</ol></nav>'+content+'</div></div></section>';
 return markup.slice(0,start)+guide+markup.slice(end+10);
}
