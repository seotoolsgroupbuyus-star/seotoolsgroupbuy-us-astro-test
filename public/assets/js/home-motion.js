/* Homepage-only, opt-in scroll reveals. Never hides content if unsupported. */
(function(){
  'use strict';
  if(!document.body.classList.contains('home'))return;
  if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const selectors=['.us-s2-store','.stgb-home-white-wrap','.s4-content','.stgb-home-guide','.stgb-home-faq'];
  const nodes=[...new Set(selectors.flatMap(selector=>[...document.querySelectorAll('main '+selector)]))]
    .filter(node=>!node.classList.contains('stgb-reveal')&&!node.closest('.stgb-reveal')&&node.getBoundingClientRect().top>window.innerHeight*.95);
  if(!nodes.length)return;
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      entry.target.classList.remove('hm-reveal-pending');
      entry.target.classList.add('hm-reveal-visible');
      observer.unobserve(entry.target);
    }
  },{threshold:.08,rootMargin:'0px 0px 75px 0px'});
  for(const node of nodes){node.classList.add('hm-reveal-pending');observer.observe(node);}
  window.addEventListener('pagehide',()=>{for(const node of nodes)node.classList.remove('hm-reveal-pending');observer.disconnect();},{once:true});
})();