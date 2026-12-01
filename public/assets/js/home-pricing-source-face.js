/* Recompose the EXISTING homepage pricing front only. CMS plan values and flip backs stay intact. */
(function(){
 const section=document.querySelector('body.home #pricing-plans');if(!section)return;
 // A single styled note underneath the existing pricing heading; no duplicate heading.
 const grid=section.querySelector('.s3-pricing__grid');
 if(grid && !section.querySelector('.us3-pricing-copy')){
   const note=document.createElement('div');
   note.className='us3-pricing-copy';
   const lines=["The best plan will depend on what you do, what you need to use, and what access you have to your account for each tool.","When picking a package, you'll need to review the tools in the package, the account type, usage conditions, subscription costs, and support offered. If you have to pay for individual account access, ensure that the account access is offered through the particular application and plan before paying."];
   lines.forEach((value,i)=>{
     const p=document.createElement('p');
     p.className=i===0?'us3-pricing-copy__lead':'us3-pricing-copy__detail';
     p.textContent=value;
     note.append(p);
   });
   // Progressive-disclosure pattern adapted to this site's existing pricing section.
   // The original complete text is retained; the six pricing cards are untouched.
   const plans=[{"heading":"Lite Options and Starter Options.","paragraph":"Ideal for those who wish to delve into the fundamentals for smaller tasks. Check the applications that came with it to find out if it meets your major research and content needs."},{"heading":"SEO Research Packages","paragraph":"Try to go for packages that include keyword research, competitor research, backlink research, and combined with other SEO tasks. Don't just pick a plan by name, but look at the tools available."},{"heading":"Content and Writing Packages.","paragraph":"Content professionals and writers may use editing and writing software to help with research, drafting and content enhancement for their blogs and publishers. As a rule, be sure to check what applications are covered before you subscribe."},{"heading":"E-commerce and All-in-One Packages","paragraph":"Those with a more comprehensive requirement can consider packages that encompass multiple software categories such as SEO and e-commerce research. Look through all the tools that are included to find the one that is the best."}];
   const selector=document.createElement('div');
   selector.className='us3-guide-selector';
   const nav=document.createElement('div');
   nav.className='us3-guide-selector__nav';
   nav.setAttribute('aria-label','Compare plan types');
   const detail=document.createElement('div');
   detail.className='us3-guide-selector__detail';
   const heading=document.createElement('h4');
   const paragraph=document.createElement('p');
   detail.append(heading,paragraph);
   const buttons=plans.map((plan,i)=>{
     const button=document.createElement('button');
     button.type='button';
     button.className='us3-guide-selector__option';
     button.textContent=plan.heading;
     button.setAttribute('aria-pressed',i===0?'true':'false');
     button.addEventListener('click',()=>choose(i));
     nav.append(button);
     return button;
   });
   function choose(i){
     buttons.forEach((button,index)=>{
       button.setAttribute('aria-pressed',index===i?'true':'false');
       button.classList.toggle('is-active',index===i);
     });
     heading.textContent=plans[i].heading;
     paragraph.textContent=plans[i].paragraph;
   }
   selector.append(nav,detail);
   note.append(selector);
   choose(0);
   grid.insertAdjacentElement('beforebegin',note);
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