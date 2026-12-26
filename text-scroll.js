/* Keep all long-form editors compact and independently scrollable.
   No trip data, save events, field identities, or storage keys are changed. */
(()=> {
 'use strict';
 const MAX_HEIGHT=184;
 const states=new WeakMap(),active=new Set();
 // Measure in an invisible native textarea instead of collapsing the focused editor.
 // This keeps the caret and page position stable as text is added or removed.
 const probe=document.createElement('textarea');
 probe.setAttribute('data-korea-scroll-probe','');
 probe.setAttribute('aria-hidden','true');probe.tabIndex=-1;probe.readOnly=true;
 probe.style.cssText='position:fixed!important;left:-20000px!important;top:0!important;visibility:hidden!important;pointer-events:none!important;display:block!important;box-sizing:border-box!important;height:0!important;min-height:0!important;max-height:none!important;margin:0!important;overflow:hidden!important;resize:none!important;';
 document.body.appendChild(probe);
 const measuredStyles=['font-family','font-size','font-weight','font-style','font-stretch','font-variant','line-height','letter-spacing','word-spacing','text-indent','text-transform','text-align','direction','white-space','overflow-wrap','word-break','tab-size','padding-top','padding-bottom','padding-left','padding-right','border-top-width','border-bottom-width','border-left-width','border-right-width','border-style'];
 function desiredHeight(el){
   const css=getComputedStyle(el);
   for(const name of measuredStyles)probe.style.setProperty(name,css.getPropertyValue(name),'important');
   probe.style.setProperty('width',el.offsetWidth+'px','important');
   probe.wrap=el.wrap||'soft';probe.value=el.value;
   const borders=(parseFloat(css.borderTopWidth)||0)+(parseFloat(css.borderBottomWidth)||0);
   const minimum=parseFloat(css.minHeight)||0;
   return Math.ceil(Math.max(minimum,probe.scrollHeight+borders));
 }
 let scheduled=0;
 const schedule=()=>{if(!scheduled)scheduled=requestAnimationFrame(refresh)};
 function updateThumb(state){
   const {el,track,thumb,host}=state;
   if(!el.isConnected||!el.getClientRects().length||el.clientHeight===0||el.scrollHeight<=el.clientHeight+1){
     if(!track.hidden)track.hidden=true;return;
   }
   const field=el.getBoundingClientRect(),parent=host.getBoundingClientRect();
   const h=Math.max(16,el.offsetHeight-16);
   track.style.height=h+'px';
   track.style.top=(field.top-parent.top+host.scrollTop-host.clientTop+8)+'px';
   track.style.left=(field.left-parent.left+host.scrollLeft-host.clientLeft+el.offsetWidth-14)+'px';
   const thumbHeight=Math.min(h,Math.max(24,h*el.clientHeight/el.scrollHeight));
   thumb.style.height=thumbHeight+'px';
   thumb.style.top=((h-thumbHeight)*el.scrollTop/Math.max(1,el.scrollHeight-el.clientHeight))+'px';
   if(track.hidden)track.hidden=false;
 }
 function fit(state,fromInput=false){
   const {el}=state;
   if(!el.isConnected||!el.getClientRects().length||!el.clientWidth){state.width=0;updateThumb(state);return}
   const width=el.clientWidth,value=el.value;
   if(!fromInput&&state.width===width&&state.value===value){updateThumb(state);return}
   const before=el.scrollTop,atEnd=fromInput&&document.activeElement===el&&el.selectionEnd===value.length&&before+el.clientHeight>=el.scrollHeight-4;
   const height=desiredHeight(el)+'px';
   if(el.style.height!==height){
     el.style.setProperty('height',height,'important');
     if(atEnd)el.scrollTop=el.scrollHeight;
     else el.scrollTop=before;
   }
   state.width=el.clientWidth;state.value=value;
   updateThumb(state);
 }
 const resizeObserver=typeof ResizeObserver==='function'?new ResizeObserver(entries=>{
   for(const entry of entries){
     const state=states.get(entry.target);if(state)fit(state);
   }
   schedule();
 }):null;
 function attach(el){
   if(el===probe||el.closest('.inline-list-edit'))return null;
   if(states.has(el))return states.get(el);
   const host=el.parentElement;
   if(!host)return null;
   const fieldCSS=getComputedStyle(el);
   const right=parseFloat(fieldCSS.paddingRight)||0;
   el.style.setProperty('--korea-scroll-pad',(right+9)+'px');
   if(getComputedStyle(host).position==='static')host.style.position='relative';
   host.classList.add('korea-scroll-host');
   el.classList.add('korea-scroll-input');
   const track=document.createElement('span');
   track.className='korea-scroll-track';track.hidden=true;track.setAttribute('aria-hidden','true');
   const thumb=document.createElement('span');thumb.className='korea-scroll-thumb';
   track.appendChild(thumb);host.appendChild(track);
   const state={el,host,track,thumb,width:0,value:null,pointer:null,grab:0};
   states.set(el,state);active.add(state);
   el.addEventListener('scroll',()=>updateThumb(state),{passive:true});
   const move=e=>{
     if(e.pointerId!==state.pointer)return;
     const r=track.getBoundingClientRect(),travel=r.height-thumb.offsetHeight;
     if(travel<=0)return;
     el.scrollTop=Math.max(0,Math.min(1,(e.clientY-r.top-state.grab)/travel))*(el.scrollHeight-el.clientHeight);
     updateThumb(state);
   };
   track.addEventListener('pointerdown',e=>{
     e.preventDefault();e.stopPropagation();
     state.pointer=e.pointerId;
     const r=thumb.getBoundingClientRect();
     state.grab=e.clientY>=r.top&&e.clientY<=r.bottom?e.clientY-r.top:r.height/2;
     try{track.setPointerCapture(e.pointerId)}catch{}
     move(e);
   });
   track.addEventListener('pointermove',move);
   const finish=e=>{if(state.pointer===e.pointerId)state.pointer=null};
   track.addEventListener('pointerup',finish);
   track.addEventListener('pointercancel',finish);
   track.addEventListener('lostpointercapture',finish);
   resizeObserver?.observe(el);
   return state;
 }
 function refresh(){
   scheduled=0;
   for(const state of active){
     if(!state.el.isConnected){resizeObserver?.unobserve(state.el);state.track.remove();active.delete(state)}
   }
   for(const el of document.querySelectorAll('textarea:not([data-korea-scroll-probe])')){
     const state=attach(el);if(state)fit(state);
   }
 }
 document.addEventListener('input',e=>{
   if(e.target instanceof HTMLTextAreaElement&&!e.target.hasAttribute('data-korea-scroll-probe')){
     const state=attach(e.target);if(state)fit(state,true);
     schedule();
   }
 });
 document.addEventListener('focusin',e=>{if(e.target instanceof HTMLTextAreaElement&&!e.target.hasAttribute('data-korea-scroll-probe')){const state=attach(e.target);if(state)fit(state);schedule()}});
 document.addEventListener('toggle',schedule,true);
 window.addEventListener('resize',schedule,{passive:true});
 window.visualViewport?.addEventListener('resize',schedule,{passive:true});
 new MutationObserver(schedule).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['open','hidden','data-replicated-value']});
 refresh();
})();
