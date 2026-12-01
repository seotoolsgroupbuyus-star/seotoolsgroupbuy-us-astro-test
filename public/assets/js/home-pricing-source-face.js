/* Recompose the EXISTING homepage pricing front only. CMS plan values and flip backs stay intact. */
(function(){
 const section=document.querySelector('body.home #pricing-plans');if(!section)return;
 const planCopy={"LITE PLAN":{"price":"$10","count":"20+","tools":"Semrush Guru, Moz Pro, Ubersuggest, Grammarly, QuillBot, Canva, Envato Elements, InVideo","audience":"Starters who mainly need Semrush"},"DESIGNER PLAN":{"price":"$10","count":"15+","tools":"Canva Pro, Envato Elements, Freepik, Storyblocks, CapCut Pro, Leonardo.AI","audience":"Designers, YouTubers and social media managers"},"SMALL PLAN":{"price":"$15","count":"60+","tools":"Semrush Guru, Moz Pro, Majestic, SpyFu, KWFinder, ChatGPT 4, Jasper AI, Helium 10","audience":"Freelancers and bloggers who need SEO, AI and design together"},"WRITER PLAN":{"price":"$15","count":"30+","tools":"ChatGPT 4, Claude AI, Jasper AI, Grammarly, QuillBot, Wordtune, Turnitin, Coursera","audience":"Content writers, copywriters and students"},"AHREEF$ COMBO":{"price":"$25","count":"60+","tools":"Ahrefs, Semrush Guru, Moz Pro, Majestic, SpyFu, ChatGPT 4, Canva Pro, CapCut Pro","audience":"SEO specialists who need Ahrefs and Semrush in one plan"},"MEGA PLAN":{"price":"$50","count":"80+","tools":"Everything in Ahrefs Combo plus Claude AI, SE Ranking, Jungle Scout, Viral Launch, LinkedIn Learning","audience":"Agencies and Amazon sellers"}};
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
   // Word-for-word plan audience and full top-tools line from the supplied document.
   // The original full included-tools list on the flip side is untouched.
   const matched=planCopy[(name.textContent||'').trim()];
   if(matched){
     benefits.replaceChildren();
     const toolLabel=document.createElement('li');
     toolLabel.className='us3-document-tools';
     const strong=document.createElement('strong');strong.textContent='Top tools inside';
     const text=document.createElement('span');text.textContent=matched.tools;
     toolLabel.append(strong,text);
     benefits.append(toolLabel);
   }
   const bodyChip=document.createElement('span');bodyChip.className='us3-body-chip';bodyChip.textContent=matched?matched.audience:(tools?.textContent||'Premium Tools').trim();body.append(bodyChip,benefits,view,cta);
   if(badge)wrap.append(badge);front.replaceChildren(face,body);
   view.setAttribute('aria-label','View included tools for '+name.textContent.trim());
   view.setAttribute('aria-expanded',String(wrap.classList.contains('is-flipped')));
   const back=wrap.querySelector('.s3-pricing__card-back');
   if(back){const hint=back.querySelector('.s3-pricing__card-back-hint');if(hint){hint.tabIndex=0;hint.setAttribute('role','button');hint.setAttribute('aria-label','Return to plan');hint.addEventListener('click',()=>{wrap.classList.remove('is-flipped');view.setAttribute('aria-expanded','false')});hint.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();hint.click()}})}}
   view.addEventListener('click',()=>{requestAnimationFrame(()=>view.setAttribute('aria-expanded',String(wrap.classList.contains('is-flipped'))))});
   wrap.addEventListener('mouseleave',()=>{view.setAttribute('aria-expanded','false')});
 });

 // Full plan-selection guidance stays BELOW the original six-card grid,
 // inside one matching-width box with natural content-driven height.
 const grid=section.querySelector('.s3-pricing__grid');
 if(grid && !section.querySelector('.us3-selection-guide')){
   const guide=document.createElement('aside');
   guide.className='us3-selection-guide';
   guide.setAttribute('aria-labelledby','us3-selection-title');
   const title=document.createElement('h3');
   title.id='us3-selection-title';
   title.textContent='Choose Your SEO Tools Group Buy Plan';
   guide.append(title);
   const intro=["The best plan will depend on what you do, what you need to use, and what access you have to your account for each tool.","When picking a package, you'll need to review the tools in the package, the account type, usage conditions, subscription costs, and support offered. If you have to pay for individual account access, ensure that the account access is offered through the particular application and plan before paying."];
   const packageNote=document.createElement('p');packageNote.className='us3-selection-intro';packageNote.textContent="Our plans exist for people who want cheap group buy SEO tools without cracked software or shady downloads. Every plan is billed monthly, per person, and you can cancel at any time.";guide.append(packageNote);
   intro.forEach(text=>{const p=document.createElement('p');p.className='us3-selection-intro';p.textContent=text;guide.append(p)});
   const rows=document.createElement('div');rows.className='us3-selection-grid';
   const groups=[["Lite Options and Starter Options.","Ideal for those who wish to delve into the fundamentals for smaller tasks. Check the applications that came with it to find out if it meets your major research and content needs."],["SEO Research Packages","Try to go for packages that include keyword research, competitor research, backlink research, and combined with other SEO tasks. Don't just pick a plan by name, but look at the tools available."],["Content and Writing Packages.","Content professionals and writers may use editing and writing software to help with research, drafting and content enhancement for their blogs and publishers. As a rule, be sure to check what applications are covered before you subscribe."],["E-commerce and All-in-One Packages","Those with a more comprehensive requirement can consider packages that encompass multiple software categories such as SEO and e-commerce research. Look through all the tools that are included to find the one that is the best."]];
   groups.forEach(([heading,text])=>{
      const article=document.createElement('article');article.className='us3-selection-item';
      const h=document.createElement('h4');h.textContent=heading;
      const p=document.createElement('p');p.textContent=text;
      article.append(h,p);rows.append(article);
   });
   guide.append(rows);
   const links=document.createElement('p');links.className='us3-selection-links';
   const pricing=document.createElement('a');pricing.href='/pricing-plans/';pricing.textContent='View Pricing Plans';
   const all=document.createElement('a');all.href='/single-tools-list/';all.textContent='View All Tools';
   links.append(pricing,all);guide.append(links);
   grid.insertAdjacentElement('afterend',guide);
 }
})();