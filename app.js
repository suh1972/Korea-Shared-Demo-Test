const roadDescriptions={"Seongsan Ilchulbong": "Et imponerende vulkankrater med fantastisk udsigt over havet og Jejus østkyst.", "Seopjikoji": "En smuk kyststrækning med blomster, grønne bakker, lavaklipper og et fyrtårn.", "Seongeup Folk Village": "En traditionel landsby med stråtækte huse og lavastensmure, hvor vi kan opleve det gamle Jeju.", "O’sulloc Tea Museum": "Grønne teplantager, hvor vi kan nyde koreansk grøn te, matchais og kager.", "Cheonjiyeon Falls": "Et 22 meter højt vandfald omgivet af frodig natur og hyggelige vandrestier.", "Haenyeo ved Seongsan Ilchulbong": "Jejus berømte havkvinder dykker uden iltflasker efter skaldyr. Dykningen afhænger af vejret.", "Haenyeo Museum": "Et museum om havkvindernes fascinerende historie, udstyr og levevis gennem generationer."};
const defaults={"plan":[["5. september","Eksempel","TEST – Fiktiv afrejse."]],"hotels":[["TEST – Eksempelhotel","Eksempel på booking","Ingen rigtig reservation","hotel","","2027-09-06","2027-09-08"],["TEST – Prøvefly","Eksempel på fly","Ingen billet","fly","flight-summary","2027-09-05","2027-09-06"]],"notes":[],"misc":[],"expenses":[],"budget":0,"favs":[],"pack":[["Pas",false],["Regntøj",true],["Oplader",false]],"shopping":[]};for(const w of ['alex','robin']){defaults['budget_'+w]={budget:10000,expenses:[['TEST – Morgenmad',65,'2027-09-06',65,'DKK',1,'',''],['TEST – Transport',42,'2027-09-07',42,'DKK',1,'','']]};defaults['pack_'+w]=defaults.pack.map(x=>[x[0],false]);defaults['shopping_'+w]=[['TEST – Postkort',false],['TEST – En lille gave',true]];defaults['misc_'+w]=[{date:'2027-09-06',title:'TEST – Husk paraply',text:'Fiktiv note med flere linjer.'},{date:'2027-09-07',title:'TEST – Cafébesøg',text:'En kort prøvenote.'}];for(const city of ['Seoul','Andong','Busan','Gyeongju','Jeju'])defaults['sight_'+city+'_'+w]=[];}for(let d=5;d<=19;d++)defaults['plan_day_'+d]='';for(const d of [7,8,12,16])defaults['plan_departure_'+d]='';defaults.plan_day_5='TEST – Fiktiv afrejse';defaults.plan_day_6='TEST – Byvandring og cafébesøg';defaults.flight_summary='TEST – Ingen rigtig flybooking';let s=JSON.parse(JSON.stringify(defaults)),page='';try{let x=localStorage.getItem('korea-shared-demo201');if(x)s={...defaults,...JSON.parse(x)}}catch(e){}const $=id=>document.getElementById(id),esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));function save(){try{localStorage.setItem('korea-shared-demo201',JSON.stringify(s))}catch(e){alert('Lagring ikke tilgængelig. Eksportér dine data.')}}s.shopping=Array.isArray(s.shopping)?s.shopping:[];s.misc=Array.isArray(s.misc)?s.misc:[];const tabs=[['budget','Budget','Rejsens udgifter'],['pack','✓ Pakkelister','Husk det hele'],['plan','Rejseplan','Seoul, Andong, Busan & Jeju'],['road','Seværdigheder','Idébank'],['hotels','✈ Bookinger','Fly, hoteller & billeje'],['notes','✎ Dagbog','Rejseminder'],['shopping','Shopping & souvenirs','Køb med hjem'],['misc','✎ Diverse & noter','Til alt det andet']];const menuIcons={budget:'<svg class="menu-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="9" cy="6" rx="6" ry="3"/><path d="M3 6v4c0 1.7 2.7 3 6 3M3 10v4c0 1.7 2.7 3 6 3"/><ellipse cx="15" cy="14" rx="6" ry="3"/><path d="M9 14v4c0 1.7 2.7 3 6 3s6-1.3 6-3v-4"/></svg>',plan:'<svg class="menu-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5l6-2 6 2 6-2v7M3 5v15l6-2 6 2 6-2v-3M9 3v15M15 5v3"/><path d="M21 11a4 4 0 0 0-8 0c0 3 4 6 4 6s4-3 4-6z"/><circle cx="17" cy="11" r="1"/></svg>',shopping:'<svg class="menu-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="7" width="16" height="14" rx="2"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/></svg>'};menuIcons.road='<svg class="menu-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9Q5.5 10 8 4h8q2.5 6 6 5l-2 3H4Z"/><path d="M6 12v8m12-8v8M10 20v-6h4v6M3 20h18"/></svg>';$('nav').innerHTML=tabs.map(([k,t,sub],i)=>`<button type="button" class="menu-tile" data-page="${k}" data-tone="${['sage','rose','sand'][i%3]}" aria-controls="view" aria-expanded="false" onclick="openPage('${k}')"><span class="menu-title">${menuIcons[k]||`<span class="menu-icon menu-glyph" aria-hidden="true">${esc(t.split(' ')[0])}</span>`}<span>${esc(menuIcons[k]?t:t.substring(t.indexOf(' ')+1))}</span></span><small>${esc(sub)}</small><span class="menu-arrow" aria-hidden="true"></span></button>`).join('');const daysUntilTrip=Math.max(0,Math.ceil((new Date('2027-09-05T10:00:00+02:00')-new Date())/86400000));$('count').innerHTML='<span class="count-digits" aria-hidden="true">'+String(daysUntilTrip).split('').map(d=>'<img src="./count-'+d+'.webp" alt="">').join('')+'</span><img class="count-phrase" src="./count-phrase.webp" alt="dage til afrejse">';$('count').setAttribute('aria-label',daysUntilTrip+' dage til afrejse');let menuHomeY=0,menuPlaceholder=null;
function openPage(p){
 if(document.body.classList.contains('budget-focus'))return;
 recoverMenuDrag();const nav=$('nav'),view=$('view'),panel=$('menuPanel178'),bar=$('menuBar178');
 const button=[...nav.querySelectorAll('.menu-tile')].find(b=>b.dataset.page===p);if(!button)return;
 if(page===p){page='';view.innerHTML='';view.hidden=true;panel.hidden=true;document.querySelector('main').inert=false;document.body.classList.remove('menu-focus178');button.setAttribute('aria-expanded','false');window.scrollTo(0,menuHomeY);return;}
 if(!page)menuHomeY=window.scrollY;
 page=p;if(p==='budget')budgetListsOpen.clear();
 const clone=button.cloneNode(true);clone.setAttribute('aria-expanded','true');bar.replaceChildren(clone);panel.hidden=false;view.hidden=false;
 document.querySelector('main').inert=true;document.body.classList.add('menu-focus178');view.scrollTop=0;render();view.scrollTop=0;
}


const destinations={Seoul:['seoul','Seouls skyline og paladser'],Andong:['andong','Hahoe Folk Village'],Busan:['busan','Haeundae og Sky Capsule'],Gyeongju:['gyeongju','Paladser ved aftenstid'],Jeju:['jeju','Seongsan Ilchulbong']};
function photo(n){let a=destinations[n];return a?`<figure class="destination"><button class="photo" onclick="showPhoto('${n}')" aria-label="Åbn billede af ${n}"><img src="./${a[0]}.webp" alt="${a[1]}"></button><figcaption>${a[1]} · AI-illustration</figcaption></figure>`:''}
function showPhoto(n){let a=destinations[n];$('photoFull').src='./'+a[0]+'.webp';$('photoCaption').textContent=a[1]+' · AI-illustration';$('photoDialog').showModal()}
const roadImages={"Seongsan Ilchulbong": "road-seongsan.webp", "Seopjikoji": "road-seopjikoji.webp", "Seongeup Folk Village": "road-seongeup.webp", "O’sulloc Tea Museum": "road-osulloc.webp", "Cheonjiyeon Falls": "road-cheonjiyeon.webp", "Haenyeo ved Seongsan Ilchulbong": "road-haenyeo.webp", "Haenyeo Museum": "road-haenyeo-museum.webp"};function roadPhoto(n){let a=roadImages[n];return a?`<figure class="destination"><img style="width:100%;height:auto;border-radius:14px;display:block" src="./${a}" alt="${esc(n)}" loading="lazy"><figcaption>AI-illustration</figcaption></figure>`:"";}function sectionFrame(content){return '<div class="section-frame">'+content+'</div>'}
function render(){parkBudgetEditor();if(smoothDrag)return;if(bookingDrag&&page==='hotels'&&bookingDrag.list.isConnected)return;if(!page){$('view').innerHTML='';return}let h='';if(page==='misc'){ $('view').innerHTML=h+sectionFrame(miscMarkup());return;}if(page==='plan')h+=dailyPlan();if(page==='road'){ $('view').innerHTML=sectionFrame(sightGroups());return;}if(page==='hotels'){ $('view').innerHTML=bookingMarkup();return;}if(page==='notes'&&s.notes.length){h+='<details class="plan-city"><summary>Tidligere dagbogstekster</summary><div class="plan-city-content">'+s.notes.map((x,i)=>`<article><input value="${esc(x[0])}" onchange="edit(${i},0,this.value)"><input value="${esc(x[1])}" onchange="edit(${i},1,this.value)"><textarea onchange="edit(${i},2,this.value)">${esc(x[2])}</textarea><div class="delete-line"><button type="button" class="pencil-icon focus-pencil" aria-label="Rediger dagbogstekst" onclick="focusCardField(this,'article')">${pencilIcon}</button>${bookingTrash(i)}</div></article>`).join('')+'</div></details>'}if(page==='road')h+=sectionFrame(sightGroups());if(['budget','pack','shopping'].includes(page))h+=personalRender(page);if(page==='language')h+=[['Hej','안녕하세요'],['Tak','감사합니다'],['Undskyld','죄송합니다'],['Vand, tak','물 주세요'],['Hvor er toilettet?','화장실이 어디예요?'],['Kør til denne adresse','이 주소로 가 주세요']].map(x=>`<article>${x[0]}<h2>${x[1]}</h2></article>`).join('');$('view').innerHTML=h}function edit(i,j,v){s[page][i][j]=v;save()}function del(i){s[page].splice(i,1);save();render()}function add(){s[page].push(['','','']);save();render()}function fav(n){s.favs=s.favs.includes(n)?s.favs.filter(x=>x!==n):[...s.favs,n];save();render()}function expense(){let a=+$('amount').value,r=+$('rate').value;if(a>0&&$('desc').value&&($('unit').value==='DKK'||r>0)){s.expenses.push([$ ('desc').value,$('unit').value==='KRW'?a/r:a]);save();render()}}function backup(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(s)],{type:'application/json'}));a.download='korea-shared-TEST-v201-backup.json';a.click()}async function restore(e){try{let x=JSON.parse(await e.target.files[0].text());if(!Array.isArray(x.plan)||!Array.isArray(x.expenses))throw Error();s=Object.fromEntries(Object.keys(defaults).map(k=>[k,x[k]??defaults[k]]));save();if(page)render()}catch(e){alert('Kunne ikke læse sikkerhedskopien')}}window.scrollTo(0,0);



function addPack(){const item=$('item').value.trim();if(item){s.pack.push([item,false]);save();render()}}

function addShopping(){if($('item').value.trim()){s.shopping.push([$('item').value.trim(),false]);save();render()}}

