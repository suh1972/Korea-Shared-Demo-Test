// Independent photo records, stored locally in IndexedDB and synced to existing private table.
const photoDB=new Promise((resolve,reject)=>{let r=indexedDB.open('korea-shared-demo201-album',1);r.onupgradeneeded=()=>r.result.createObjectStore('photos',{keyPath:'id'});r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
async function photoStore(mode,fn){let db=await photoDB;return new Promise((resolve,reject)=>{let t=db.transaction('photos',mode),r=fn(t.objectStore('photos'));t.oncomplete=()=>resolve(r.result);t.onerror=()=>reject(t.error);t.onabort=()=>reject(t.error)})}
let album=[],photoBusy=false,photoMessage='';
async function loadAlbum(){album=await photoStore('readonly',o=>o.getAll());if(!localStorage.getItem('korea-shared-demo201-album-seeded')){if(!album.length){const sample={id:'shared-demo-note',kind:'text',image:'',caption:'TEST – Et fiktivt dagbogsindlæg.',day:'2027-09-05',author:'Alex',created:Date.UTC(2027,8,5),pending:false};await photoStore('readwrite',o=>o.put(sample));album=[sample];}localStorage.setItem('korea-shared-demo201-album-seeded','1')}drawAlbum()}
const tripDays=Array.from({length:15},(_,i)=>`2027-09-${String(i+5).padStart(2,'0')}`);
function localPhotoDay(t){let d=new Date(t);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
function photoDay(p){return p.day||localPhotoDay(p.created)}
function dayLabel(day){return new Date(day+'T12:00:00').toLocaleDateString('da-DK',{weekday:'long',day:'numeric',month:'long'})}
let openDays=new Set([tripDays.includes(localPhotoDay(Date.now()))?localPhotoDay(Date.now()):tripDays[0]]);
function albumMarkup(){return `<article class="album-panel"><h2>Dagbog & fotoalbum</h2><div id="albumGrid"></div><p id="albumStatus" class="muted album-status" role="status"></p></article>`}
// Both signed-in travel partners can edit shared album entries; authorship is retained.
function canEdit(p){return Boolean(session&&p&&!p.deleted)}
function photoCard(p,sortable=true){
 const textOnly=p.kind==='text',id=esc(p.id),caption=p.caption||'';
 const actions=canEdit(p)?`<button type="button" class="pencil-icon album-calendar" data-photo-id="${id}" onclick="moveAlbumPhoto(this.dataset.photoId)" aria-label="Flyt til en anden dato"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg></button><button type="button" class="pencil-icon" data-photo-id="${id}" onclick="inlineAlbumEdit(this)" aria-label="Rediger indlæg">${pencilIcon}</button><button type="button" class="delete-icon" data-photo-id="${id}" onclick="deleteAlbumPhoto(this.dataset.photoId)" aria-label="Slet indlæg">${trashIcon}</button>`:'';
 return sortRow(p.id,`<div class="album-card ${textOnly?'text-entry':''}">${textOnly?'':`<button type="button" class="photo" data-photo-id="${id}" onclick="openAlbumPhoto(this.dataset.photoId)" aria-label="Vis billede i fuld størrelse"><img src="${esc(p.image)}" alt="${esc(caption||'Rejsebillede')}" loading="lazy"></button>`}<div class="album-card-meta"><small>${esc(p.author)}</small></div>${caption?`<p class="album-card-caption">${esc(caption)}</p>`:''}${p.pending?'<small class="album-pending">Afventer synkronisering</small>':''}</div>`,actions,'album-sort-row');
}
let albumMenuId=null;
function openAlbumMenu(id){
 const p=album.find(x=>x.id===id&&!x.deleted);
 if(!p||!canEdit(p))return;
 albumMenuId=id;
 $('albumMenuEditLabel').textContent=p.kind==='text'?'Rediger tekst':'Rediger billedtekst';
 $('albumMenuDeleteLabel').textContent=p.kind==='text'?'Slet tekst':'Slet billede';
 $('albumMenuDialog').showModal();
}
function runAlbumMenu(action){
 const id=albumMenuId;
 $('albumMenuDialog').close();
 albumMenuId=null;
 const p=album.find(x=>x.id===id&&!x.deleted);
 if(!p||!canEdit(p))return;
 if(action==='edit')captionAlbumPhoto(id);
 else if(action==='move')moveAlbumPhoto(id);
 else if(action==='delete')deleteAlbumPhoto(id);
}
function writeDay(day){let dialog=$('entryDialog');$('entryDay').value=day;$('entryId').value='';$('entryText').value='';dialog.showModal();resizeDiaryEntry()}
async function saveDayEntry(){let day=$('entryDay').value,id=$('entryId').value,caption=$('entryText').value.trim();if(!caption&&(!id||album.find(p=>p.id===id)?.kind==='text'))return;try{if(id){await changeAlbum(id,{caption})}else{await photoStore('readwrite',o=>o.put({id:crypto.randomUUID(),kind:'text',image:'',caption,day,author:personName(ownPerson()),created:Date.now(),pending:false}));await loadAlbum();syncAlbum()}$('entryDialog').close()}catch(e){alert('Kunne ikke gemme teksten. Prøv igen.')}}
function albumIcon(kind){
 const paths={write:'<path d="M12 20h8M16 4l4 4L8 20H4v-4zM14 6l4 4"/>',camera:'<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M8 6l2-3h4l2 3"/><circle cx="12" cy="13" r="3"/>',image:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 17l5-5 5 5 3-3 5 5M16 6v6m-3-3h6"/>'};
 return `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[kind]}</svg>`;
}
function albumCounts(photos){const images=photos.filter(p=>p.kind!=='text').length,texts=photos.length-images;return [images?images+' '+(images===1?'billede':'billeder'):'',texts?texts+' '+(texts===1?'tekst':'tekster'):''].filter(Boolean).join(' · ')}
function rememberAlbumDay(el){if(!el.isConnected)return;if(el.open)openDays.add(el.dataset.day);else openDays.delete(el.dataset.day)}
function drawAlbum(){
 const grid=$('albumGrid');if(!grid||smoothDrag)return;
 const status=$('albumStatus');if(status)status.textContent=photoMessage==='Fotoalbum synkroniseret'?'✓ Synkroniseret':photoMessage;
 const photos=album.filter(p=>!p.deleted).sort((a,b)=>a.created-b.created);
 const groups=tripDays.map(day=>({day,photos:photos.filter(p=>photoDay(p)===day)}));
 const other=photos.filter(p=>!tripDays.includes(photoDay(p)));if(other.length)groups.push({day:'other',photos:other});
 grid.innerHTML=groups.map(({day,photos})=>{const counts=albumCounts(photos);return `<details class="album-day" data-day="${day}" ${openDays.has(day)?'open':''} ontoggle="rememberAlbumDay(this)"><summary><span class="album-day-title">${day==='other'?'Uden for rejsedagene':esc(dayLabel(day))}</span>${counts?`<small>${esc(counts)}</small>`:''}</summary><div class="album-day-content">${day==='other'?'':`<div class="album-day-actions"><button type="button" class="album-action" onclick="writeDay('${day}')" aria-label="Skriv dagbog">${albumIcon('write')}<span>Skriv</span></button><label class="album-action">${albumIcon('camera')}<span>Kamera</span><input aria-label="Tag billede" type="file" accept="image/*" capture="environment" onchange="addAlbumPhotos(this,'${day}')"></label><label class="album-action">${albumIcon('image')}<span>Billeder</span><input aria-label="Tilføj billeder" type="file" accept="image/*" multiple onchange="addAlbumPhotos(this,'${day}')"></label></div>`}${photos.length?`<div class="album-grid">${day==='other'?photos.map(p=>photoCard(p,false)).join(''):sortList('album',day,orderedRecords(photos.map(p=>({key:p.id,p})),s['album_order_'+day]).map(x=>photoCard(x.p)).join(''))}</div>`:''}</div></details>`}).join('');
}
let movePhotoId=null;
function moveAlbumPhoto(id){const p=album.find(x=>x.id===id);if(!canEdit(p))return;movePhotoId=id;$('albumMoveDate').min=tripDays[0];$('albumMoveDate').max=tripDays[tripDays.length-1];$('albumMoveDate').value=tripDays.includes(photoDay(p))?photoDay(p):tripDays[0];refreshSharedDates();$('albumMoveDialog').showModal()}
function submitAlbumMove(){const day=$('albumMoveDate').value;if(!tripDays.includes(day)||!movePhotoId)return;openDays.add(day);changeAlbum(movePhotoId,{day});$('albumMoveDialog').close();movePhotoId=null}
async function compressPhoto(file){let url=URL.createObjectURL(file);try{let img=new Image();img.src=url;await img.decode();let scale=Math.min(1,1400/Math.max(img.naturalWidth,img.naturalHeight)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.naturalWidth*scale));c.height=Math.max(1,Math.round(img.naturalHeight*scale));let ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(img,0,0,c.width,c.height);let data=c.toDataURL('image/jpeg',.76);if(data.length>900000){c.width=Math.round(c.width*.65);c.height=Math.round(c.height*.65);c.getContext('2d').drawImage(img,0,0,c.width,c.height);data=c.toDataURL('image/jpeg',.65)}return data}finally{URL.revokeObjectURL(url)}}
async function addAlbumPhotos(input,day){let files=Array.from(input.files);input.value='';for(let f of files){try{let p={id:crypto.randomUUID(),image:await compressPhoto(f),caption:'',day,author:personName(ownPerson()),created:Date.now(),pending:false};await photoStore('readwrite',o=>o.put(p));await loadAlbum()}catch(e){alert('Kunne ikke gemme '+f.name+'. Prøv et JPG-billede eller frigør plads.')}}syncAlbum()}
function openAlbumPhoto(id){let p=album.find(x=>x.id===id&&!x.deleted&&x.kind!=='text');if(!p)return;$('albumFullImage').src=p.image;$('albumFullCaption').textContent=p.caption||'';$('albumFullCaption').hidden=!p.caption;$('albumFullAuthor').textContent=p.author;$('albumFullDialog').showModal()}
async function changeAlbum(id,change){let p=album.find(x=>x.id===id);if(!p||!canEdit(p))return;await photoStore('readwrite',o=>o.put({...p,...change,pending:false}));await loadAlbum();syncAlbum()}
function captionAlbumPhoto(id){let p=album.find(x=>x.id===id);if(!p||!canEdit(p))return;$('entryDay').value=photoDay(p);$('entryId').value=id;$('entryText').value=p.caption;$('entryDialog').showModal();startLongEdit($('entryText'));resizeDiaryEntry()}
function deleteAlbumPhoto(id){if(!canEdit(album.find(x=>x.id===id)))return;askDelete('Slet indlægget fra jeres fælles dagbog?',()=>changeAlbum(id,{deleted:true,image:''}))}
async function syncAlbum(){}
const oldRender=render;render=function(){if(smoothDrag)return;oldRender();if(page==='notes'){$('view').insertAdjacentHTML('afterbegin',albumMarkup());const heading=$('view').querySelector(':scope > h2');if(heading)heading.remove();drawAlbum()}};
loadAlbum().catch(()=>{photoMessage='Fotolagring er ikke tilgængelig';drawAlbum()});

function inlineAlbumEdit(btn){
 const id=btn.dataset.photoId,p=album.find(x=>x.id===id);if(!canEdit(p))return;
 const row=btn.closest('.album-sort-row'),card=row.querySelector('.album-card'),actions=btn.parentElement;
 if(row.dataset.editing)return;row.dataset.editing='1';
 const old=card.querySelector('.album-card-caption'),field=document.createElement('textarea');field.className='album-inline-caption';field.value=p.caption||'';if(field.value&&!field.value.endsWith('\n'))field.value+='\n';field.placeholder='Skriv her…';field.setAttribute('aria-label','Rediger tekst');
 if(old)old.replaceWith(field);else card.append(field);
 const resize=()=>{field.style.height='0px';field.style.height=field.scrollHeight+'px'};field.oninput=resize;resize();
 const original=actions.innerHTML,calendar=actions.querySelector('.album-calendar')?.outerHTML||'';actions.innerHTML=`${calendar}<button type="button" class="pencil-icon" aria-label="Gem"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L19 7"/></svg></button><button type="button" class="pencil-icon cancel-edit" aria-label="Annullér"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5l14 14M19 5L5 19"/></svg></button>`;
 const finish=actions.querySelector('[aria-label="Gem"]');finish.onclick=async()=>{if(p.kind==='text'&&!field.value.trim())return false;try{await changeAlbum(id,{caption:field.value.trim()});return true}catch(e){alert('Kunne ikke gemme teksten. Prøv igen.');return false}};
 actions.querySelector('.cancel-edit').onclick=()=>{if(old)field.replaceWith(old);else field.remove();actions.innerHTML=original;delete row.dataset.editing};const cal=actions.querySelector('.album-calendar');if(cal)cal.onclick=async()=>{if(await finish.onclick())moveAlbumPhoto(id);};field.focus({preventScroll:true});field.setSelectionRange(field.value.length,field.value.length);
}

function resizeDiaryEntry(){const f=document.getElementById("entryText");f.style.height="auto";f.style.height=Math.ceil(f.scrollHeight)+"px";}
