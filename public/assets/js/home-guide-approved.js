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
   // Match the work-shelves interaction: hover instantly changes the visible article.
   // Event delegation works for the text and the numbered marker area alike.
   [root.querySelector('.us6-guide-nav'),root.querySelector('.us6-guide-rail')].filter(Boolean).forEach(nav=>{
    nav.addEventListener('pointerover',event=>{
     if(event.pointerType==='touch')return;
     const link=event.target.closest('a[href^="#us-guide-"]');
     if(link&&nav.contains(link))select(link.getAttribute('href').slice(1),false);
    });
    nav.addEventListener('focusin',event=>{
     const link=event.target.closest('a[href^="#us-guide-"]');
     if(link&&nav.contains(link))select(link.getAttribute('href').slice(1),false);
    });
   });
   // Section-wide wheel switching. Long content scrolls normally inside the article panel.
   // At the content boundary a further wheel gesture opens the next or previous topic.
   let lastWheelAt=0;
   let wheelAccum=0;
   let lastWheelDirection=0;
   const panel=root.querySelector('.us6-guide-main');
   root.addEventListener('wheel',event=>{
    if(event.ctrlKey||Math.abs(event.deltaY)<2||!panel)return;
    if(event.target.closest('button,input,textarea,select'))return;
    const rect=root.getBoundingClientRect();
    if(rect.bottom<window.innerHeight*.1||rect.top>window.innerHeight*.9)return;
    const direction=event.deltaY>0?1:-1;
    const active=articles.findIndex(article=>!article.hidden);
    const next=active+direction;
    if(next<0||next>=articles.length)return;
    const overNav=!!event.target.closest('.us6-guide-nav,.us6-guide-rail');
    const panelScrollable=panel.scrollHeight>panel.clientHeight+3;
    const hasMore=direction>0?panel.scrollTop+panel.clientHeight<panel.scrollHeight-3:panel.scrollTop>3;
    // Reading the full long-form article takes priority when scrolling over its body.
    if(!overNav&&panelScrollable&&hasMore)return;
    event.preventDefault();
    const now=performance.now();
    if(direction!==lastWheelDirection){wheelAccum=0;lastWheelDirection=direction;}
    wheelAccum+=Math.abs(event.deltaY);
    if(now-lastWheelAt<350)return;
    if(wheelAccum<24)return;
    wheelAccum=0;
    lastWheelAt=now;
    select(articles[next].id,false);
    panel.scrollTop=direction>0?0:panel.scrollHeight;
   },{passive:false});
   // Support arrow keys on the navigation, without altering standard document scroll.
   links.forEach(link=>link.addEventListener('keydown',event=>{
    if(event.key!=='ArrowDown'&&event.key!=='ArrowUp')return;
    const active=articles.findIndex(article=>!article.hidden);
    const next=Math.max(0,Math.min(articles.length-1,active+(event.key==='ArrowDown'?1:-1)));
    event.preventDefault();
    select(articles[next].id,false);
    const focusLink=links.find(a=>a.closest('nav')===link.closest('nav')&&a.getAttribute('href')==='#'+articles[next].id);
    if(focusLink)focusLink.focus({preventScroll:true});
   }));
   root.dataset.guideTabsReady='true';
   root.classList.add('us6-tabs-ready');
   select(validId(),false);
   window.addEventListener('hashchange',()=>{const id=validId();if(ids.has(window.location.hash.slice(1)))select(id,false)});
  });
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
