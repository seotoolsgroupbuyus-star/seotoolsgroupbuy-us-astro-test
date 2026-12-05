/* Shop catalog search and category browsing for all published product records.
 * Cards are prerendered for crawlability; JS filters the full set, not homepage highlights.
 * Query URLs (/shop/?search=...) work from homepage and via direct navigation. */
(function(){
  const root=document.querySelector('[data-static-marketplace]');
  if(!root)return;
  const grid=root.querySelector('[data-static-grid]');
  const more=root.querySelector('[data-static-more]');
  const moreWrap=root.querySelector('[data-static-more-wrap]');
  const tabs=Array.from(root.querySelectorAll('[data-static-tab]'));
  const search=root.querySelector('[data-static-search]');
  const form=root.querySelector('[data-static-search-form]');
  const clear=root.querySelector('[data-static-clear]');
  const count=root.querySelector('[data-static-result-count]');
  const empty=root.querySelector('[data-static-empty]');
  if(!grid||!more||!moreWrap||!search||!form||!clear||!count||!empty)return;

  const cards=Array.from(grid.querySelectorAll('[data-static-card]'));
  const pageSize=20;
  const normalize=value=>String(value||'').normalize('NFKD').toLowerCase()
    .replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
  const words=value=>normalize(value).split(/\s+/).filter(Boolean);
  const entries=cards.map(card=>({
    card,
    words:words(card.dataset.search||card.textContent)
  }));
  const allowed=tabs.map(t=>t.dataset.staticTab);
  const params=new URLSearchParams(location.search);
  let term=String(params.get('search')||'').trim();
  let active=term?'all':allowed.includes(params.get('tab'))?params.get('tab'):'all';
  let shown=pageSize;
  search.value=term;

  function matches(entry,terms){
    if(!terms.length)return true;
    return terms.every(t=>entry.words.some(word=>t.length<=2?word===t:word.startsWith(t)));
  }
  function updateUrl(){
    const next=new URL(location.href);
    if(term)next.searchParams.set('search',term);
    else next.searchParams.delete('search');
    if(active==='all'||term)next.searchParams.delete('tab');
    else next.searchParams.set('tab',active);
    history.replaceState(null,'',next.pathname+next.search+next.hash);
  }
  function render(){
    const query=words(term);
    const filtered=entries.filter(entry=>
      (active==='all'||entry.card.dataset.tab===active)&&matches(entry,query));
    const visible=filtered.slice(0,shown);
    grid.replaceChildren(...visible.map(x=>x.card));
    tabs.forEach(a=>{
      const selected=a.dataset.staticTab===active;
      a.classList.toggle('is-active',selected);
      a.setAttribute('aria-current',selected?'page':'false');
    });
    const remaining=Math.max(0,filtered.length-visible.length);
    moreWrap.hidden=remaining===0;
    moreWrap.style.display=remaining===0?'none':'';
    more.textContent='Load More ('+remaining+' more tools)';
    clear.hidden=!term;
    empty.hidden=filtered.length!==0;
    const number=filtered.length;
    count.textContent=term
      ?number+' matching '+(number===1?'tool':'tools')+' for "'+term+'"'
      :active==='all'
        ?'Browse all '+number+' available tools'
        :number+' '+active+' '+(number===1?'tool':'tools');
  }

  function applySearch(value){
    term=String(value||'').trim();
    active='all'; // Search is site-wide; do not silently restrict it to a category.
    shown=pageSize;
    updateUrl();
    render();
  }
  search.addEventListener('input',()=>applySearch(search.value));
  search.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&search.value){
      event.preventDefault();
      search.value='';
      applySearch('');
    }
  });
  form.addEventListener('submit',event=>{
    event.preventDefault();
    applySearch(search.value);
    if(term&&count)count.scrollIntoView({block:'nearest'});
  });
  clear.addEventListener('click',()=>{
    search.value='';
    applySearch('');
    search.focus();
  });
  tabs.forEach(a=>a.addEventListener('click',event=>{
    event.preventDefault();
    active=a.dataset.staticTab;
    term='';
    search.value='';
    shown=pageSize;
    updateUrl();
    render();
  }));
  more.addEventListener('click',()=>{shown+=pageSize;render()});
  window.addEventListener('popstate',()=>{
    const q=new URLSearchParams(location.search);
    term=String(q.get('search')||'').trim();
    active=term?'all':allowed.includes(q.get('tab'))?q.get('tab'):'all';
    search.value=term;
    shown=pageSize;
    render();
  });
  render();
})();
