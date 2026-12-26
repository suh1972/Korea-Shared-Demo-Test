// Demo only. No account, external requests or production sync.
let session={person:localStorage.getItem('korea-shared-demo201-person')==='robin'?'robin':'alex'},ready=true;
function status(t){$('syncStatus').textContent=t}
function sync(){status('TEST · gemt lokalt på denne enhed')}
function showApp(){$('nav').hidden=false;$('view').hidden=false;document.querySelector('footer').hidden=false;$('syncBox').hidden=false;$('testPerson').value=session.person;sync()}
function switchTestPerson(person){if(!['alex','robin'].includes(person))return;session={person};localStorage.setItem('korea-shared-demo201-person',person);if(page)render();showApp()}
showApp();
