/* DigitaVision shelf model: hover to preview, scroll to follow, click/keyboard/touch to select. */
(function(){
 'use strict';
 function init(){
  const root=document.getElementById('work-by-tool');
  if(!root||root.dataset.dvReady==='1')return;
  root.dataset.dvReady='1';
  const items=Array.from(root.querySelectorAll('.dv-shelf-item'));
  const stage=root.querySelector('.dv-stage__content');
  const title=root.querySelector('#dv-work-active-title');
  const copy=root.querySelector('#dv-work-active-copy');
  const number=root.querySelector('#dv-work-number');
  const count=root.querySelector('#dv-work-count');
  const path=root.querySelector('#dv-work-path');
  const records=[{"title":"SEO Research and Keyword Analysis","text":"Discover tools to research keywords, analyze search competitors, research content opportunities, and review website performance. Apply these learnings to strategically plan content and make informed decisions on your SEO campaign."},{"title":"Backlink Analysis Tools","text":"Research for backlinks using tools to review referring domains, check competitor back links profile, and find link building opportunities. Choose a package with the necessary features for your work."},{"title":"Web site audit and technical optimization.","text":"Technical SEO tools are used to discover problems with the website's page titles, page crawlability, internal links, redirects, and more. Identify issues and prioritise improvements using audit information."},{"title":"Content Writing and Optimization Tools","text":"Discuss the options available for writing, grammar, readability and on page optimization tools. While these applications can aid your workflow, published content should always be verified for accuracy, originality, and usefulness."},{"title":"Amazon and E-commerce Research","text":"There are different insights that online sellers require from traditional website owners. Product research, finding keywords, competitor listing and market opportunities are just a few of the areas where e-commerce research tools can assist you. Please consult the chosen plan for applications available."},{"title":"AI, Design and Productivity Tools","text":"Explore the types of software that can be used for AI-assisted writing, graphic design, video production, and digital content creation. To make sure, check out the list of tools that are currently available to see which ones are suitable for your needs."}];
  let active=-1;
  let hovering=false;
  let scrollScheduled=false;
  function activate(i){
   if(!records[i]||i===active)return;
   active=i;
   items.forEach((item,n)=>{
    const chosen=n===i;
    item.classList.toggle('is-active',chosen);
    item.querySelector('.dv-shelf').setAttribute('aria-pressed',String(chosen));
   });
   const formatted=String(i+1).padStart(2,'0');
   title.textContent=records[i].title;
   copy.textContent=records[i].text;
   number.textContent=formatted;
   count.textContent=formatted+' / 06';
   path.textContent='~/tools/'+formatted;
   if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    stage.style.animation='none';
    void stage.offsetWidth;
    stage.style.animation='';
   }
  }
  function selectByScroll(){
    scrollScheduled=false;
    if(hovering||!root.getBoundingClientRect)return;
    const bounds=root.getBoundingClientRect();
    if(bounds.bottom<window.innerHeight*.12||bounds.top>window.innerHeight*.88)return;
    const reference=Math.max(120,window.innerHeight*.38);
    let closest=0,best=Infinity;
    items.forEach((item,index)=>{
      const rect=item.getBoundingClientRect();
      const distance=Math.abs((rect.top+rect.bottom)/2-reference);
      if(distance<best){best=distance;closest=index}
    });
    activate(closest);
  }
  items.forEach((item,index)=>{
   const button=item.querySelector('.dv-shelf');
   item.addEventListener('mouseenter',()=>{hovering=true;activate(index)});
   item.addEventListener('pointerenter',()=>{hovering=true;activate(index)});
   button.addEventListener('focus',()=>{hovering=true;activate(index)});
   button.addEventListener('click',()=>activate(index));
  });
  // Event delegation handles nested labels/spans and mouse movement reliably.
  const list=root.querySelector('.dv-shelf-list');
  list.addEventListener('mouseover',event=>{
    const item=event.target.closest('.dv-shelf-item');
    if(!item||!list.contains(item))return;
    const index=items.indexOf(item);
    if(index!==-1){hovering=true;activate(index);}
  });
  list.addEventListener('pointerover',event=>{
    const item=event.target.closest('.dv-shelf-item');
    if(!item||!list.contains(item))return;
    const index=items.indexOf(item);
    if(index!==-1){hovering=true;activate(index);}
  });
  list.addEventListener('pointerleave',()=>{hovering=false});
  list.addEventListener('focusout',event=>{
   if(!list.contains(event.relatedTarget))hovering=false;
  });
  const onScroll=()=>{
   if(scrollScheduled)return;
   scrollScheduled=true;
   requestAnimationFrame(selectByScroll);
  };
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onScroll,{passive:true});
  activate(0);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
 else init();
})();