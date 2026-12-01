/* Recompose the EXISTING homepage pricing front only. CMS plan values and flip backs stay intact. */
(function(){
 const section=document.querySelector('body.home #pricing-plans');if(!section)return;
 // One compact document-content box ABOVE the original six plan cards.
 const grid=section.querySelector('.s3-pricing__grid');
 if(grid && !section.querySelector('.us3-plan-overview')){
   const box=document.createElement('div');box.className='us3-plan-overview';
   const heading=document.createElement('h3');heading.textContent='Choose Your SEO Tools Group Buy Plan';box.append(heading);
   const paragraphs=["SEO Title: SEOToolsGroupBuy.us | Affordable Group Buy SEO Tools","The best plan will depend on what you do, what you need to use, and what access you have to your account for each tool.","When picking a package, you'll need to review the tools in the package, the account type, usage conditions, subscription costs, and support offered. If you have to pay for individual account access, ensure that the account access is offered through the particular application and plan before paying."];
   paragraphs.forEach(value=>{const p=document.createElement('p');p.textContent=value;box.append(p)});
   const segments=[{"heading":"Lite Options and Starter Options.","body":"Ideal for those who wish to delve into the fundamentals for smaller tasks. Check the applications that came with it to find out if it meets your major research and content needs."},{"heading":"SEO Research Packages","body":"Try to go for packages that include keyword research, competitor research, backlink research, and combined with other SEO tasks. Don't just pick a plan by name, but look at the tools available."},{"heading":"Content and Writing Packages.","body":"Content professionals and writers may use editing and writing software to help with research, drafting and content enhancement for their blogs and publishers. As a rule, be sure to check what applications are covered before you subscribe."},{"heading":"E-commerce and All-in-One Packages","body":"Those with a more comprehensive requirement can consider packages that encompass multiple software categories such as SEO and e-commerce research. Look through all the tools that are included to find the one that is the best."}];
   const list=document.createElement('div');list.className='us3-plan-overview-content';
   segments.forEach(({heading,body})=>{
     const item=document.createElement('div');item.className='us3-plan-overview-item';
     const label=document.createElement('h4');label.textContent=heading;
     const paragraph=document.createElement('p');paragraph.textContent=body;
     item.append(label,paragraph);list.append(item);
   });
   box.append(list);
   const links=document.createElement('div');links.className='us3-plan-overview-actions';
   [['View Pricing Plans','/pricing-plans/'],['View All Tools','/single-tools-list/']].forEach(([label,href])=>{
      const link=document.createElement('a');link.href=href;link.textContent=label;links.append(link);
   });
   box.append(links);
   grid.insertAdjacentElement('beforebegin',box);
 }

 section.querySelectorAll('.s3-pricing__card-wrap').forEach(wrap=>{
   const front=wrap.querySelector('.s3-pricing__card');if(!front||front.querySelector('.us3-face'))return;
   const name=front.querySelector('.s3-pricing__name'),desc=front.querySelector('.s3-pricing__desc'),price=front.querySelector('.s3-pricing__price-wrap'),tools=front.querySelector('.s3-pricing__tools'),benefits=front.querySelector('.s3-pricing__benefits'),view=front.querySelector('.s3-pricing__view'),cta=front.querySelector('.s3-pricing__btn'),badge=front.querySelector('.s3-pricing__badge');
   if(!name||!price||!benefits||!view||!cta)return;
   const face=document.createElement('div');face.className='us3-face';
   const top=document.createElement('div');top.className='us3-face-top';
   const issuer=document.createElement('span');issuer.className='us3-issuer';issuer.innerHTML='<span class="us3-issuer-mark" aria-hidden="true">✦</span>SEO Tools Group Buy';
   top.append(issuer,name);face.append(top);
   const chip=document.createElement('span');chip.className='us3-face-chip';chip.setAttribute('aria-hidden','true');face.append(chip);
   const bottom=document.createElement('div');bottom.className='us3-face-bottom';
   if(desc)bottom.append(desc);bottom.append(price);if(tools)bottom.append(tools);face.append(bottom);
   const body=document.createElement('div');body.className='us3-body';
   const bodyChip=document.createElement('span');bodyChip.className='us3-body-chip';bodyChip.textContent=(tools?.textContent||'Premium Tools').trim();body.append(bodyChip,benefits,view,cta);
   if(badge)wrap.append(badge);front.replaceChildren(face,body);
   view.setAttribute('aria-label','View included tools for '+name.textContent.trim());
   view.setAttribute('aria-expanded',String(wrap.classList.contains('is-flipped')));
   const back=wrap.querySelector('.s3-pricing__card-back');
   if(back){const hint=back.querySelector('.s3-pricing__card-back-hint');if(hint){hint.tabIndex=0;hint.setAttribute('role','button');hint.setAttribute('aria-label','Return to plan');hint.addEventListener('click',()=>{wrap.classList.remove('is-flipped');view.setAttribute('aria-expanded','false')});hint.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();hint.click()}})}}
   view.addEventListener('click',()=>{requestAnimationFrame(()=>view.setAttribute('aria-expanded',String(wrap.classList.contains('is-flipped'))))});
   wrap.addEventListener('mouseleave',()=>{view.setAttribute('aria-expanded','false')});
 });
})();