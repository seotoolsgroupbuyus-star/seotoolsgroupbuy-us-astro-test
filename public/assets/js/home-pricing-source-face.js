/* Recompose the EXISTING homepage pricing front only. CMS plan values and flip backs stay intact. */
(function(){
 const section=document.querySelector('body.home #pricing-plans');if(!section)return;
 // Style shipped with this component, so cached external CSS cannot leave default buttons.
 if(!document.getElementById('us3-guide-inline-style')){
   const style=document.createElement('style');style.id='us3-guide-inline-style';
   style.textContent=`
  /* Editorial plan-advice panel after the six untouched cards */
  #pricing-plans .us3-pricing-copy{
    position:relative!important;overflow:hidden!important;
    width:100%!important;max-width:1200px!important;height:auto!important;box-sizing:border-box!important;
    margin:42px auto 0!important;padding:36px 38px 34px!important;
    background:linear-gradient(125deg,#fff 0%,#f2fbf9 100%)!important;
    border:1px solid #c9e5df!important;border-radius:24px!important;
    box-shadow:0 14px 42px rgba(16,35,62,.075)!important;
    color:#10233e!important;
  }
  #pricing-plans .us3-pricing-copy:before{content:none!important}
  #pricing-plans .us3-pricing-copy:after{content:'';position:absolute;top:-130px;right:-100px;width:330px;height:330px;border-radius:50%;background:radial-gradient(circle,rgba(13,148,136,.085),transparent 71%);pointer-events:none}
  #pricing-plans .us3-pricing-copy__lead{position:relative!important;max-width:980px!important;font:800 clamp(18px,1.9vw,23px)/1.47 Arial,Helvetica,sans-serif!important;letter-spacing:-.017em;color:#10233e!important;margin:14px 0 0!important;padding:0!important}
  #pricing-plans .us3-pricing-copy__detail{position:relative!important;max-width:950px!important;font:400 15px/1.78 Arial,Helvetica,sans-serif!important;color:#526579!important;margin:14px 0 0!important;padding:0!important;border:0!important}
  #pricing-plans .us3-pricing-copy__eyebrow{display:inline-flex;align-items:center;gap:9px;font:800 11px/1.3 Arial,Helvetica,sans-serif;letter-spacing:.14em;color:#08776f;text-transform:uppercase}
  #pricing-plans .us3-pricing-copy__eyebrow:before{content:'';display:inline-block;width:22px;height:3px;border-radius:5px;background:#0d9488}
  #pricing-plans .us3-guide-selector{position:relative!important;margin-top:27px!important;padding-top:25px!important;border-top:1px solid #d8e8e5!important}
  #pricing-plans .us3-guide-selector__nav{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:12px!important;width:100%;align-items:stretch}
  #pricing-plans button.us3-guide-selector__option{
    appearance:none!important;-webkit-appearance:none!important;position:relative!important;
    display:flex!important;flex-direction:column!important;justify-content:center!important;align-items:flex-start!important;
    min-width:0!important;width:100%!important;min-height:96px!important;
    padding:17px 18px!important;border:1px solid #d6e6e2!important;border-radius:15px!important;
    background:#fff!important;color:#263b50!important;
    font:800 13px/1.42 Arial,Helvetica,sans-serif!important;text-align:left!important;
    white-space:normal!important;overflow-wrap:anywhere!important;
    box-shadow:0 4px 14px rgba(16,35,62,.035)!important;
    cursor:pointer!important;transition:border-color .2s,background .2s,box-shadow .2s,transform .2s!important;
  }
  #pricing-plans button.us3-guide-selector__option .us3-guide-selector__number{
    display:block!important;margin-bottom:10px!important;font:800 11px/1 Arial,Helvetica,sans-serif!important;
    letter-spacing:.08em;color:#0d9488!important
  }
  #pricing-plans button.us3-guide-selector__option:hover,#pricing-plans button.us3-guide-selector__option:focus-visible{
    border-color:#0d9488!important;background:#f8fdfc!important;box-shadow:0 9px 22px rgba(13,148,136,.10)!important;transform:translateY(-2px)!important
  }
  #pricing-plans button.us3-guide-selector__option.is-active{
    background:#0e766f!important;border-color:#0e766f!important;color:#fff!important;
    box-shadow:0 10px 24px rgba(14,118,111,.18)!important;
  }
  #pricing-plans button.us3-guide-selector__option.is-active .us3-guide-selector__number{color:#b9efe4!important}
  #pricing-plans .us3-guide-selector__detail{
    display:grid!important;grid-template-columns:180px minmax(0,1fr)!important;align-items:center!important;gap:22px!important;
    margin-top:14px!important;padding:26px 28px!important;
    background:#fff!important;border:1px solid #d5e8e3!important;border-radius:17px!important;
    box-shadow:0 5px 18px rgba(16,35,62,.035)!important;
  }
  #pricing-plans .us3-guide-selector__detail-mark{
    width:92px;height:92px;border-radius:22px;display:flex;align-items:center;justify-content:center;
    font:800 31px/1 Arial,Helvetica,sans-serif;color:#0a756d;background:#e8f7f3;border:1px solid #d1ebe5
  }
  #pricing-plans .us3-guide-selector__detail-copy{min-width:0}
  #pricing-plans .us3-guide-selector__detail h4{display:block!important;margin:0 0 9px!important;font:800 19px/1.32 Arial,Helvetica,sans-serif!important;color:#10233e!important}
  #pricing-plans .us3-guide-selector__detail p{margin:0!important;max-width:85ch!important;font:400 14px/1.76 Arial,Helvetica,sans-serif!important;color:#526579!important}
  @media(max-width:980px){#pricing-plans .us3-guide-selector__nav{grid-template-columns:repeat(2,minmax(0,1fr))!important}#pricing-plans .us3-guide-selector__detail{grid-template-columns:100px minmax(0,1fr)!important}}
  @media(max-width:600px){#pricing-plans .us3-pricing-copy{padding:24px 18px!important;margin-top:28px!important;border-radius:18px!important}#pricing-plans .us3-pricing-copy__lead{font-size:18px!important}#pricing-plans .us3-pricing-copy__detail{font-size:14px!important}#pricing-plans .us3-guide-selector__nav{grid-template-columns:1fr 1fr!important;gap:9px!important}#pricing-plans button.us3-guide-selector__option{min-height:96px!important;padding:13px!important;font-size:12px!important}#pricing-plans .us3-guide-selector__detail{grid-template-columns:1fr!important;gap:12px!important;padding:19px!important}#pricing-plans .us3-guide-selector__detail-mark{width:50px;height:50px;border-radius:12px;font-size:20px}}
  @media(max-width:390px){#pricing-plans .us3-guide-selector__nav{grid-template-columns:1fr!important}#pricing-plans button.us3-guide-selector__option{min-height:68px!important}}
  @media(prefers-reduced-motion:reduce){#pricing-plans button.us3-guide-selector__option{transition:none!important;transform:none!important}}
`;
   document.head.append(style);
 }

 // A single styled note underneath the existing pricing heading; no duplicate heading.
 const grid=section.querySelector('.s3-pricing__grid');
 if(grid && !section.querySelector('.us3-pricing-copy')){
   const note=document.createElement('div');
   note.className='us3-pricing-copy';
   const eyebrow=document.createElement('span');eyebrow.className='us3-pricing-copy__eyebrow';eyebrow.textContent='Find your fit';note.append(eyebrow);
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
   const detailMark=document.createElement('div');detailMark.className='us3-guide-selector__detail-mark';detailMark.setAttribute('aria-hidden','true');
   const detailCopy=document.createElement('div');detailCopy.className='us3-guide-selector__detail-copy';detailCopy.append(heading,paragraph);
   detail.append(detailMark,detailCopy);
   const buttons=plans.map((plan,i)=>{
     const button=document.createElement('button');
     button.type='button';
     button.className='us3-guide-selector__option';
     const number=document.createElement('span');number.className='us3-guide-selector__number';number.textContent=String(i+1).padStart(2,'0');
     const label=document.createElement('span');label.textContent=plan.heading;
     button.append(number,label);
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
     detailMark.textContent=String(i+1).padStart(2,'0');
     heading.textContent=plans[i].heading;
     paragraph.textContent=plans[i].paragraph;
   }
   selector.append(nav,detail);
   note.append(selector);
   choose(0);
   grid.insertAdjacentElement('afterend',note);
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