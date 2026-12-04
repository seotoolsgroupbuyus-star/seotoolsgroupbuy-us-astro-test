
(()=>{const root=document.querySelector('.us-s2-store');if(!root)return;const cards=[...root.querySelectorAll('.us-s2-card')],tabs=[...root.querySelectorAll('[data-filter]')],search=root.querySelector('#us-s2-search'),more=root.querySelector('.us-s2-more-button'),wrap=root.querySelector('.us-s2-more'),count=root.querySelector('#us-s2-count'),empty=root.querySelector('.us-s2-empty'),finder=root.querySelector('.us-s2-plan-finder'),finderText=finder?.querySelector('.us-s2-plan-finder__text');root.querySelector('form')?.addEventListener('submit',e=>e.preventDefault());let filter='All Tools',limit=20;function matches(card){return (filter==='All Tools'||card.dataset.cat===filter)&&card.dataset.name.replace(/\$/g,'s').includes(search.value.trim().toLowerCase().replace(/\$/g,'s'))}function render(){const filtered=cards.filter(matches);let shown=0;cards.forEach(c=>{const visible=filtered.includes(c)&&filtered.indexOf(c)<limit;c.hidden=!visible;c.style.display=visible?'grid':'none';if(visible)shown++});const remaining=filtered.length-shown;
if(finder&&finderText){
 const term=search.value.trim();
 const targeted=term.length>=2&&filtered.length>0;
 finder.hidden=!targeted;
 if(targeted){
  if(filtered.length===1){
   let plans=[];try{plans=JSON.parse(filtered[0].dataset.plans||'[]')}catch{}
   const label=filtered[0].querySelector('.us-s2-tool-name')?.textContent||'This tool';
   finderText.textContent=plans.length?label+' is listed in: '+plans.join(', '):'Plan inclusion for '+label+' is not confirmed. Review available plans.';
  }else{
   finderText.textContent=filtered.length+' matching tools. Select a tool to check its plan, or review all plans below.';
  }
 }
}
count.textContent=filtered.length+' tools';wrap.hidden=remaining<=0;more.textContent=remaining>0?'Load More ('+remaining+' more tools)':'Load More';empty.hidden=filtered.length>0;tabs.forEach(t=>{const on=t.dataset.filter===filter;t.classList.toggle('active',on);t.setAttribute('aria-pressed',String(on));t.tabIndex=0});}tabs.forEach(t=>t.addEventListener('click',()=>{filter=t.dataset.filter;limit=20;render()}));search.addEventListener('input',()=>{limit=20;render()});more.addEventListener('click',()=>{limit+=20;render()});render();})();
