/* One touch-safe reorder controller. Only the handle captures a gesture. */
let smoothDrag=null, smoothSuppress=0;
const sortIcon='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
function sortHandle(label='Flyt punkt'){return '<button type="button" class="sort-handle" aria-label="'+label+'" title="Træk for at ændre rækkefølge">'+sortIcon+'</button>'}
function sortRow(key,content,actions,kind=''){return '<div class="sort-row '+kind+'" data-sort-row="'+esc(key)+'">'+content+'<div class="sort-actions">'+actions+'</div></div>'}
function sortList(kind,scope,rows){return '<div class="sort-list" data-sort-kind="'+kind+'" data-sort-scope="'+esc(scope)+'">'+rows+'</div>'}
function orderedRecords(items,order){const ranks=new Map((Array.isArray(order)?order:[]).map((id,i)=>[String(id),i]));return items.slice().sort((a,b)=>(ranks.get(String(a.key))??Infinity)-(ranks.get(String(b.key))??Infinity))}
function smoothOrderKey(kind,scope){return kind==='album'?'album_order_'+scope:'sight_order_'+scope}
function smoothSnapshot(kind,scope){if(kind==='booking')return JSON.stringify(s.hotels);if(kind==='misc')return JSON.stringify(s[scope]);if(kind==='sight')return JSON.stringify([s[smoothOrderKey(kind,scope)],typeof people==='undefined'?(s.sightCustom?.[scope]||[]):people.map(w=>s['sight_'+scope+'_'+w]),typeof people==='undefined'?s.sightHidden?.[scope]:suggestedGroups()[scope].map((_,i)=>s['hidden_'+scope+'_'+i])]);if(kind==='album')return JSON.stringify([s[smoothOrderKey(kind,scope)],album.filter(p=>!p.deleted&&photoDay(p)===scope).map(p=>p.id).sort()]);}
function smoothCommit(kind,scope,keys,original,base){
 if(smoothSnapshot(kind,scope)!==base){render();alert('Listen er ændret imens. Prøv at flytte igen.');return}
 if(keys.every((x,i)=>x===original[i])){if(kind==='album')drawAlbum();return}
 if(kind==='booking'){if(typeof ensureFlightBooking==='function')ensureFlightBooking();const prior=s.hotels.slice();keys.forEach((key,i)=>s.hotels[Number(original[i])]=prior[Number(key)]);}
 else if(kind==='misc'){const prior=s[scope].slice();s[scope]=keys.map(k=>prior[Number(k)]);}
 else s[smoothOrderKey(kind,scope)]=keys;
 const y=window.scrollY;save();render();window.scrollTo(0,y);
}
const clamp01=x=>Math.max(0,Math.min(1,x));
function smoothRows(list){return Array.from(list.children).filter(el=>el.hasAttribute('data-sort-row'))}
function smoothStart(e){
 const handle=e.target.closest?.('.sort-handle');if(!handle||smoothDrag||e.button!==0||!e.isPrimary)return;
 const list=handle.closest('[data-sort-kind]'),row=handle.closest('[data-sort-row]');if(!list||!row)return;
 const rows=smoothRows(list),index=rows.indexOf(row);if(index<0||rows.length<2)return;
 e.preventDefault();document.activeElement?.blur();const bounds=rows.map(el=>el.getBoundingClientRect());const tops=bounds.map(b=>b.top),heights=bounds.map(b=>b.height),gap=rows.length>1?tops[1]-tops[0]-heights[0]:0;
 const kind=list.dataset.sortKind,scope=list.dataset.sortScope;
 const d={handle,list,rows,index,tops,heights,gap,kind,scope,keys:rows.map(r=>r.dataset.sortRow),base:smoothSnapshot(kind,scope),startY:e.clientY,y:e.clientY,dy:0,id:e.pointerId,offsets:rows.map(()=>0),moved:false,frame:0,scrollY:window.scrollY};
 smoothDrag=d;list.classList.add('sort-moving');row.classList.add('sort-active');
 try{handle.setPointerCapture(e.pointerId)}catch{}
 d.frame=requestAnimationFrame(smoothTick);
}
function smoothMove(e){const d=smoothDrag;if(!d||d.settling||e.pointerId!==d.id)return;e.preventDefault();d.y=e.clientY;if(Math.abs(d.y-d.startY)>4)d.moved=true;}
function smoothProgress(d,j,dy){
 const i=d.index,t=d.tops,h=d.heights,g=d.gap;
 if(j===i)return 0;
 const below=j>i, distance=below?dy:-dy;
 const begin=below?t[j]-t[i]-h[i]-g:t[i]-t[j]-h[j]-g;
 // Gently overlap neighbouring movements, even when cards have different heights.
 const overlap=Math.min(14,(h[j]+g)*.15);
 const from=Math.max(0,begin-overlap), end=begin+h[j]+g+overlap;
 return clamp01((distance-from)/Math.max(1,end-from));
}
function smoothOffsets(d){
 const {index:i,tops:t,heights:h,gap:g}=d;const drift=d.y-d.startY;
 const dy=Math.max(t[0]-t[i],Math.min(t.at(-1)+h.at(-1)-h[i]-t[i],drift));d.dy=dy;
 return t.map((_,j)=>j===i?dy:(j>i?-1:1)*(h[i]+g)*smoothProgress(d,j,dy));
}
function smoothPosition(d){
 const i=d.index,dy=d.dy;
 if(dy>=0)return i+d.rows.filter((_,j)=>j>i&&smoothProgress(d,j,dy)>=.5).length;
 return i-d.rows.filter((_,j)=>j<i&&smoothProgress(d,j,dy)>=.5).length;
}
function smoothDraw(d,values){values.forEach((v,i)=>{d.rows[i].style.transform='translate3d(0,'+v+'px,0)'})}
function smoothTick(){const d=smoothDrag;if(!d||d.settling)return;if(!d.list.isConnected){smoothCleanup(d);return}const target=d.moved?smoothOffsets(d):d.offsets;d.offsets=d.offsets.map((v,i)=>i===d.index?target[i]:v+(target[i]-v)*.48);smoothDraw(d,d.offsets);d.frame=requestAnimationFrame(smoothTick)}
function smoothCleanup(d){cancelAnimationFrame(d.frame);d.list.classList.remove('sort-moving');d.rows.forEach(r=>{r.style.transform='';r.classList.remove('sort-active')});if(smoothDrag===d)smoothDrag=null;}
function smoothEnd(e){const d=smoothDrag;if(!d||d.settling||e.pointerId!==d.id)return;d.settling=true;cancelAnimationFrame(d.frame);try{d.handle.releasePointerCapture(d.id)}catch{}smoothSuppress=Date.now()+450;
 if(e.type==='pointerup'&&d.moved){d.y=e.clientY;smoothOffsets(d)}
 const order=d.rows.map((_,i)=>i),i=d.index;
 if(e.type==='pointerup'&&d.moved){const pos=smoothPosition(d);order.splice(i,1);order.splice(pos,0,i);}
 if(!d.moved){smoothCleanup(d);if(d.kind==='album')drawAlbum();if(e.type==='pointerup'&&d.kind==='booking')openBookingMove(Number(d.keys[i]));return}
 const target=d.rows.map(()=>0);let y=d.tops[0];order.forEach(j=>{target[j]=y-d.tops[j];y+=d.heights[j]+d.gap});const from=d.offsets.slice();let start=null;
 const finish=time=>{if(smoothDrag!==d||!d.list.isConnected){smoothCleanup(d);return}if(start===null)start=time;const p=clamp01((time-start)/190),ease=1-Math.pow(1-p,3);smoothDraw(d,from.map((v,j)=>v+(target[j]-v)*ease));if(p<1)d.frame=requestAnimationFrame(finish);else{smoothCleanup(d);smoothCommit(d.kind,d.scope,order.map(j=>d.keys[j]),d.keys,d.base);}};
 d.frame=requestAnimationFrame(finish);
}
document.addEventListener('pointerdown',smoothStart,{passive:false});
document.addEventListener('pointermove',smoothMove,{passive:false});
document.addEventListener('pointerup',smoothEnd);
document.addEventListener('pointercancel',smoothEnd);
document.addEventListener('lostpointercapture',smoothEnd);
document.addEventListener('touchmove',e=>{if(smoothDrag&&!smoothDrag.settling)e.preventDefault()},{passive:false});
document.addEventListener('click',e=>{if(e.target.closest?.('.sort-handle')&&Date.now()<smoothSuppress){e.preventDefault();e.stopImmediatePropagation()}},true);
document.addEventListener('keydown',e=>{const h=e.target.closest?.('.sort-handle');if(!h||!['ArrowUp','ArrowDown'].includes(e.key))return;const l=h.closest('[data-sort-kind]'),r=h.closest('[data-sort-row]');if(!l||!r||smoothDrag)return;e.preventDefault();const rows=smoothRows(l),keys=rows.map(x=>x.dataset.sortRow),i=rows.indexOf(r),j=i+(e.key==='ArrowDown'?1:-1);if(j<0||j>=rows.length)return;const next=keys.slice();next.splice(i,1);next.splice(j,0,keys[i]);smoothCommit(l.dataset.sortKind,l.dataset.sortScope,next,keys,smoothSnapshot(l.dataset.sortKind,l.dataset.sortScope))});
