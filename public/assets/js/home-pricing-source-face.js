/* Recompose the EXISTING homepage pricing front only. CMS plan values and flip backs stay intact. */
(function(){
 const section=document.querySelector('body.home #pricing-plans');if(!section)return;
 // Style shipped with this component, so cached external CSS cannot leave default buttons.
 if(!document.getElementById('us3-guide-inline-style')){
   const style=document.createElement('style');style.id='us3-guide-inline-style';
   style.textContent=`
     #pricing-plans .us3-guide-selector{display:block;margin-top:22px;padding-top:20px;border-top:1px solid #d9ebe7;font-family:inherit}
     #pricing-plans .us3-guide-selector__nav{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:10px!important;width:100%;align-items:stretch}
     #pricing-plans button.us3-guide-selector__option{appearance:none!important;-webkit-appearance:none!important;display:flex!important;align-items:center;justify-content:center;text-align:center!important;white-space:normal!important;overflow-wrap:break-word;min-width:0!important;width:100%!important;min-height:66px!important;padding:13px 11px!important;border:1px solid #cce3df!important;border-radius:13px!important;background:#fff!important;color:#10233e!important;box-shadow:0 2px 7px rgba(16,35,62,.035)!important;font:700 13px/1.4 Arial,Helvetica,sans-serif!important;cursor:pointer!important;transition:background .2s ease,border-color .2s ease,box-shadow .2s ease}
     #pricing-plans button.us3-guide-selector__option:hover,#pricing-plans button.us3-guide-selector__option:focus-visible{border-color:#0d9488!important;background:#edf9f6!important;outline-offset:2px}
     #pricing-plans button.us3-guide-selector__option.is-active{background:#e4f6f2!important;border:2px solid #0d9488!important;color:#08756b!important;box-shadow:0 3px 11px rgba(13,148,136,.12)!important}
     #pricing-plans .us3-guide-selector__detail{display:block!important;box-sizing:border-box!important;margin-top:13px!important;padding:19px 21px!important;border:1px solid #d3e8e3!important;border-radius:14px!important;background:#fff!important;color:#10233e!important;box-shadow:0 2px 8px rgba(16,35,62,.025)}
     #pricing-plans .us3-guide-selector__detail h4{display:block;font:800 16px/1.45 Arial,Helvetica,sans-serif!important;color:#10233e!important;margin:0 0 9px!important}
     #pricing-plans .us3-guide-selector__detail p{font:400 14px/1.75 Arial,Helvetica,sans-serif!important;color:#536277!important;margin:0!important;max-width:none!important}
     @media(max-width:900px){#pricing-plans .us3-guide-selector__nav{grid-template-columns:repeat(2,minmax(0,1fr))!important}}
     @media(max-width:520px){#pricing-plans .us3-guide-selector__nav{grid-template-columns:1fr!important}#pricing-plans button.us3-guide-selector__option{min-height:48px!important}#pricing-plans .us3-guide-selector__detail{padding:16px!important}}
     @media(prefers-reduced-motion:reduce){#pricing-plans button.us3-guide-selector__option{transition:none}}
   `;
   document.head.append(style);
 }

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