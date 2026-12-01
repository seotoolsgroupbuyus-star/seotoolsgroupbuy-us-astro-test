/* Homepage Group Buy Guide: compact single-article tabs with intact source articles. */
(function(){
 function init(){
  document.querySelectorAll('.us6-guide').forEach(root=>{
   if(root.dataset.guideTabsReady==='true')return;
   const articles=[...root.querySelectorAll('.us6-guide-main > .us6-article')];
   const links=[...root.querySelectorAll('.us6-guide-nav a, .us6-guide-rail a')];
   if(articles.length<2||!links.length)return;
   const ids=new Set(articles.map(article=>article.id));
   const validId=()=>{const id=decodeURIComponent(window.location.hash.slice(1));return ids.has(id)?id:articles[0].id};
   function select(id,fromClick){
    if(!ids.has(id))return;
    articles.forEach(article=>{article.hidden=article.id!==id;});
    links.forEach(link=>{const selected=link.getAttribute('href')==='#'+id;
     if(selected)link.setAttribute('aria-current','true');else link.removeAttribute('aria-current');
    });
    if(fromClick){
     window.history.replaceState(null,'','#'+id);
     // Keep reader near the guide; don't jump to a stale, formerly long article offset.
     const rect=root.getBoundingClientRect();
     if(rect.top<0||rect.top>window.innerHeight*.6)root.scrollIntoView({behavior:'smooth',block:'start'});
    }
   }
   links.forEach(link=>link.addEventListener('click',event=>{
    const href=link.getAttribute('href')||'',id=href.slice(1);
    if(!ids.has(id))return;
    event.preventDefault();
    select(id,true);
   }));
   root.dataset.guideTabsReady='true';
   root.classList.add('us6-tabs-ready');
   select(validId(),false);
   window.addEventListener('hashchange',()=>{const id=validId();if(ids.has(window.location.hash.slice(1)))select(id,false)});
  });
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