const people=['alex','robin'];
const personName=k=>k==='alex'?'Alex':'Robin';
function ownPerson(){return session?.person||'alex'}
const pencilIcon='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5 4 4M4 20l4-1L20 7a2.8 2.8 0 0 0-4-4L4 15z"/></svg>';
const trashIcon='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/></svg>';
function startLongEdit(f){if(f.tagName==='TEXTAREA'&&f.value&&!f.value.endsWith('\n')){f.value+='\n';f.dispatchEvent(new Event('input',{bubbles:true}));}f.focus({preventScroll:true});try{f.setSelectionRange(f.value.length,f.value.length)}catch{}}
function finishLongValue(f,original){if(f.tagName==='TEXTAREA'&&f.value===original+'\n'){f.value=original;f.dispatchEvent(new Event('input',{bubbles:true}));}return f.value;}
function focusCardField(button,selector){
 const card=button.closest(selector); const fields=[...card.querySelectorAll('textarea,input:not([type=hidden]):not([type=checkbox])')];
 if(!fields.length)return;
 if(button._finishEdit){button._finishEdit(true);return;}
 const previous=document.querySelector('.focus-pencil.is-editing');if(previous&&previous!==button){previous._finishEdit?.(true);if(!button.isConnected)return;}
 const original=fields.map(f=>({f,value:f.value,change:f.onchange}));
 original.forEach(({f})=>{f.onchange=null;f.readOnly=false;f.dataset.editInitial=f.value});
 const label=button.getAttribute('aria-label');button.classList.add('is-editing');button.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L19 7"/></svg>';button.setAttribute('aria-label','Gem ændring');
 const cancel=document.createElement('button');cancel.type='button';cancel.className='pencil-icon cancel-edit';cancel.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';cancel.setAttribute('aria-label','Annullér');const pair=document.createElement('span');pair.className='edit-button-pair';button.before(pair);pair.append(button,cancel);
 const hidden=[...card.querySelectorAll('.delete-icon')].map(e=>[e,e.hidden]);hidden.forEach(([e])=>e.hidden=true);
 button._finishEdit=(commit)=>{button._finishEdit=null;button.classList.remove('is-editing');button.innerHTML=pencilIcon;button.setAttribute('aria-label',label);pair.before(button);pair.remove();hidden.forEach(([e,v])=>e.hidden=v);original.forEach(({f,value,change})=>{delete f.dataset.editInitial;f.onchange=change;f.readOnly=true;if(!commit){f.value=value;f.dispatchEvent(new Event('input',{bubbles:true}));}else if(finishLongValue(f,value)!==value&&change){change.call(f,new Event('change'));}});};
 cancel.onclick=()=>button._finishEdit(false);if(card.matches('.note-sort-row'))miscPrepareDate195(card,button);startLongEdit(fields.find(f=>f.tagName==='TEXTAREA')||fields[0]);
}
function prepareEditFields(){document.querySelectorAll('.focus-pencil:not(.is-editing)').forEach(b=>{const selector=b.getAttribute('onclick')?.match(/focusCardField\(this,'([^']+)'\)/)?.[1];if(selector)b.closest(selector)?.querySelectorAll('textarea,input:not([type=hidden]):not([type=checkbox])').forEach(f=>{f.readOnly=true;f.onclick=()=>{if(f.readOnly)b.click()}})});}
new MutationObserver(prepareEditFields).observe(document.body,{childList:true,subtree:true});prepareEditFields();

const personalListOpen=new Map();
function rememberPersonalList(el){if(el.isConnected)personalListOpen.set(el.dataset.listKey,el.open)}
function personalRender(k){
 if(k==='budget')return budgetRender();
 return people.map(w=>{const mine=w===ownPerson(),v=s[k+'_'+w]||[];
 return `<details class="personal-list person-fold" data-list-key="${k+':'+w}" ${(personalListOpen.get(k+':'+w)??mine)?'open':''} ontoggle="rememberPersonalList(this)"><summary><h2>${personName(w)}s ${k==='pack'?'pakkeliste':'shoppingliste'}</h2></summary><div class="person-fold-content"><div class="personal-items">${personalRows(k,v,mine)}</div>${mine?personalAddMarkup(k):''}</div></details>`
 }).join('')
}
function legacyRender(k){let v=k==='budget'?s.expenses:s[k];if(!v.length&&!(k==='budget'&&s.budget))return '';return `<article><h3>Tidligere fælles ${k==='budget'?'budget':'liste'}</h3><small>Bevaret som reference. Kopiér til din egen, hvis relevant.</small>${k==='budget'?`<p>Budget: ${s.budget} kr.</p>`:''}${v.map(x=>`<p>${esc(x[0])}${k==='budget'?': '+Number(x[1]).toFixed(2)+' kr.':x[1]?' ✓':''}</p>`).join('')}<button onclick="copyLegacy()">Kopiér til min egen</button></article>`}
function personalKey(k){return k+'_'+ownPerson()}
function personalBudget(v){s[personalKey('budget')].budget=Math.max(0,+v||0);save();render()}
function personalExpense(){let a=+$('amount').value,r=+$('rate').value,d=$('desc').value.trim();if(a>0&&d&&($('unit').value==='DKK'||r>0)){s[personalKey('budget')].expenses.push([d,$('unit').value==='KRW'?a/r:a]);save();render()}}
function personalCheck(k,i,v){s[personalKey(k)][i][1]=v;save()}
function personalDelete(k,i){let v=s[personalKey(k)],a=k==='budget'?v.expenses:v;const row=a[i];if(!row)return;askDelete('Vil du slette '+row[0]+'?',()=>{if(a[i]!==row)return;a.splice(i,1);save();render()})}
function personalRows(k,v,mine){return v.map((x,i)=>`<div class="compact-item personal-item" data-index="${i}"><label class="trip-check-label"><input class="trip-check" type="checkbox" ${x[1]?'checked':''} ${mine?'':'disabled'} onchange="personalCheck('${k}',${i},this.checked)"><span class="personal-item-text">${esc(x[0])}</span></label>${mine?`<button type="button" class="pencil-icon" aria-label="Rediger punkt" onclick="personalEditText('${k}',${i},this)">${pencilIcon}</button><button type="button" class="delete-icon" aria-label="Slet punkt" onclick="personalDelete('${k}',${i})">${trashIcon}</button>`:''}</div>`).join('')}
const listAddDrafts=new Map();
function personalAddMarkup(k){const state=listAddDrafts.get(k),open=Boolean(state);
 return `<div class="list-add"><button type="button" class="list-add-trigger" ${open?'hidden':''} onclick="openPersonalAdd(this)"><span aria-hidden="true">+</span> Tilføj</button><form class="list-add-form" ${open?'':'hidden'} onsubmit="event.preventDefault();finishPersonalAdd()"><span class="new-list-check" aria-hidden="true"></span><div class="list-add-input"><textarea id="item" rows="1" aria-label="Nyt punkt" placeholder="Skriv her…" autocomplete="off" oninput="growListEdit(this);listAddDrafts.set(page,{value:this.value})">${esc(state?.value||'')}</textarea></div><div class="list-add-actions"><button type="submit" class="pencil-icon" aria-label="Gem nyt punkt"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L19 7"/></svg></button><button type="button" class="cancel-edit pencil-icon" aria-label="Annullér" onclick="listAddDrafts.delete(page);render()"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5l14 14M19 5L5 19"/></svg></button></div></form></div>`}
function openPersonalAdd(btn){if(document.querySelector('.personal-item.editing'))return;listAddDrafts.set(page,{value:''});btn.hidden=true;const form=btn.nextElementSibling;form.hidden=false;const field=form.querySelector('textarea');growListEdit(field);field.focus({preventScroll:true})}
function personalAdd(keepFocus=true){if(!session||!['pack','shopping'].includes(page)||document.querySelector('.personal-item.editing'))return false;const input=$('item'),v=input?.value.trim();if(!v)return false;
 const list=s[personalKey(page)];list.push([v,false]);save();listAddDrafts.set(page,{value:''});input.value='';growListEdit(input);const rows=input.closest('.personal-list')?.querySelector('.personal-items');if(rows)rows.innerHTML=personalRows(page,list,true);if(keepFocus)input.focus({preventScroll:true});return true}
function finishPersonalAdd(){if(document.querySelector('.personal-item.editing'))return;personalAdd(false);listAddDrafts.delete(page);render()}

function copyLegacy(){if(!confirm('Kopiér tidligere fælles oplysninger til din egen sektion?'))return;let v=s[personalKey(page)];if(page==='budget'){if(!v.budget)v.budget=s.budget;for(let x of s.expenses)if(!v.expenses.some(y=>JSON.stringify(y)===JSON.stringify(x)))v.expenses.push(JSON.parse(JSON.stringify(x)))}else for(let x of s[page])if(!v.some(y=>y[0]===x[0]))v.push([x[0],false]);save();render()}

const planDays=Array.from({length:15},(_,i)=>i+5);
const planPlaces=['Eksempel','Busan','Gyeongju','Andong','Andong','Andong','Andong','Jeju','Jeju','Jeju','Jeju','Seoul','Seoul','Seoul','Seoul'];
const planLabel=d=>new Date(2027,8,d).toLocaleDateString('da-DK',{weekday:'long',day:'numeric',month:'long'});
const openPlanCities=new Set(),openPlanDays=new Set();
function rememberPlanCity(el){if(!el.isConnected)return;if(el.open)openPlanCities.add(el.dataset.start);else openPlanCities.delete(el.dataset.start)}
function rememberPlanDay(d,el){if(!el.isConnected)return;if(el.open)openPlanDays.add(d);else openPlanDays.delete(d)}
function dailyPlan(){const groups=[[0,1],[1,3],[2,4],[3,8],[7,12],[11,15]];return groups.map(([start,end])=>{const place=planPlaces[start],days=planDays.slice(start,end),range=days.length===1?days[0]+'. september':days[0]+'.–'+days.at(-1)+'. september';return `<details class="plan-city" data-start="${start}" ${openPlanCities.has(String(start))?'open':''} ontoggle="rememberPlanCity(this)"><summary><span>${esc(place)}</span><small>${range}</small></summary><div class="plan-city-content">${photo(place)}${days.map(d=>{const key=[7,8,12,16].includes(d)&&d===days.at(-1)&&end!==15?'plan_departure_'+d:'plan_day_'+d;return `<section class="plan-day flat-plan-day" data-key="${key}"><div class="day-card"><div class="flat-plan-date">${esc(planLabel(d))}</div><span class="plan-auto-field" data-replicated-value="${esc(s[key]||'')}"><textarea rows="1" aria-label="Dagens planer" placeholder="Skriv dagens planer…" oninput="this.parentElement.dataset.replicatedValue=this.value" onchange="savePlanDay('${key}',this.value)">
${esc(s[key]||'')}</textarea></span></div><div class="action-row201"><button type="button" class="pencil-icon focus-pencil" aria-label="Rediger dagens planer" onclick="focusCardField(this,'.flat-plan-day')">${pencilIcon}</button></div></section>`}).join('')}</div></details>`}).join('')}
function planSights(place,start){
 if(place==='Kastrup')return '';
 if(place==='Seoul'&&start===1)return '<div class="section-add-row"><button type="button" class="section-add" onclick="revealSeoulSights()">Seværdigheder i Seoul · 16.–19. september →</button></div>';
 if(place==='Busan')return sightGroup('Busan','Seværdigheder',false)+sightGroup('Gyeongju','Dagstur til Gyeongju',true);
 return sightGroup(place,place==='Jeju'?'Seværdigheder & roadtrip':'Seværdigheder',false);
}
function revealSeoulSights(){openPlanCities.add('11');openSightCity='Seoul';render()}
function savePlanDay(key,v){s[key]=v;save()}

function miscNoteText(n){return [String(n.title??''),String(n.text??'')].filter(x=>x!=='').join('\n')}
const miscOpen=new Map();
function miscRemember(el){if(el.isConnected)miscOpen.set(el.dataset.person,el.open)}
function noteSortCard(n,i){const t=miscNoteText(n);return sortRow(i,`<article class="misc-note note-sort-card"><strong class="misc-date194" ${budgetDate(n.date)?'':'hidden'}>${esc(miscDateLabel196(n.date))}</strong><input type="text" class="misc-date-edit196" aria-label="Dato" placeholder="Dato (valgfri)" value="${esc(miscDateLabel196(n.date))}" hidden><input type="hidden" id="miscDate194_${i}" value="${esc(budgetDate(n.date))}"><div class="misc-note-field" data-replicated-value="${esc(t)}"><textarea rows="1" aria-label="Note" placeholder="Skriv en note…" oninput="this.parentElement.dataset.replicatedValue=this.value" onchange="miscEditCombined(${i},this)">${esc(t)}</textarea></div><div class="misc-note-links">${miscLinks(t)}</div></article>`,`<button type="button" class="pencil-icon misc-calendar194" aria-label="Vælg dato" onclick="miscCalendar194(${i})"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/></svg></button><button type="button" class="pencil-icon focus-pencil" aria-label="Rediger note" onclick="focusCardField(this,'.note-sort-row')">${pencilIcon}</button><button type="button" class="delete-icon" aria-label="Slet note" onclick="miscDelete(${i})">${trashIcon}</button>`,'note-sort-row')}
function miscMarkup(){return people.map(w=>{const mine=w===ownPerson(),list=s['misc_'+w];return `<details class="misc-person" data-person="${w}" ${(miscOpen.get(w)??mine)?'open':''} ontoggle="miscRemember(this)"><summary><h2>${personName(w)}s noter</h2></summary><div class="misc-person-content">${mine?'<div class="misc-add-row"><button type="button" class="list-add-trigger" onclick="miscAdd()"><span aria-hidden="true">+</span> Tilføj note</button></div>':''}${mine?sortList('misc','misc_'+w,list.map((n,i)=>({n,i})).sort((a,b)=>budgetDate(a.n.date).localeCompare(budgetDate(b.n.date))).map(({n,i})=>noteSortCard(n,i)).join('')):list.map(n=>`<article class="misc-note"><strong class="misc-date194" ${budgetDate(n.date)?'':'hidden'}>${esc(miscDateLabel196(n.date))}</strong><div class="misc-note-text">${esc(miscNoteText(n))}</div>${miscLinks(miscNoteText(n))}</article>`).join('')}</div></details>`}).join('')+(s.misc.length?'<details><summary>Tidligere fælles noter</summary>'+s.misc.map((n,i)=>`<article class="misc-note"><strong class="misc-date194" ${budgetDate(n.date)?'':'hidden'}>${esc(miscDateLabel196(n.date))}</strong><div class="misc-note-text">${esc(miscNoteText(n))}</div>${miscLinks(miscNoteText(n))}<button onclick="miscCopy(${i})">Kopiér til mine noter</button></article>`).join('')+'</details>':'')}
function miscLinks(t){return (String(t||'').match(/https?:\/\/[^\s<>"']+/g)||[]).map(u=>`<p><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(u)}</a></p>`).join('')}
function miscEditCombined(i,el){const n=s[personalKey('misc')][i];if(!n||miscNoteText(n)===el.value)return;n.title='';n.text=el.value;const links=el.closest('.misc-note')?.querySelector('.misc-note-links');if(links)links.innerHTML=miscLinks(n.text);save()}
function miscAdd(){miscOpen.set(ownPerson(),true);s[personalKey('misc')].push({title:'',text:''});save();render();$('view').querySelector('.note-sort-row[data-sort-row="'+(s[personalKey('misc')].length-1)+'"] .focus-pencil')?.click()}
function miscDelete(i){askDelete('Vil du slette denne note?',()=>{s[personalKey('misc')].splice(i,1);save();render()})}
function miscCopy(i){let n=s.misc[i], a=s[personalKey('misc')];if(n&&!a.some(x=>miscNoteText(x)===miscNoteText(n))){miscOpen.set(ownPerson(),true);a.push({...n});save();render()}}

let openSightCity='';function toggleSightCity(el){if(!el.isConnected)return;if(el.open){openSightCity=el.dataset.city;document.querySelectorAll('.sight-city').forEach(x=>{if(x!==el)x.open=false})}else if(openSightCity===el.dataset.city){openSightCity=''}}function suggestedGroups(){const groups={Seoul:[['Gyeongbokgung','Kongeligt palads fra Joseon-tiden.'],['Bukchon Hanok Village','Traditionelle hanok-huse og små gader.'],['Namsan Seoul Tower','Udsigt over byen, især efter mørkets frembrud.'],['Gwangjang Market','Streetfood og koreanske specialiteter.'],['Banpo Bridge – Moonlight Rainbow Fountain','Farverigt lys- og vandshow ved Han-floden om aftenen.']],Andong:[['Hahoe Folk Village','Traditionel landsby med historiske huse og maskedans.']],Busan:[['Haeundae Beach','Sandstrand og byliv.'],['Gwangalli Beach','Udsigt til den oplyste Gwangan-bro.'],['Haeundae Blueline Park','Sky Capsule langs kysten.'],['Haedong Yonggungsa','Buddhistisk tempel ved havet.'],['Gamcheon Culture Village','Farverige huse og små gyder.'],['Jagalchi Market','Fisk og skaldyr på det berømte marked.']],Gyeongju:[['Donggung Palace and Wolji Pond','Historisk paladsområde med smuk aftenbelysning.'],['Woljeonggyo Bridge','Historisk bro med flot aftenbelysning.'],['Bulguksa','Historisk buddhistisk tempel.']]};groups.Jeju=['Seongsan Ilchulbong','Seopjikoji','Seongeup Folk Village','O’sulloc Tea Museum','Cheonjiyeon Falls','Haenyeo ved Seongsan Ilchulbong','Haenyeo Museum'].map(n=>[n,roadDescriptions[n]||'']);return groups;}
for(const [city,items] of Object.entries(suggestedGroups()))for(const [i] of items.entries()){const key='suggested_'+city+'_'+i;defaults[key]={name:null,description:null,url:null};if(!s[key])s[key]={...defaults[key]};const dk='hidden_'+city+'_'+i;defaults[dk]=false;if(s[dk]===undefined)s[dk]=false;}
for(const city of Object.keys(suggestedGroups())){const k='sight_order_'+city;defaults[k]=[];try{s[k]=JSON.parse(localStorage.getItem('korea-shared-demo201')||'{}')[k]??[]}catch{s[k]=[]}}
for(let i=5;i<=19;i++){const k='album_order_2027-09-'+String(i).padStart(2,'0');defaults[k]=[];try{s[k]=JSON.parse(localStorage.getItem('korea-shared-demo201')||'{}')[k]??[]}catch{s[k]=[]}}
function suggestedValue(city,i){const [name,description]=suggestedGroups()[city][i],v=s['suggested_'+city+'_'+i]||{};return {name:v.name??name,description:v.description??description,url:v.url??'',fixedMap:v.fixedMap,original:name};}
const naverShareCodes={Seoul:['FPakf14J','5chuELwp','5cZs494P','G7V4Bx4O','58NGefAY'],Andong:['GoDsQIzn'],Busan:['5U1pZ2x4','5WOYqjbo','5ISPkZ8q','xP8ZbrBk','xHg4ZdPK','G1wfzCiS'],Gyeongju:['5FmSoI8P','FsRiD5io','G6fwElyB'],Jeju:['GEAuu260','GPFo3PKQ','GbrfcObX','FUzW9V9h','xfGhhkKR','GEXh9VM0','Fmp6fPPv']};
const mapKoreanNames={"Gyeongbokgung": "경복궁", "Bukchon Hanok Village": "북촌한옥마을", "Namsan Seoul Tower": "N서울타워", "Gwangjang Market": "광장시장", "Han River Park": "반포대교 달빛무지개분수", "Hahoe Folk Village": "안동 하회마을", "Haeundae Beach": "해운대해수욕장", "Gwangalli Beach": "광안리해수욕장", "Haeundae Blueline Park": "해운대 블루라인파크", "Haedong Yonggungsa": "해동용궁사", "Gamcheon Culture Village": "감천문화마을", "Jagalchi Market": "자갈치시장", "Donggung Palace and Wolji Pond": "경주 동궁과 월지", "Woljeonggyo Bridge": "월정교", "Bulguksa": "불국사", "Seongsan Ilchulbong": "성산일출봉", "Seopjikoji": "섭지코지", "Seongeup Folk Village": "성읍민속마을", "O’sulloc Tea Museum": "오설록 티뮤지엄", "Cheonjiyeon Falls": "천지연폭포", "Haenyeo ved Seongsan Ilchulbong": "성산일출봉 해녀 물질공연", "Haenyeo Museum": "제주 해녀박물관", "Hamdeok Beach": "함덕해수욕장", "Jusangjeolli": "대포주상절리", "Sanbangsan": "산방산", "Hyeopjae Beach": "협재해수욕장", "Aewol": "애월 한담해안산책로", "Rainbow Coastal Road": "도두동 무지개해안도로", "Hadong": "하동군", "Jirisan": "지리산", "Jeonju": "전주시", "Namhae": "남해군", "Pyoseon Beach": "표선해수욕장", "Gukje Market": "부산 국제시장", "Andong Old Market": "안동 구시장 찜닭골목", "Woryeonggyo Bridge": "안동 월영교", "Eoulim Guesthouse": "안동 중앙로 89"};
function sightMap(city,v,i=-1){const name=String(v.name||"").trim();const explicit=String(v.url||"").trim();if(v.fixedMap?.url)return v.fixedMap;if(/^(Han River Park|Banpo Bridge.*)$/i.test(name))return {url:"https://map.naver.com/p/search/%EB%B0%98%ED%8F%AC%EB%8C%80%EA%B5%90%20%EB%8B%AC%EB%B9%9B%EB%AC%B4%EC%A7%80%EA%B0%9C%EB%B6%84%EC%88%98",label:"Naver Maps · Banpo"};const key=Object.keys(mapKoreanNames).find(k=>k.toLowerCase()===name.toLowerCase());const region=String(city).split(" · ")[0];const query=key?mapKoreanNames[key]:[name,region].filter(Boolean).join(" ");if(/^https:\/\/(?:naver\.me|map\.naver\.com|m\.map\.naver\.com)\//i.test(explicit)&&!explicit.includes("/search/"))return {url:explicit,label:"Naver Maps"};const norm=x=>String(x).trim().toLowerCase();const extra={'Pyoseon Beach':'GO6vspYf','Hamdeok Beach':'xBwJypFt','Hyeopjae Beach':'FmGsAYYc','Jusangjeolli':'FGoeo0d6','Aewol':'GPrFXXsn'};const ek=Object.keys(extra).find(x=>norm(x)===norm(name));if(ek)return {url:'https://naver.me/'+extra[ek],label:'Naver Maps'};for(const [group,items] of Object.entries(suggestedGroups())){const j=items.findIndex(x=>norm(x[0])===norm(name));if(j>=0&&naverShareCodes[group]?.[j])return {url:'https://naver.me/'+naverShareCodes[group][j],label:group==='Seoul'&&j===4?'Naver Maps · Yeouido':group==='Jeju'&&j===5?'Naver Maps · Umeokgae-kysten':'Naver Maps'};}return {url:"https://map.naver.com/p/search/"+encodeURIComponent(query),label:"Søg i Naver Maps"};}
function sightCard(city,v,i,custom=false,mine=true,key='s:'+i){const link=sightMap(city,v,custom?-1:i),actions=mine?`<button type="button" class="pencil-icon" aria-label="Rediger sted" onclick="inlineSightEdit(this,'${city}',${i},${custom})">${pencilIcon}</button><button type="button" class="delete-icon" aria-label="Slet sted" onclick="${custom?'customSightDelete':'deleteSuggested'}('${city}',${i})">${trashIcon}</button>`:'';
 return sortRow(key,`<article class="sight-card"><h3>${esc(v.name)}</h3>${!custom&&city==='Jeju'?roadPhoto(v.original):''}${v.description?`<p>${esc(v.description)}</p>`:''}</article>`,`<div class="sight-footer"><a href="${esc(link.url)}" target="_blank" rel="noopener noreferrer">${esc(link.label)} ↗</a></div>${actions}`,'sight-sort-row')}
function sightGroups(cities=Object.keys(suggestedGroups())){return cities.map(city=>sightGroup(city,city,true)).join('')}
function sightGroup(city,title,showPhoto){const items=suggestedGroups()[city];const cards=people.flatMap(w=>(s['sight_'+city+'_'+w]||[]).map((v,i)=>({key:'c:'+w+':'+i,html:sightCard(city,v,i,true,w===ownPerson(),'c:'+w+':'+i)}))).concat(items.flatMap((_,i)=>s['hidden_'+city+'_'+i]?[]:[{key:'s:'+i,html:sightCard(city,suggestedValue(city,i),i)}]));return `<details class="sight-city" data-city="${city}" ${openSightCity===city?'open':''} ontoggle="toggleSightCity(this)"><summary>${esc(title)}</summary><div class="sight-content">${showPhoto?photo(city):''}${sortList('sight',city,orderedRecords(cards,s['sight_order_'+city]).map(x=>x.html).join(''))}<div class="section-add-row"><button type="button" class="section-add" onclick="customSightEdit('${city}',-1)">+ Tilføj sted</button></div></div></details>`}
let sightEditState=null;
function openSightEditor(city,i,custom){if(!session)return;const v=custom?(s['sight_'+city+'_'+ownPerson()]?.[i]||{}):suggestedValue(city,i);sightEditState={city,i,custom};$('sightEditTitle').textContent=i<0?'Tilføj sted':'Rediger sted';$('sightName').value=v.name||'';$('sightDescription').value=v.description||'';$('sightDescription').dataset.original=$('sightDescription').value;$('sightUrl').value=v.url||'';$('sightEditDialog').showModal();startLongEdit($('sightDescription'))}
function editSuggested(city,i){openSightEditor(city,i,false)}
function customSightEdit(city,i){openSightEditor(city,i,true)}
function saveSightEditor(){if(!session||!sightEditState)return;const {city,i,custom}=sightEditState;const name=$('sightName').value.trim(),description=finishLongValue($('sightDescription'),$('sightDescription').dataset.original||''),url=$('sightUrl').value.trim();if(!name)return;if(url&&!/^https?:\/\//i.test(url)){alert('Indsæt et link der starter med https://');return}const v={name,description,url};if(custom){const list=s['sight_'+city+'_'+ownPerson()];if(i<0)list.push(v);else if(list[i])list[i]=v;else return}else{s['suggested_'+city+'_'+i]=v}save();openSightCity=city;$('sightEditDialog').close();render()}
function deleteSuggested(city,i){askDelete('Vil du slette denne seværdighed for jer begge?',()=>{s['hidden_'+city+'_'+i]=true;save();openSightCity=city;render()})}
function customSightDelete(city,i){askDelete('Vil du slette dette sted?',()=>{s['sight_'+city+'_'+ownPerson()].splice(i,1);adjustSightOrder(city,'c:'+ownPerson()+':',i);save();openSightCity=city;render()})}

function personalEditText(k,i,button){
 if(!session||!['pack','shopping'].includes(k))return;
 const row=s[personalKey(k)]?.[i]; if(!row)return;
 const el=button.closest('.personal-item'); if(el.classList.contains('editing'))return;
 // Finish an earlier edit before opening another, without discarding its draft.
 const previous=document.querySelector('.personal-item.editing');if(previous){previous.querySelector('textarea')?.focus({preventScroll:true});return;}
 el.classList.add('editing');el.innerHTML=`<form class="inline-list-edit" onsubmit="event.preventDefault();savePersonalText('${k}',${i},this)"><input class="trip-check" type="checkbox" aria-label="Afkryds punkt" ${row[1]?'checked':''} onchange="personalCheck('${k}',${i},this.checked)"><textarea rows="1" aria-label="Rediger punkt" required oninput="growListEdit(this)">${esc(row[0])}</textarea><button type="submit" class="pencil-icon" aria-label="Gem ændring"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L19 7"/></svg></button><button type="button" class="pencil-icon cancel-edit" aria-label="Annullér" onclick="render()"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button></form>`;
 const input=el.querySelector('textarea');growListEdit(input);input.focus({preventScroll:true});input.setSelectionRange(input.value.length,input.value.length);
 input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();el.querySelector('form').requestSubmit()}else if(e.key==='Escape'){e.preventDefault();render()}});
}
function growListEdit(el){el.style.height='0px';el.style.height=Math.max(parseFloat(getComputedStyle(el).lineHeight)||24,el.scrollHeight)+'px'}
function savePersonalText(k,i,form){if(!session||!['pack','shopping'].includes(k))return;const row=s[personalKey(k)]?.[i],value=form.querySelector('textarea').value.trim();if(!row||!value)return;if(row[0]!==value){row[0]=value;save()}render()}
 
// Direct booking reorder: preserve existing field values and sync keys.
let bookingDrag=null, bookingFrame=0, bookingSuppressClick=0, bookingDialogState=null;
const bookingText=x=>x.slice(0,3).map(v=>String(v??'')).filter(v=>v!=='').join('\n');
// Keep single line breaks; remove only empty lines, without rewriting stored bookings on view.
function compactBookingText(value){return String(value??'').replace(/\r\n?/g,'\n').replace(/\n(?:[^\S\n]*\n)+/g,'\n').replace(/^(?:[^\S\n]*\n)+|(?:\n[^\S\n]*)+$/g,'')}
function compactBookingInput(el){const text=compactBookingText(el.value);if(el.value!==text)el.value=text;if(el.parentElement?.dataset)el.parentElement.dataset.replicatedValue=text;return text}

const bookingLabel=x=>bookingText(x).split('\n').find(line=>line.trim())?.trim().slice(0,80)||'Booking uden navn';
function bookingTrash(i){return `<button type="button" class="delete-icon" aria-label="Slet" title="Slet" onclick="askDelete('Vil du slette dette punkt?',()=>del(${i}))"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/></svg></button>`;}
function bookingIndex(el){return Number(el.closest('.booking-card').dataset.bookingIndex);}

// Resolve destinations from the booking text, not its position in the list.
// The Korean address searches were checked in Naver Maps for all five bookings.
const hotelMapDestinations=[
 {match:/만리재로\s*202(?!\d)|\b202\s*,?\s*Mallijae[- ]?ro\b|\bMallijae[- ]?ro\s*202(?!\d)/i, name:'Cozy in Seoul',query:'서울특별시 용산구 만리재로 202',lat:37.555067730085,lng:126.96846575336},
 {match:/중앙로\s*89(?!\d)|\b89\s*,?\s*Jungang[- ]?ro\b|\bJungang[- ]?ro\s*89(?!\d)/i,name:'Eoulim Guesthouse',query:'경상북도 안동시 중앙로 89',lat:36.5650934,lng:128.7362773,city:/안동|andong|eoulim|어울림/i},
 {match:/자갈치로\s*21(?!\d)|\b21\s*,?\s*Jagalchi[- ]?ro\b|\bJagalchi[- ]?ro\s*21(?!\d)/i,name:'Nampo Ocean 2 Heaven Hotel & Spa',query:'부산광역시 중구 자갈치로 21',lat:35.0966968,lng:129.02666},
 {match:/속골로\s*16번길\s*5(?!\d)|\b5\s*,?\s*Sokgol[- ]?ro\s*16beon[- ]?gil\b|\bSokgol[- ]?ro\s*16beon[- ]?gil\s*5(?!\d)/i,name:'Rom House',query:'제주특별자치도 서귀포시 속골로16번길 5',lat:33.241321672198,lng:126.52977467711},
 {match:/계동길\s*52\s*-\s*12(?!\d)|\b52\s*-\s*12\s*,?\s*Gye[- ]?dong[- ]?gil\b|\bGye[- ]?dong[- ]?gil\s*52\s*-\s*12(?!\d)/i,name:'Stain Guesthouse',query:'서울특별시 종로구 계동길 52-12',lat:37.57953006,lng:126.98723783}
];
function hotelMapDestination(value){
 const text=String(value??'');
 const found=hotelMapDestinations.find(d=>d.match.test(text)&&(!d.city||d.city.test(text)));
 if(found)return found;
 // For new hotels, search only the street address or hotel name, never the full booking.
 const lines=text.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
 const isDate=x=>/^\d{1,2}[.\/-](?:\s*\d{1,2}|\s*[-–—])|^\d{1,2}\.?\s+(?:maj|juni|may|june)\b/i.test(x);
 const city=lines.find(x=>/^(?:Seoul|Andong|Busan|Jeju|Seogwipo|Gyeongju|Incheon|Sokcho|Daegu|Daejeon|Gwangju|Jeonju|서울|안동|부산|제주|서귀포|경주|인천)$/i.test(x));
 const street=lines.find(x=>/(?:로|길)\s*\d+|\b(?:ro|gil)(?:\b|\s*\d)|\b(?:street|road|avenue)\b/i.test(x)&&/\d/.test(x)&&!isDate(x));
 const name=lines.find(x=>x!==city&&!isDate(x)&&!/^\d/.test(x)&&/\p{L}/u.test(x)&&!/(?:booking|reservation|confirmation|telefon|password|kode|check.in|check.out|betaling|room|værelse)\s*[:#]/i.test(x));
 let query=street?street.replace(/,?\s*(?:South Korea|Republic of Korea)\s*$/i,'').replace(/,?\s*\d{5,6}\s*$/,'').trim():name;
 if(query&&city&&!query.toLowerCase().includes(city.toLowerCase()))query+=' '+city;
 return query?{name:name||query,query}:null;
}
function hotelMapURLs(value){
 const d=hotelMapDestination(value);if(!d)return null;
 const appname=encodeURIComponent('https://benevolent-nougat-7244be.netlify.app/');
 return {web:'https://map.naver.com/p/search/'+encodeURIComponent(d.query),
 app:d.lat?'nmap://place?lat='+d.lat+'&lng='+d.lng+'&name='+encodeURIComponent(d.name)+'&appname='+appname:null};
}
function bookingMapMarkup(value){
 const links=hotelMapURLs(value);
 return `<div class="booking-map-links" ${links?'':'hidden'}><a class="booking-map-web" href="${esc(links?.web||'')}" target="_blank" rel="noopener noreferrer" aria-label="Vis hotellets placering i Naver Maps">Naver Maps ↗</a></div>`;
}
function bookingInputChanged(el){
 el.parentElement.dataset.replicatedValue=el.value;
 const footer=el.parentElement.querySelector('.booking-map-links');if(!footer)return;
 const links=hotelMapURLs(el.value),web=footer.querySelector('.booking-map-web');
 footer.hidden=!links;web.href=links?.web||'';
}
function bookingField(row){
 const value=compactBookingText(bookingText(row)),v=esc(value),hotel=bookingCategory(row)==='hotel';
 return `<div class="booking-field booking-free${hotel?' booking-hotel':''}" data-replicated-value="${v}"><textarea readonly rows="1" aria-label="Bookingoplysninger" placeholder="Skriv bookingoplysninger…" oninput="bookingInputChanged(this)" onchange="bookingEditFree(this)">
${v}</textarea>${hotel?bookingMapMarkup(value):''}</div>`;
}
const bookingCategories={fly:'Fly',hotel:'Hoteller',transport:'Billeje & transport',train:'Tog',other:'Diverse'};
const bookingOpen=new Set();
function bookingCategory(row){
 if(Object.hasOwn(bookingCategories,row[3]))return row[3];
 const head=[row[0],row[1]].join(' ').toLowerCase(),all=[...row.slice(0,3)].join(' ').toLowerCase();
 if(/billeje|lejebil|biludlej|car rental|rent.a.car|hyundai|\bavis\b|\bhertz\b|\bktx\b|\btogbillet|\btransport\b|\bchauffør\b|\bfærge\b/.test(all))return 'transport';
 if(/\bfly\w*|hjemrejse|afrejse|\bflight\b|\bairline\b|\bcp[h]\b|\bicn\b|\bsk\s*\d{2,4}\b/.test(head)||/\bflybillet|\bflight number|\bsk\s*\d{2,4}\b/.test(all))return 'fly';
 return 'hotel';
}
// Display the existing shared flight summary as a normal booking without rewriting
// synced data merely by opening the page. Materialize it on the next booking action.
const flightBookingMarker='flight-summary',flightBookingDeleted='flight-summary-deleted';
function bookingHasFlightMarker(){return s.hotels.some(r=>r[4]===flightBookingMarker||r[4]===flightBookingDeleted)}
function bookingRows(){if(bookingHasFlightMarker()||!compactBookingText(s.flight_summary??defaults.flight_summary))return s.hotels;return [[s.flight_summary??defaults.flight_summary,'','','fly',flightBookingMarker],...s.hotels]}
function ensureFlightBooking(){const rows=bookingRows();if(rows!==s.hotels)s.hotels=rows}
function bookingIndices(category){return bookingRows().map((r,i)=>r[4]!==flightBookingDeleted&&bookingCategory(r)===category?i:-1).filter(i=>i>=0).sort((a,b)=>(bookingRows()[a][5]||'9999').localeCompare(bookingRows()[b][5]||'9999'));}
function bookingDelete(i){askDelete('Vil du slette dette punkt?',()=>{ensureFlightBooking();const row=s.hotels[i];if(!row)return;if(row[4]===flightBookingMarker)s.hotels[i]=['','','','fly',flightBookingDeleted];else s.hotels.splice(i,1);save();render()})}

function bookingInsertAt(category,pos,row){
 const ids=bookingIndices(category);
 const index=pos<ids.length?ids[pos]:ids.length?ids.at(-1)+1:s.hotels.length;
 s.hotels.splice(index,0,row);
}
function bookingToggle(el){if(!el.isConnected)return;if(el.open)bookingOpen.add(el.dataset.category);else bookingOpen.delete(el.dataset.category);}
function bookingEditFree(el){
 ensureFlightBooking();const row=s.hotels[bookingIndex(el)];if(!row)return;const value=compactBookingInput(el);if(compactBookingText(bookingText(row))===value)return;
 const category=bookingCategory(row);row[0]=value;row[1]='';row[2]='';row[3]=category;save();
}
function bookingCard(x,i){return `<article class="booking-card" data-booking-index="${i}">${bookingDateMarkup(x)}${bookingField(x)}<div class="booking-actions booking-side-actions"><button type="button" class="pencil-icon focus-pencil" aria-label="Rediger booking" onclick="openBookingEdit(bookingIndex(this))">${pencilIcon}</button><button type="button" class="delete-icon" aria-label="Slet" title="Slet" onclick="bookingDelete(bookingIndex(this))"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/></svg></button></div></article>`;}
function bookingMarkup(){
 return sectionFrame(Object.entries(bookingCategories).map(([key,label])=>`<details class="booking-group booking-group-${key}" data-category="${key}" ${bookingOpen.has(key)?'open':''} ontoggle="bookingToggle(this)"><summary onclick="if(bookingDrag)event.preventDefault()">${({fly:'✈️ ',hotel:'🏨 ',transport:'🚗 ',train:'🚆 ',other:''})[key]}${esc(label)}</summary><div class="booking-group-content"><div id="bookingOrderList-${key}" class="booking-order-list" data-category="${key}">${bookingIndices(key).map(i=>bookingCard(bookingRows()[i],i)).join('')}</div><div class="booking-group-footer"><button type="button" class="section-add booking-add" onclick="openBookingAdd('${key}')">+ Tilføj booking</button></div></div></details>`).join(''));
}
function bookingRender(){const y=window.scrollY;render();window.scrollTo(0,y);}
// Use frame-by-frame movement rather than layout swaps or CSS transitions.
const bookingReduced=()=>Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
const bookingEase=t=>t*t*(3-2*t);
function bookingGeometry(list){
 const rows=[...list.children],listTop=list.getBoundingClientRect().top;
 const rects=rows.map(r=>r.getBoundingClientRect());
 const tops=rects.map(r=>r.top-listTop),heights=rects.map(r=>r.height);
 return {rows,indices:rows.map(bookingIndex),tops,heights,gap:rows.length>1?tops[1]-tops[0]-heights[0]:12,base:JSON.stringify(s.hotels),current:rows.map(()=>0),lastFrame:null};
}
function bookingTargetOrder(d,pos){
 const order=d.rows.map((_,i)=>i);
 const [n]=order.splice(d.index,1);order.splice(pos,0,n);return order;
}
function bookingSlotTargets(d,order){
 const target=d.rows.map(()=>0);let top=d.tops[0]??0;
 for(const i of order){target[i]=top-d.tops[i];top+=d.heights[i]+d.gap;}
 return target;
}
function bookingDraw(d,values){
 for(let i=0;i<values.length;i++){
  const transform=`translate3d(0,${values[i].toFixed(3)}px,0)`;
  if(d.rows[i].style.transform!==transform)d.rows[i].style.transform=transform;
 }
}
function bookingFrameStep(d,target,time){
 const dt=d.lastFrame===null?16:Math.min(40,Math.max(1,time-d.lastFrame));
 d.lastFrame=time;
 const tau=bookingReduced()?35:76;
 d.current=d.current.map((v,i)=>i===d.index?target[i]:v+(target[i]-v)*(1-Math.exp(-dt/tau)));
 bookingDraw(d,d.current);
}
function bookingPointerDown(e){
 if(!e.isPrimary||e.button!==0||bookingDrag)return;
 document.activeElement?.blur();
 ensureFlightBooking();const row=e.currentTarget.closest('.booking-card'),list=row.parentElement;
 if(!list.isConnected)return;
 const rect=row.getBoundingClientRect(),g=bookingGeometry(list),index=g.rows.indexOf(row);
 bookingDrag={...g,index,id:e.pointerId,row,list,y:e.clientY,startY:e.clientY,offset:e.clientY-rect.top,moved:false,settling:false,position:index};
 list.setPointerCapture(e.pointerId);
 list.addEventListener('pointermove',bookingPointerMove);
 list.addEventListener('pointerup',bookingPointerEnd);
 list.addEventListener('pointercancel',bookingPointerEnd);
 list.addEventListener('lostpointercapture',bookingPointerEnd);
}
function bookingPointerMove(e){
 const d=bookingDrag;if(!d||d.settling||d.id!==e.pointerId)return;d.y=e.clientY;
 if(!d.moved&&Math.abs(d.y-d.startY)<6)return;
 if(!d.moved){
  d.moved=true;d.list.classList.add('booking-moving');d.row.classList.add('booking-dragging');
  bookingFrame=requestAnimationFrame(bookingDragTick);
 }
}
function bookingReposition(d,time){
 const desiredTop=d.y-d.offset-d.list.getBoundingClientRect().top,center=desiredTop+d.heights[d.index]/2;
 d.position=d.tops.reduce((n,top,i)=>n+(i!==d.index&&center>top+d.heights[i]/2?1:0),0);
 // A neighbour starts moving before its midpoint is crossed, and moves
 // proportionally to the gesture, rather than jumping at a threshold.
 const amount=d.heights[d.index]+d.gap;
 const target=d.tops.map((top,i)=>{
  if(i===d.index)return desiredTop-top;
  const midpoint=top+d.heights[i]/2,range=Math.max(24,Math.min(95,(d.heights[i]+d.heights[d.index])*.22));
  const delta=i>d.index?center-midpoint:midpoint-center;
  const t=Math.max(0,Math.min(1,(delta+range)/(2*range)));
  return (i>d.index?-1:1)*amount*bookingEase(t);
 });
 bookingFrameStep(d,target,time);
}
function bookingDragTick(time){
 const d=bookingDrag;if(!d||!d.moved||d.settling)return;
 if(!d.list.isConnected){bookingDrag=null;return;}
 const edge=80,h=window.innerHeight;
 const speed=d.y<edge?-Math.min(14,(edge-d.y)/3):d.y>h-edge?Math.min(14,(d.y-h+edge)/3):0;
 if(speed)$('view').scrollBy(0,speed);
 bookingReposition(d,time);
 bookingFrame=requestAnimationFrame(bookingDragTick);
}
function bookingSettle(d,order,commit){
 d.settling=true;
 d.list.classList.add('booking-moving','booking-settling');
 d.list.inert=true;
 const unchanged=JSON.stringify(s.hotels)===d.base;
 if(!unchanged||!commit)order=d.rows.map((_,i)=>i);
 d.row?.classList.remove('booking-dragging');d.row?.classList.add('booking-settle-active');
 const from=d.current.slice(),target=bookingSlotTargets(d,order);
 const travel=Math.max(0,...target.map((v,i)=>Math.abs(v-from[i])));
 // Always interpolate, even when the device requests reduced motion.
 // In that case the user-requested reorder uses a shorter, gentle movement.
 const duration=bookingReduced()?Math.min(190,Math.max(105,travel*.43)):Math.min(450,Math.max(275,travel*.65));
 let start=null;
 const done=()=>{
  if(bookingDrag!==d)return;
  const stillUnchanged=JSON.stringify(s.hotels)===d.base;
  if(commit&&unchanged&&stillUnchanged&&order.some((i,j)=>i!==j)){const prior=s.hotels.slice();const reordered=prior.slice();order.forEach((i,j)=>reordered[d.indices[j]]=prior[d.indices[i]]);s.hotels=reordered;}
  d.list.classList.remove('booking-moving','booking-settling');
  // No layout mutation occurs before the animation reaches its exact end.
  for(const [j,i] of order.entries()){
   const row=d.rows[i];row.classList.remove('booking-settle-active');row.style.transform='';row.dataset.bookingIndex=d.indices[j];d.list.appendChild(row);
  }
  d.list.inert=false;bookingDrag=null;
  if(!unchanged||!stillUnchanged){if(page==='hotels')bookingRender();alert('Bookingerne er ændret på en anden enhed. Prøv at flytte igen.');}
  else if(commit&&order.some((i,j)=>i!==j))save();
 };
 const settleFrame=time=>{
  if(bookingDrag!==d||!d.list.isConnected){if(bookingDrag===d)bookingDrag=null;return;}
  if(start===null)start=time;
  const p=Math.min(1,(time-start)/duration),ease=bookingEase(p);
  d.current=from.map((v,i)=>v+(target[i]-v)*ease);
  bookingDraw(d,d.current);
  if(p<1)bookingFrame=requestAnimationFrame(settleFrame);
  else bookingFrame=requestAnimationFrame(done); // paint the final visual positions first
 };
 bookingFrame=requestAnimationFrame(settleFrame);
}
function bookingPointerEnd(e){
 const d=bookingDrag;if(!d||d.settling||d.id!==e.pointerId)return;
 cancelAnimationFrame(bookingFrame);
 for(const [name,fn] of [['pointermove',bookingPointerMove],['pointerup',bookingPointerEnd],['pointercancel',bookingPointerEnd],['lostpointercapture',bookingPointerEnd]])d.list.removeEventListener(name,fn);
 d.settling=true;
 if(d.list.hasPointerCapture(e.pointerId))d.list.releasePointerCapture(e.pointerId);
 if(!d.list.isConnected){bookingDrag=null;return;}
 bookingSuppressClick=Date.now()+450;
 if(!d.moved){bookingDrag=null;if(JSON.stringify(s.hotels)!==d.base){bookingRender();return;}if(e.type==='pointerup')openBookingMove(bookingIndex(d.row));return;}
 if(e.type==='pointerup'){d.y=e.clientY??d.y;const center=d.y-d.offset-d.list.getBoundingClientRect().top+d.heights[d.index]/2;d.position=d.tops.reduce((n,top,i)=>n+(i!==d.index&&center>top+d.heights[i]/2?1:0),0);}
 bookingSettle(d,bookingTargetOrder(d,d.position),e.type==='pointerup');
}
function bookingHandleClick(el){if(Date.now()<bookingSuppressClick||bookingDrag)return;openBookingMove(bookingIndex(el));}
function bookingPositionOptions(rows,selected){
 return rows.map((x,i)=>`<option value="${i}" ${i===selected?'selected':''}>Før ${esc(bookingLabel(x))}</option>`).join('')+`<option value="${rows.length}" ${rows.length===selected?'selected':''}>Nederst</option>`;
}

function bookingDateMarkup(row){
 const a=row[5],b=row[6];
 const valid=d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d;
 const fmt=(d,year=true)=>new Date(d+'T12:00:00Z').toLocaleDateString('da-DK',{day:'numeric',month:'long',...(year?{year:'numeric'}:{}),timeZone:'UTC'});
 if(!valid(a)&&!valid(b))return '';
 let label=fmt(valid(a)?a:b), nights='';
 if(valid(a)&&valid(b)&&b>=a){
  if(a!==b)label=a.slice(0,7)===b.slice(0,7)?Number(a.slice(8)) + '.–' + fmt(b):fmt(a,a.slice(0,4)!==b.slice(0,4))+' – '+fmt(b);
  const n=Math.round((Date.parse(b)-Date.parse(a))/86400000);
  if(bookingCategory(row)==='hotel')nights=`<div class="booking-night-line">${n} ${n===1?'overnatning':'overnatninger'}</div>`;
 }
 return `<div class="booking-date-line"><span>${esc(label).replace(/ /g,'&nbsp;')}</span>${nights}</div>`;
}
function bookingRefreshPositions(){
 const c=bookingDialogState?.category, pair=c==='hotel'||c==='transport';
 $('bookingStartLabel').textContent=c==='hotel'?'Check-in':c==='transport'?'Afhentning':c==='fly'?'Afrejsedato':c==='train'?'Rejsedato':'Dato';
 $('bookingEndLabel').textContent=c==='hotel'?'Check-out':'Aflevering';$('bookingEndWrap').hidden=!pair;
 $('bookingNote').placeholder=({hotel:'Hotelnavn og opholdsoplysninger …',fly:'Flynummer og afgangsoplysninger …',train:'Rute og afgangsoplysninger …',transport:'Udlejningsfirma og lejeoplysninger …',other:'Bookingoplysninger …'})[c];
 const start=$('bookingStart').value,end=$('bookingEnd');end.min=start;if(start&&end.value&&end.value<start)end.value='';
 $('bookingNights').textContent=c==='hotel'&&start&&end.value?Math.round((Date.parse(end.value)-Date.parse(start))/86400000)+' overnatninger':'';
}
function openBookingAdd(category='hotel'){openBookingEditor(category,null)}
function openBookingEdit(i){const row=bookingRows()[i];if(row)openBookingEditor(bookingCategory(row),i)}
function openBookingMove(i){openBookingEdit(i)}
function openBookingEditor(category,i){
 const row=i===null?null:bookingRows()[i];bookingDialogState={index:i,category,base:JSON.stringify(bookingRows())};
 $('bookingDialogTitle').textContent=row?'Rediger booking':({hotel:'Tilføj hotel',fly:'Tilføj flybooking',train:'Tilføj togrejse',transport:'Tilføj booking',other:'Tilføj booking'})[category];
 $('bookingNote').value=row?bookingText(row):'';$('bookingNote').parentElement.dataset.replicatedValue=$('bookingNote').value;
 $('bookingStart').value=row?.[5]||'';$('bookingEnd').value=row?.[6]||'';bookingRefreshPositions();refreshSharedDates();$('bookingDialog').showModal();startLongEdit($('bookingNote'));
}
function submitBookingDialog(e){
 e.preventDefault();const st=bookingDialogState;if(!st||bookingDrag)return;
 if(JSON.stringify(bookingRows())!==st.base){alert('Listen er ændret. Luk vinduet og prøv igen.');return;}
 const category=st.category,note=compactBookingText($('bookingNote').value),start=$('bookingStart').value,end=$('bookingEndWrap').hidden?'':$('bookingEnd').value;
 if(!Object.hasOwn(bookingCategories,category)||!note.trim())return;
 if(start&&end&&end<start)return;
 ensureFlightBooking();const old=st.index===null?null:s.hotels[st.index];const row=old?[...old]:[];
 row[0]=note;row[1]='';row[2]='';row[3]=category;row[4]=old?.[4]||'';row[5]=start;row[6]=end;
 if(st.index===null)s.hotels.push(row);else s.hotels[st.index]=row;
 bookingOpen.add(category);$('bookingDialog').close();bookingDialogState=null;save();bookingRender();
}

// Budget: existing [description, DKK] records stay valid; new records append
// date, original amount, currency and rate without changing the saved section keys.
const budgetListsOpen=new Set(),budgetDaysOpen=new Set();
let budgetDialogState=null;
const budgetMoney=value=>new Intl.NumberFormat('da-DK',{maximumFractionDigits:2}).format(Number(value)||0)+' kr.';
const budgetWon=value=>new Intl.NumberFormat('da-DK',{maximumFractionDigits:2}).format(Number(value)||0)+' KRW';
const budgetToday=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
function budgetDate(value){if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return '';const d=new Date(value+'T12:00:00Z');return !isNaN(d)&&d.toISOString().slice(0,10)===value?value:'';}
function budgetDateLabel(date){return date?new Date(date+'T12:00:00').toLocaleDateString('da-DK',{day:'numeric',month:'long',year:'numeric'}):'Uden dato';}
const budgetTotal=rows=>rows.reduce((sum,row)=>sum+(Number(row[1])||0),0);
function budgetDayGroups(rows){
 const groups=new Map();
 rows.forEach((row,i)=>{const date=budgetDate(row[2]);if(!groups.has(date))groups.set(date,[]);groups.get(date).push({row,i});});
 return [...groups.entries()].sort(([a],[b])=>a===b?0:!a?1:!b?-1:a.localeCompare(b));
}
function budgetExpenseRow(row,i,mine){
 return `<div class="budget-expense-row"><div class="budget-expense-text"><span>${esc(row[0])}</span>${row[4]==='KRW'&&Number.isFinite(Number(row[3]))?'<small>'+budgetWon(row[3])+'</small>':''}</div><span class="budget-row-amount">${budgetMoney(row[1])}</span>${mine?`<div class="budget-expense-actions"><button type="button" class="pencil-icon" aria-label="Rediger udgift" onclick="openBudgetExpense(${i})">${pencilIcon}</button><button type="button" class="delete-icon" aria-label="Slet udgift" onclick="deleteBudgetExpense(${i},event.currentTarget)"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/></svg></button></div>`:''}</div>`;
}
function budgetAddButton(date){if(!date)return `<button type="button" class="section-add" onclick="openBudgetCalendar()">+ Tilføj udgift</button>`;return `<button type="button" class="section-add" onclick="openBudgetExpense(-1,'${esc(date)}')">+ Tilføj udgift</button>`;}
function budgetDaysMarkup(w,rows,mine){
 return budgetDayGroups(rows).map(([date,items])=>{const id=w+':'+date;
 return `<details class="budget-day" data-day-key="${esc(id)}" ${budgetDaysOpen.has(id)?'open':''} ontoggle="budgetRememberDay(this)"><summary><span>${esc(budgetDateLabel(date))}</span><span class="budget-day-sum">${budgetMoney(budgetTotal(items.map(x=>x.row)))}</span></summary><div class="budget-day-content">${items.map(({row,i})=>budgetExpenseRow(row,i,mine)).join('')}</div></details>`;
 }).join('');
}
function budgetRememberDay(el){if(!el.isConnected)return;const key=el.dataset.dayKey;if(el.open){budgetDaysOpen.add(key);}else budgetDaysOpen.delete(key);}
function budgetPickDate(input){const date=budgetDate(input.value);input.value='';if(date)openBudgetExpense(-1,date);}
let budgetCalendarMonth;
let budgetCalendarEditing=false;
let calendarTarget=null;
function openSharedCalendar(id){const input=document.getElementById(id);openBudgetCalendar(false,input);}
function refreshSharedDate(input){const btn=document.getElementById(input.id+"Display");if(btn)btn.textContent=input.value?new Date(input.value+"T12:00:00").toLocaleDateString("da-DK",{day:"numeric",month:"short",year:"numeric"}):"Vælg dato";}
function refreshSharedDates(){document.querySelectorAll("input[data-shared-date]").forEach(refreshSharedDate);}

function openBudgetCalendar(editing=false,target=null){calendarTarget=target;budgetCalendarEditing=editing;let d=document.getElementById('budgetCalendar151');if(!d){d=document.createElement('dialog');d.id='budgetCalendar151';d.setAttribute('aria-label','Vælg dato');document.body.appendChild(d);}const now=target&&target.value?new Date(target.value+"T12:00:00"):editing&&budgetReadDate()?new Date(budgetReadDate()+'T12:00:00'):new Date();budgetCalendarMonth=new Date(now.getFullYear(),now.getMonth(),1,12);drawBudgetCalendar();d.showModal();}
function shiftBudgetCalendar(n){budgetCalendarMonth.setMonth(budgetCalendarMonth.getMonth()+n);drawBudgetCalendar();}
function drawBudgetCalendar(){const d=document.getElementById('budgetCalendar151'),y=budgetCalendarMonth.getFullYear(),m=budgetCalendarMonth.getMonth(),offset=(new Date(y,m,1).getDay()+6)%7,count=new Date(y,m+1,0).getDate();let cells='<span></span>'.repeat(offset);for(let i=1;i<=count;i++){const date=y+'-'+String(m+1).padStart(2,'0')+'-'+String(i).padStart(2,'0');cells+=`<button type="button" data-date="${date}" class="${date===(calendarTarget?.value||budgetToday())?'today':''}" ${calendarTarget&&((calendarTarget.min&&date<calendarTarget.min)||(calendarTarget.max&&date>calendarTarget.max))?'disabled':''} onclick="chooseBudgetCalendar('${date}')">${i}</button>`;}d.innerHTML=`<div class="bc-head"><button type="button" aria-label="Forrige måned" onclick="shiftBudgetCalendar(-1)">‹</button><strong>${budgetCalendarMonth.toLocaleDateString('da-DK',{month:'long',year:'numeric'})}</strong><button type="button" aria-label="Næste måned" onclick="shiftBudgetCalendar(1)">›</button></div><div class="bc-grid">${['Ma','Ti','On','To','Fr','Lø','Sø'].map(x=>'<small>'+x+'</small>').join('')}${cells}</div><button type="button" class="bc-cancel" onclick="document.getElementById('budgetCalendar151').close()">✕ Annuller</button>`;}
function chooseBudgetCalendar(date){if(!budgetDate(date))return;const target=calendarTarget;if(target&&((target.min&&date<target.min)||(target.max&&date>target.max)))return;document.getElementById('budgetCalendar151').close();calendarTarget=null;if(target){target.value=date;target.dispatchEvent(new Event('change',{bubbles:true}));refreshSharedDates();return;}if(budgetCalendarEditing){$('budgetExpenseDate').value=date;budgetEditDateChanged();}else openBudgetExpense(-1,date);}

function budgetDatePicker(){return `<label class="budget-date-picker"><span>+ Tilføj dato</span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/></svg><button type="button" onclick="openBudgetCalendar()" aria-label="Tilføj dato">Vælg dato</button></label>`;}
function budgetRememberList(el){if(!el.isConnected)return;if(el.open)budgetListsOpen.add(el.dataset.person);else budgetListsOpen.delete(el.dataset.person);}
const budgetPersonOpen=new Map();
function rememberBudgetPerson(el){if(el.isConnected)budgetPersonOpen.set(el.dataset.budgetPerson,el.open)}
function budgetRender(){
 return people.map(w=>{
  const mine=w===ownPerson(),v=s['budget_'+w],total=budgetTotal(v.expenses),limit=Number(v.budget)||0,remaining=limit-total,open=budgetListsOpen.has(w);
  const fraction=limit?Math.min(100,Math.max(0,100*total/limit)):0;
  return `<details class="budget-card person-fold" data-budget-person="${w}" ${(budgetPersonOpen.get(w)??mine)?'open':''} ontoggle="rememberBudgetPerson(this)"><summary><h2>${personName(w)}s budget</h2></summary><div class="person-fold-content"><div class="budget-fixed181"><div class="budget-overview-panel"><div class="budget-overview"><div class="budget-limit budget-card-heading" style="margin:0"><div><small>Budget</small><strong>${budgetMoney(limit||0)}</strong></div>${mine?`<button type="button" class="pencil-icon" aria-label="Rediger budget" onclick="openBudgetLimit()">${pencilIcon}</button>`:''}</div><div><small>Forbrugt</small><strong>${budgetMoney(total)}</strong></div><div><small>Tilbage</small><strong class="${limit&&remaining<0?'budget-negative':''}">${limit?budgetMoney(remaining):(total? '–':budgetMoney(0))}</strong></div></div>${limit?`<div class="budget-meter" role="progressbar" aria-label="Andel af budget brugt" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(fraction)}"><span style="width:${fraction}%"></span></div>`:''}</div>${mine?budgetAddButton(''):''}</div><div class="budget-expenses-wrap"><div id="budget-days-${w}">${budgetDaysMarkup(w,v.expenses,mine)}</div></div></div></details>`;
 }).join('');
}
function budgetSnapshot(){const key=personalKey('budget');return {key,base:JSON.stringify(s[key])};}
function budgetDialogValid(st){return st&&st.key===personalKey('budget')&&JSON.stringify(s[st.key])===st.base;}
function openBudgetLimit(){
 budgetDialogState={...budgetSnapshot(),type:'limit'};
 $('budgetLimitInput').value=s[budgetDialogState.key].budget||'';
 $('budgetLimitDialog').showModal();
}
function submitBudgetLimit(e){
 e.preventDefault();const st=budgetDialogState;if(!budgetDialogValid(st)||st.type!=='limit'){alert('Budgettet er ændret. Luk vinduet og prøv igen.');return;}
 const value=$('budgetLimitInput').value.trim(),n=value===''?0:Number(value);
 if(!Number.isFinite(n)||n<0){alert('Skriv et gyldigt budget.');return;}
 s[st.key].budget=n;$('budgetLimitDialog').close();budgetDialogState=null;save();render();
}
const budgetRateCacheKey='korea-budget-ecb-rate-v1';
function budgetReadCachedRate(){
 try{const x=JSON.parse(localStorage.getItem(budgetRateCacheKey)||'null');
 if(x&&Number.isFinite(x.rate)&&x.rate>0&&budgetDate(x.date)&&Number.isFinite(x.fetchedAt))return x;}catch{}
 return null;
}
function budgetApplyRate(st,rate,date,source){
 if(st!==budgetDialogState)return;
 st.rateSource=source;st.rateDate=date||'';
 $('budgetExpenseRate').value=String(rate);
 $('budgetRateStatus').textContent=source==='ecb'?'Automatisk kurs · ECB '+budgetDateLabel(date):source==='cache'?'Senest hentet · ECB '+budgetDateLabel(date):'Gemt kurs'+(date?' · '+budgetDateLabel(date):'');
 $('budgetRateRetry').hidden=true;budgetConversionPreview();
}
async function budgetFetchRate(force=false){
 const st=budgetDialogState;if(!st||$('budgetExpenseUnit').value!=='KRW'||st.rateLoading)return;
 if(!force&&st.rateSource)return;
 const cache=budgetReadCachedRate(),previousRate=$('budgetExpenseRate').value;
 if(cache&&navigator.onLine===false){budgetApplyRate(st,cache.rate,cache.date,'cache');$('budgetRateRetry').hidden=false;return;}
 if(cache){budgetApplyRate(st,cache.rate,cache.date,'cache');if(!force&&Date.now()-cache.fetchedAt<15*60*1000){budgetApplyRate(st,cache.rate,cache.date,'ecb');return;}}
 else {$('budgetExpenseRate').value='';$('budgetRateStatus').textContent='Henter seneste dagskurs…';}
 st.rateLoading=true;$('budgetExpenseSave').disabled=true;
 if(cache)$('budgetRateStatus').textContent='Opdaterer kurs · senest hentet '+budgetDateLabel(cache.date);
 const token=(st.rateToken||0)+1;st.rateToken=token;
 const active=()=>budgetDialogState===st&&st.rateToken===token&&$('budgetExpenseUnit').value==='KRW'&&$('budgetExpenseDialog').open;
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),7000);
 try{
  const res=await Promise.resolve({ok:true,json:async()=>({date:'2027-09-05',rate:200})});
  if(!res.ok)throw Error('Kurs ikke tilgængelig');
  const data=await res.json(),rate=Number(data.rate),date=budgetDate(data.date);
  if(!Number.isFinite(rate)||rate<=0||!date||(data.base&&String(data.base).toUpperCase()!=='DKK')||(data.quote&&String(data.quote).toUpperCase()!=='KRW'))throw Error('Ugyldig kurs');
  try{localStorage.setItem(budgetRateCacheKey,JSON.stringify({rate,date,fetchedAt:Date.now()}));}catch{}
  if(active()){budgetApplyRate(st,rate,date,'manual');$('budgetRateStatus').textContent='Fiktiv testkurs';}
 }catch(e){
  if(active()){
   if(cache)budgetApplyRate(st,cache.rate,cache.date,'cache');
   else {if(Number(previousRate)>0&&st.rateSource==='manual')$('budgetExpenseRate').value=previousRate;$('budgetRateStatus').textContent='Kunne ikke hente kurs. Indtast den manuelt, eller prøv igen.';budgetConversionPreview();}
   $('budgetRateRetry').hidden=false;
  }
 }finally{clearTimeout(timer);st.rateLoading=false;if(budgetDialogState===st)$('budgetExpenseSave').disabled=false;}
}
function budgetManualRate(){
 const st=budgetDialogState;if(st){st.rateToken=(st.rateToken||0)+1;st.rateSource='manual';st.rateDate='';}
 $('budgetExpenseSave').disabled=false;$('budgetRateStatus').textContent='Manuel kurs';$('budgetRateRetry').hidden=false;budgetConversionPreview();
}
function budgetRateVisibility(){
 const krw=$('budgetExpenseUnit').value==='KRW';$('budgetExpenseAmount').inputMode=krw?'numeric':'decimal';$('budgetExpenseAmount').min=krw?'1':'0.000001';$('budgetExpenseAmount').step=krw?'1':'any';document.querySelectorAll('.budget-unit-choice button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.unit===$('budgetExpenseUnit').value)));$('budgetRateWrap').hidden=!krw;
 $('budgetExpenseRate').required=krw;$('budgetExpenseSave').disabled=Boolean(krw&&budgetDialogState?.rateLoading&&budgetDialogState?.rateSource!=='manual');budgetConversionPreview();
 if(krw)budgetFetchRate();
}
function budgetConversionPreview(){
 const a=Number($('budgetExpenseAmount').value),r=Number($('budgetExpenseRate').value);
 $('budgetConversion').textContent=$('budgetExpenseUnit').value==='KRW'?(a>0&&r>0&&Number.isFinite(a/r)?budgetMoney(a/r):''):budgetMoney(a||0);$('budgetRateWrap').classList.toggle('rate-ready',r>0);$('budgetRateWrap').hidden=$('budgetExpenseUnit').value!=='KRW'||r>0;if($('budgetExpenseUnit').value==='KRW'&&!(r>0))$('budgetRateWrap').querySelector('details').open=true;else $('budgetRateWrap').querySelector('details').open=false;
}
function budgetDateOptions(selected,allowEmpty){
 const input=$('budgetExpenseDate');input.value=budgetDate(selected)||'';input.required=!allowEmpty&&!budgetDialogState?.fixedDate;input.classList.toggle('has-date',!!input.value);
}
function budgetReadDate(){return budgetDialogState?.fixedDate||budgetDate($('budgetExpenseDate').value);}
function parkBudgetEditor(){const d=$('budgetExpenseDialog');document.body.classList.remove('budget-focus');if(d&&d.closest('#view')){if(d.open)d.removeAttribute('open');document.body.appendChild(d);d.classList.remove('budget-inline-editor');}document.querySelectorAll('.budget-focus-wrap,.budget-focus-person').forEach(el=>el.classList.remove('budget-focus-wrap','budget-focus-person'));}
function cancelBudgetExpense(){const d=$('budgetExpenseDialog');if(d.open)d.close();parkBudgetEditor();budgetDialogState=null;}
function budgetEditDateChanged(){const input=$('budgetExpenseDate');input.classList.toggle('has-date',!!input.value);$('budgetFixedDate').textContent=budgetDateLabel(budgetDate(input.value));if(budgetDialogState)budgetDialogState.fixedDate='';}
function budgetSelectUnit(unit){$('budgetExpenseUnit').value=unit;budgetRateVisibility();}
function openBudgetExpense(i,day){
 if(i<0&&!budgetDate(day)){openBudgetCalendar();return;}
 parkBudgetEditor();
 const snap=budgetSnapshot(),row=i>=0?s[snap.key].expenses[i]:null;if(i>=0&&!row)return;
 const fixedDate='';
 budgetDialogState={...snap,type:'expense',index:i,fixedDate};
 $('budgetDateControls').hidden=false;$('budgetFixedDate').hidden=false;
 $('budgetExpenseName').value=row?.[0]??'';
 budgetDateOptions(row?budgetDate(row[2]):budgetDate(day),Boolean(row&&!budgetDate(row[2])));budgetEditDateChanged();
 const krw=row?.[4]==='KRW'&&Number(row[3])>0&&Number(row[5])>0;
 $('budgetExpenseUnit').value=row?(krw?'KRW':'DKK'):(localStorage.getItem('shared-demo201-last-unit')||'KRW');
 $('budgetExpenseAmount').value=row?(krw?row[3]:row[1]):'';
 $('budgetExpenseRate').value='';$('budgetRateStatus').textContent='';$('budgetRateRetry').hidden=true;
 if(krw)budgetApplyRate(budgetDialogState,Number(row[5]),budgetDate(row[7]),'saved');
 const dlg=$('budgetExpenseDialog');budgetRateVisibility();dlg.showModal();

}
function submitBudgetExpense(e){
 e.preventDefault();const st=budgetDialogState;if(!budgetDialogValid(st)||st.type!=='expense'){alert('Budgettet er ændret. Luk vinduet og prøv igen.');return;}
 if($('budgetExpenseUnit').value==='KRW'&&st.rateLoading&&st.rateSource!=='manual'){alert('Vent et øjeblik, mens dagskursen hentes.');return;}
 const name=$('budgetExpenseName').value.trim(),amount=Number($('budgetExpenseAmount').value),unit=$('budgetExpenseUnit').value,rate=unit==='KRW'?Number($('budgetExpenseRate').value):1,date=budgetReadDate();
 if(!name||!Number.isFinite(amount)||amount<=0||(unit==='KRW'&&!Number.isSafeInteger(amount))||!Number.isFinite(rate)||rate<=0||!['DKK','KRW'].includes(unit)||(!date&&($('budgetExpenseDate').value!==''||st.index<0||budgetDate(s[st.key].expenses[st.index]?.[2])))){alert('Udfyld dato, udgift, beløb og eventuel kurs.');return;}
 const dkk=unit==='KRW'?amount/rate:amount;if(!Number.isFinite(dkk)){alert('Kontrollér beløbet.');return;}
 const original=st.index>=0?s[st.key].expenses[st.index]:null;
 const rateSource=unit==='KRW'?(st.rateSource==='saved'?(original?.[6]||'manual'):(st.rateSource||'manual')):'';
 const row=[name,dkk,date,amount,unit,rate,rateSource,unit==='KRW'?st.rateDate||'':''],rows=s[st.key].expenses;
 if(st.index<0)rows.push(row);else rows[st.index]=row;localStorage.setItem('shared-demo201-last-unit',unit);
 const w=ownPerson();budgetListsOpen.add(w);budgetDaysOpen.add(w+':'+date);
 cancelBudgetExpense();save();render();
}
function deleteBudgetExpense(i,event){
 const rows=s[personalKey('budget')].expenses;if(!rows[i])return;const base=JSON.stringify(rows);
 const row=rows[i];askDelete('Vil du slette '+row[0]+' – '+(row[4]==='KRW'?budgetWon(row[3]):budgetMoney(row[1]))+'?',()=>{if(JSON.stringify(s[personalKey('budget')].expenses)!==base){render();return;}s[personalKey('budget')].expenses.splice(i,1);save();render();});
}

function adjustSightOrder(group,prefix,i){const k='sight_order_'+group;if(!Array.isArray(s[k]))return;s[k]=s[k].filter(x=>x!==prefix+i).map(x=>x.startsWith(prefix)&&Number(x.slice(prefix.length))>i?prefix+(Number(x.slice(prefix.length))-1):x)}

// Keep all nested accordion headers stationary when toggled.
document.addEventListener('click',function(e){
 const summary=e.target.closest?.('#view details > summary');
 if(!summary || e.defaultPrevented || e.target.closest('button,a,input,textarea,select,label'))return;
 const detail=summary.parentElement;
 const top=summary.getBoundingClientRect().top;
 e.preventDefault();
 detail.open=!detail.open;
 if(typeof toggleSightCity==='function' && detail.matches('.sight-city[data-city]'))toggleSightCity(detail);
 const delta=summary.getBoundingClientRect().top-top;
 if(Math.abs(delta)>1)$('view').scrollBy({top:delta,behavior:'instant'});
});

function inlineSightEdit(button,group,i,custom){
 const row=button.closest('.sight-sort-row'), card=row.querySelector('.sight-card');
 if(row.classList.contains('sight-editing'))return;
 const old=custom?s['sight_'+group+'_'+ownPerson()][i]:suggestedValue(group,i); if(!old)return;
 const link=row.querySelector('.sight-footer a');const fixedMap=link?{url:link.href,label:link.textContent.replace(/\s*↗\s*$/,'')}:old.fixedMap;
 const h=card.querySelector('h3'), existing=card.querySelector('p');
 const name=document.createElement('textarea'),desc=document.createElement('textarea');
 for(const [el,value,label] of [[name,old.name,'Navn'],[desc,old.description,'Beskrivelse']]){el.rows=1;el.value=value||'';el.setAttribute('aria-label',label);el.className='inline-sight-field';el.addEventListener('input',()=>growListEdit(el));}
 name.classList.add('inline-sight-name');desc.placeholder='Skriv en beskrivelse…';h.replaceWith(name);if(existing)existing.replaceWith(desc);else card.append(desc);
 const actions=row.querySelector('.sort-actions'),original=actions.innerHTML;
 row.classList.add('sight-editing');button.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L19 7"/></svg>';button.setAttribute('aria-label','Gem ændring');button.onclick=()=>{if(!name.value.trim())return;const next={...old,name:name.value.trim(),description:finishLongValue(desc,old.description||''),fixedMap};if(custom)s['sight_'+group+'_'+ownPerson()][i]=next;else s['suggested_'+group+'_'+i]=next;openSightCity=group;save();render();};
 const cancel=actions.querySelector('.delete-icon');cancel.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';cancel.setAttribute('aria-label','Annullér');cancel.onclick=()=>{name.replaceWith(h);if(existing)desc.replaceWith(existing);else desc.remove();actions.innerHTML=original;actions.classList.remove('budget-delete-pending');row.classList.remove('sight-editing');};
 growListEdit(name);growListEdit(desc);startLongEdit(desc);
}

// Release interrupted drag gestures before navigating; do not commit an unfinished move.
function recoverMenuDrag(){
 if(smoothDrag){const d=smoothDrag;smoothCleanup(d);try{if(d.handle.hasPointerCapture(d.id))d.handle.releasePointerCapture(d.id)}catch{}}
 if(bookingDrag){const d=bookingDrag;bookingDrag=null;cancelAnimationFrame(bookingFrame);d.list.inert=false;d.list.classList.remove('booking-moving','booking-settling');for(const r of d.rows){r.style.transform='';r.classList.remove('booking-dragging','booking-settle-active')}for(const [n,f] of [['pointermove',bookingPointerMove],['pointerup',bookingPointerEnd],['pointercancel',bookingPointerEnd],['lostpointercapture',bookingPointerEnd]])d.list.removeEventListener(n,f);try{if(d.list.hasPointerCapture(d.id))d.list.releasePointerCapture(d.id)}catch{}}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)recoverMenuDrag()});
window.addEventListener('pagehide',recoverMenuDrag);

function askDelete(message, action, title='Slet?'){
 const d=document.createElement('dialog');d.className='delete-confirm-dialog';d.innerHTML='<strong>Slet?</strong><p></p><div class="delete-confirm-actions"><button type="button" class="pencil-icon">× Annuller</button><button type="button" class="delete-icon"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M5 6l1 14h12l1-14M10 10v6M14 10v6"/></svg> Slet</button></div>';d.querySelector('strong').textContent=title==='Slet?' && /(?:KRW|kr\.)\?$/.test(message)?'Slet udgift?':title;d.querySelector('p').textContent=message;document.body.appendChild(d);const close=()=>{d.close();d.remove()};d.querySelector('.delete-icon').onclick=()=>{close();action()};d.querySelector('.pencil-icon').onclick=close;d.addEventListener('cancel',e=>{e.preventDefault();close()});d.showModal();d.querySelector('.pencil-icon').focus();
}

$('budgetExpenseDialog').addEventListener('cancel',e=>{e.preventDefault();cancelBudgetExpense();});

// Keep the first tap on an edit action from blurring its input before click.
document.addEventListener('pointerdown',e=>{const b=e.target.closest?.('button');if(!b)return;const a=b.getAttribute('aria-label')||b.textContent.trim();if((/^(Gem|Annull)/i.test(a)||b.type==='submit'||b.classList.contains('cancel-edit'))&&document.activeElement?.matches('textarea,input:not([type=checkbox])'))e.preventDefault();},true);

// Preserve the independent menu viewport during synchronous updates.
const render177=render;render=function(){const view=$('view'),y=view.scrollTop;try{return render177.apply(this,arguments)}finally{if(page)view.scrollTop=y;}};

// A single tap on an app save/cancel action must also dismiss the keyboard.
function editAction(target){
 const b=target?.closest?.('button');
 if(!b||b.disabled)return null;
 const label=b.getAttribute('aria-label')||b.textContent.trim();
 return /^(Gem|Annull)/i.test(label)||b.type==='submit'||b.classList.contains('cancel-edit')?b:null;
}
function activeTextField(){const f=document.activeElement;return f?.matches('textarea,input:not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]):not([type=file])')&&!f.readOnly?f:null;}
// On touch devices handle a stationary tap before the native keyboard changes layout.
let editTap=null;
document.addEventListener('touchstart',e=>{const b=editAction(e.target),f=activeTextField(),t=e.changedTouches[0];editTap=b&&f&&e.touches.length===1?{b,f,id:t.identifier,x:t.clientX,y:t.clientY}:null;},{capture:true,passive:true});
document.addEventListener('touchmove',e=>{if(!editTap)return;const t=[...e.changedTouches].find(t=>t.identifier===editTap.id);if(t&&Math.hypot(t.clientX-editTap.x,t.clientY-editTap.y)>10)editTap=null;},{capture:true,passive:true});
document.addEventListener('touchcancel',()=>{editTap=null;},true);
document.addEventListener('touchend',e=>{const tap=editTap;editTap=null;if(!tap||!tap.b.isConnected||tap.b.disabled||!e.cancelable)return;const t=[...e.changedTouches].find(t=>t.identifier===tap.id);if(!t||Math.hypot(t.clientX-tap.x,t.clientY-tap.y)>10)return; e.preventDefault();tap.b.click();},{capture:true,passive:false});
document.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch'&&editAction(e.target)&&activeTextField())e.preventDefault();},true);
document.addEventListener('click',e=>{if(editAction(e.target))activeTextField()?.blur();},true);
document.addEventListener('submit',()=>{activeTextField()?.blur();},true);

// Preserve the independent menu viewport during synchronous updates.

// v184: commit text on leaving its editor, without a second save tap.
const autoScopes='.personal-item.editing,.list-add-form:not([hidden]),.sight-editing,.album-sort-row[data-editing]';
function autoScope(f){return f?.closest?.(autoScopes)|| (f?.hasAttribute('data-edit-initial')?(f.closest('.note-sort-row,.route-info,.booking-card,.flat-plan-day,.misc-note,.day-card')):null);}
let autoBusy=false,autoCancelPending=false;
function markAutoCancel(e){if(e.target.closest?.('.cancel-edit,[aria-label="Annullér"],.entry-cancel,[aria-label="Annuller"]')){autoCancelPending=true;setTimeout(()=>autoCancelPending=false,700);}}
document.addEventListener('pointerdown',markAutoCancel,true);document.addEventListener('touchstart',markAutoCancel,true);
function autoFinish(g){if(!g?.isConnected||autoBusy)return;autoBusy=true;try{
 if(g.matches('.list-add-form')){finishPersonalAdd();return;}
 const f=g.querySelector('textarea');const b=g.querySelector('.focus-pencil.is-editing,button[aria-label="Gem ændring"],button[aria-label="Gem"]');
 if(b?._finishEdit){b._finishEdit(true);return;}
 if(g.matches('.personal-item.editing')&&!f.value.trim()){render();return;}
 if(g.matches('.sight-editing')&&!f.value.trim()){g.querySelector('.cancel-edit,[aria-label="Annullér"]')?.click();return;}
 if(b?.type==='submit'){b.form.requestSubmit();return;}
 if(b?.onclick){Promise.resolve(b.onclick()).catch(console.error);}
 }finally{autoBusy=false;}}
function autoDialog(d){if(!d?.open||autoBusy||document.getElementById('budgetCalendar151')?.open)return;
 const id=d.id;let valid=false;
 if(id==='entryDialog'){valid=!!$('entryText').value.trim()||!!$('entryId').value; if(!valid){d.close();return;}autoBusy=true;Promise.resolve(saveDayEntry()).finally(()=>autoBusy=false);return;}
 if(id==='bookingDialog'){valid=!!$('bookingNote').value.trim()&&(! $('bookingStart').value||!$('bookingEnd').value||$('bookingEndWrap').hidden||$('bookingEnd').value>=$('bookingStart').value);}
 if(id==='budgetLimitDialog'){valid=$('budgetLimitInput').validity.valid;}
 if(id==='budgetExpenseDialog'){const st=budgetDialogState,u=$('budgetExpenseUnit').value,a=Number($('budgetExpenseAmount').value);valid=!!st&&!!$('budgetExpenseName').value.trim()&&a>0&&Number.isFinite(a)&&(u==='DKK'||(Number.isSafeInteger(a)&&Number($('budgetExpenseRate').value)>0&&(!st.rateLoading||st.rateSource==='manual')));}
 if(id==='sightEditDialog'){valid=!!$('sightName').value.trim()&&(!$('sightUrl').value||/^https?:\/\//i.test($('sightUrl').value));}
 if(valid){autoBusy=true;try{d.querySelector('form')?.requestSubmit();}finally{autoBusy=false;}}
}
const autoDialogs='#entryDialog,#bookingDialog,#budgetLimitDialog,#budgetExpenseDialog,#sightEditDialog';
document.addEventListener('focusout',e=>{const f=e.target,g=autoScope(f),d=f.closest?.(autoDialogs);if(!g&&!d)return;setTimeout(()=>{const a=document.activeElement;if(g&&!g.contains(a)&&!autoCancelPending&&!miscCalendarBusy194)autoFinish(g);else if(d?.open&&a===document.body&&!autoCancelPending)autoDialog(d);},0);});
// Save before navigation, rather than opening the old unsaved-draft prompt.
document.addEventListener('pointerdown',e=>{const f=activeTextField(),g=autoScope(f);if(g&&!g.contains(e.target)&&!autoCancelPending&&!miscCalendarBusy194){autoFinish(g);}},true);
document.addEventListener('click',e=>{const d=e.target.closest?.(autoDialogs);if(d&&e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)autoDialog(d);}},true);
// Multi-field forms stay open while switching fields; a textual finish action is available when the keyboard is hidden.
for(const d of document.querySelectorAll(autoDialogs)){const b=d.querySelector('button[type=submit],.entry-save');if(b){b.textContent='Færdig';b.setAttribute('aria-label','Færdig – gem automatisk');b.classList.add('auto-finish');b.style.setProperty('font-size','14px','important');b.style.setProperty('color','#304536','important');}}

// v188: retain the existing save handlers, with a consistent textual action.
function finishLabels188(){
 for(const b of document.querySelectorAll('#view button.is-editing,#view button[aria-label="Gem ændring"],#view button[aria-label="Gem nyt punkt"],#view button[aria-label="Gem"],dialog button.auto-finish')){
  if(b.textContent!=='Færdig')b.textContent='Færdig';
 }
}
const moveFinish=$('albumMoveDialog').querySelector('button[type=submit]');moveFinish.textContent='Færdig';moveFinish.classList.add('auto-finish');
new MutationObserver(finishLabels188).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-label','class']});finishLabels188();

// Keep the panel inside the actual visible viewport, including Safari toolbar changes.
function fitMenu191(){
 const v=window.visualViewport,p=$('menuPanel178');
 p.style.setProperty('--menu-top',Math.max(0,v?.offsetTop||0)+'px');
 p.style.setProperty('--menu-height',(v?.height||window.innerHeight)+'px');
}
window.visualViewport?.addEventListener('resize',fitMenu191);
window.visualViewport?.addEventListener('scroll',fitMenu191);
window.addEventListener('resize',fitMenu191);window.addEventListener('scroll',fitMenu191,{passive:true});
const openPage190=openPage;openPage=function(p){fitMenu191();openPage190(p);fitMenu191();};fitMenu191();

// v192: prevent scroll chaining and short-page rubber banding.
(()=>{
 const view=$('view'),panel=$('menuPanel178');
 function measure(){if(panel.hidden)return;const short=view.scrollHeight<=view.clientHeight+1;view.classList.toggle('no-scroll192',short);if(short&&view.scrollTop!==0)view.scrollTop=0;}
 let pending=false;function schedule(){if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;measure();});}
 new ResizeObserver(schedule).observe(view);
 new MutationObserver(schedule).observe(view,{subtree:true,childList:true,attributes:true,characterData:true});
 new MutationObserver(schedule).observe(panel,{attributes:true,attributeFilter:['hidden']});
 window.visualViewport?.addEventListener('resize',schedule);view.addEventListener('toggle',schedule,true);
 let lastY=null;
 panel.addEventListener('touchstart',e=>{lastY=e.touches.length===1?e.touches[0].clientY:null;},{passive:true});
 panel.addEventListener('touchmove',e=>{if(lastY===null||e.touches.length!==1)return;const y=e.touches[0].clientY,dy=y-lastY;lastY=y;if(!dy||!e.cancelable)return;
 if(e.target.closest('textarea,input,select,[contenteditable=true]'))return;
 let n=e.target;while(n&&n!==panel){if(n instanceof HTMLElement&&/auto|scroll/.test(getComputedStyle(n).overflowY)&&n.scrollHeight>n.clientHeight+1){if((dy<0&&n.scrollTop<n.scrollHeight-n.clientHeight-1)||(dy>0&&n.scrollTop>1))return;}n=n.parentElement;}
 e.preventDefault();},{passive:false});
 schedule();
})();

// Optional note date, using the existing modal calendar.
var miscCalendarBusy194=false;
function miscDateLabel196(d){return budgetDate(d)?budgetDateLabel(d):'';}
function miscParseDate196(v){v=v.trim().toLowerCase();if(budgetDate(v))return v;const m=v.match(/^(\d{1,2})\.\s*(januar|februar|marts|april|maj|juni|juli|august|september|oktober|november|december)\s+(\d{4})$/);if(!m)return '';const months='januar februar marts april maj juni juli august september oktober november december'.split(' ');return budgetDate(m[3]+'-'+String(months.indexOf(m[2])+1).padStart(2,'0')+'-'+m[1].padStart(2,'0'));}
function miscRefreshDate195(row){
 const input=row.querySelector('input[id^="miscDate194_"]'),d=budgetDate(input.value),label=row.querySelector('.misc-date194'),field=row.querySelector('.misc-date-edit196'),editing=!!row.querySelector('.focus-pencil.is-editing');
 label.textContent=miscDateLabel196(d);label.hidden=editing||!d;field.hidden=!editing;field.value=miscDateLabel196(d);
}
function miscPrepareDate195(row,editor){
 const input=row.querySelector('input[id^="miscDate194_"]'),field=row.querySelector('.misc-date-edit196'),i=Number(input.id.split('_').pop()),n=s[personalKey('misc')][i],finish=editor._finishEdit;
 editor._finishEdit=commit=>{if(commit){const parsed=miscParseDate196(field.value);if(field.value.trim()&&!parsed){field.setCustomValidity('Skriv en gyldig dato eller slet hele datoen.');field.reportValidity();return;}n.date=parsed;input.value=parsed;}else input.value=budgetDate(n.date);finish(commit);miscRefreshDate195(row);save();render();};
 field.oninput=()=>{field.setCustomValidity('');input.value=miscParseDate196(field.value);};miscRefreshDate195(row);
}
function miscCalendar194(i){
 const input=$('miscDate194_'+i),row=input.closest('.note-sort-row'),n=s[personalKey('misc')][i];
 miscCalendarBusy194=true;
 input.onchange=()=>{if(row.querySelector('.focus-pencil.is-editing')){row.querySelector('.misc-date-edit196').setCustomValidity('');miscRefreshDate195(row);}else{n.date=budgetDate(input.value);save();render();}};
 openBudgetCalendar(false,input);const dialog=$('budgetCalendar151');
 dialog.addEventListener('close',()=>{setTimeout(()=>{miscCalendarBusy194=false;},100);},{once:true});
}
