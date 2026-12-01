/**
 * Pricing flip: one click handler per card, smooth 3D turn and reliable return.
 * Works with original six homepage cards and other pricing instances.
 */
(function(){
 'use strict';
 function init(){
   document.querySelectorAll('.s3-pricing__card-wrap').forEach(function(wrap){
     if(wrap.dataset.pricingFlipReady==='1')return;
     const view=wrap.querySelector('.s3-pricing__view');
     const inner=wrap.querySelector('.s3-pricing__card-inner');
     const back=wrap.querySelector('.s3-pricing__card-back');
     if(!view||!inner||!back)return;
     wrap.dataset.pricingFlipReady='1';
     const name=wrap.querySelector('.s3-pricing__name')?.textContent?.trim()||'plan';
     const hint=back.querySelector('.s3-pricing__card-back-hint');
     const list=back.querySelector('.s3-pricing__card-back-list');
     let running=null;
     function setFlip(open){
       const already=wrap.classList.contains('is-flipped');
       if(open===already && !running)return;
       const from=running ? parseFloat(getComputedStyle(inner).transform.split(',').at(-2)) : null;
       // Canceling old animation allows reversing direction mid-turn.
       if(running){running.cancel();running=null;}
       const computed=getComputedStyle(inner).transform;
       let currentAngle=already?180:0;
       if(computed && computed!=='none'){
         const match=computed.match(/^matrix3d\((.+)\)$/);
         if(match){const vals=match[1].split(',').map(Number);currentAngle=Math.atan2(vals[8],vals[0])*180/Math.PI;}
         else {const m=computed.match(/^matrix\((.+)\)$/);if(m){const vals=m[1].split(',').map(Number);currentAngle=Math.atan2(vals[2],vals[0])*180/Math.PI;}}
       }
       const destination=open?180:0;
       wrap.classList.toggle('is-flipped',open);
       view.setAttribute('aria-expanded',String(open));
       if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches && typeof inner.animate==='function'){
         const animation=inner.animate([{transform:'rotateY('+currentAngle+'deg)'},{transform:'rotateY('+destination+'deg)'}],{duration:Math.max(160,Math.round(680*Math.abs(destination-currentAngle)/180)),easing:'cubic-bezier(.22,.61,.36,1)'});
         running=animation;
         const clear=()=>{if(running===animation)running=null};
         animation.addEventListener('finish',clear,{once:true});
         animation.addEventListener('cancel',clear,{once:true});
       }
     }
     view.setAttribute('aria-expanded','false');
     view.setAttribute('aria-label','View included tools for '+name);
     view.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();setFlip(true)});
     wrap.addEventListener('mouseleave',()=>setFlip(false));
     // Touch / keyboard users have a visible, focusable manual return.
     let backButton=back.querySelector('.s3-pricing__back-button');
     if(!backButton){
       backButton=document.createElement('button');
       backButton.type='button';
       backButton.className='s3-pricing__back-button';
       backButton.textContent='← Back to plan';
       back.insertBefore(backButton,back.firstChild);
     }
     backButton.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();setFlip(false);view.focus({preventScroll:true})});
     if(hint){
       hint.textContent='Move your mouse away or use Back to plan';
       hint.addEventListener('click',()=>setFlip(false));
     }
     if(list)list.addEventListener('wheel',e=>{
       const top=list.scrollTop<=0,bottom=list.scrollTop+list.clientHeight>=list.scrollHeight-1;
       if(!((e.deltaY<0&&top)||(e.deltaY>0&&bottom)))e.stopPropagation();
     },{passive:true});
     wrap.addEventListener('focusout',e=>{
       if(!wrap.contains(e.relatedTarget))setFlip(false);
     });
   });
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
 else init();
})();