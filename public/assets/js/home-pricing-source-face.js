/* Recompose the EXISTING homepage pricing front only. CMS plan values and flip backs stay intact. */
(function(){
 const section=document.querySelector('body.home #pricing-plans');if(!section)return;
 const planCopy={"SMALL PLAN":{"audience":"Freelancers & bloggers","bullets":["SEO, AI and design together","Keyword and competitor research","Content and creative workflows"]},"AHREEF$ COMBO":{"audience":"SEO specialists","bullets":["Ahrefs and Semrush research","Backlink and competitor analysis","SEO research workflows"]},"MEGA PLAN":{"audience":"Agencies & Amazon sellers","bullets":["All-in-one research workflows","SEO and e-commerce research","Broader multi-tool projects"]},"LITE PLAN":{"audience":"Semrush beginners","bullets":["Starter keyword research","Essential content tasks","Small everyday projects"]},"WRITER PLAN":{"audience":"Writers & students","bullets":["Writing and content research","Editing and grammar tasks","Drafting and optimization"]},"DESIGNER PLAN":{"audience":"Designers & creators","bullets":["Graphics and stock assets","Video and creative work","Social media workflows"]}};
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
   // Replace only the three short front-card highlights; preserve full tool lists on flip backs.
   const matched=planCopy[(name.textContent||'').trim()];
   if(matched){
     benefits.replaceChildren();
     matched.bullets.forEach(text=>{const li=document.createElement('li');li.textContent=text;benefits.append(li)});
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