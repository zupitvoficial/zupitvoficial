// Access form: values are validated in memory only; they are never stored or transmitted.
const accessForm=document.getElementById('accessForm');
const accessGate=document.getElementById('accessGate');
const appShell=document.getElementById('appShell');
const accessError=document.getElementById('accessError');
accessForm.addEventListener('submit',event=>{
 event.preventDefault();
 const name=document.getElementById('visitorName').value.trim();
 const email=document.getElementById('visitorEmail').value.trim();
 // O campo aceita qualquer texto digitado; apenas exige que não fique vazio.
 if(!name||!email){
  accessError.textContent=!name?'Informe seu nome.':'Digite seu e-mail para continuar.';
  return;
 }
 accessError.textContent='';
 accessForm.reset();
 accessGate.classList.add('is-hidden');
 appShell.removeAttribute('inert');
 appShell.removeAttribute('aria-hidden');
 document.body.classList.remove('access-locked');
});
document.body.classList.add('access-locked');

const services=[
 {name:'Pluto TV',url:'https://pluto.tv/br'},
 {name:'Plex',url:'https://watch.plex.tv/pt-BR'},
 {name:'Runtime',url:'https://www.runtime.tv/pt-br/linear/runtime'},
 {name:'Samsung TV Plus',url:'https://www.samsung.com/br/tvs/smart-tv/samsung-tv-plus/'}
];
const key='zupi-tv-favorites-v1';
let favorites=JSON.parse(localStorage.getItem(key)||'[]');
const toast=document.getElementById('toast');let toastTimer;
function notify(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2200)}
function renderFavorites(){const list=document.getElementById('favoritesList');document.getElementById('favCount').textContent=favorites.length;if(!favorites.length){list.innerHTML='<div class="empty-state"><span>♡</span><strong>Sua lista está vazia</strong><p>Salve uma plataforma para encontrá-la aqui.</p></div>';return}list.innerHTML=favorites.map(name=>{const s=services.find(x=>x.name===name);return `<div class="favorite-item"><strong>${name}</strong><a href="${s.url}" target="_blank" rel="noopener">ABRIR ↗</a><button class="remove-fav" data-remove="${name}" aria-label="Remover ${name}" style="background:none;border:0;color:#ff7650;cursor:pointer;font-size:17px">×</button></div>`}).join('');list.querySelectorAll('[data-remove]').forEach(b=>b.addEventListener('click',()=>{favorites=favorites.filter(x=>x!==b.dataset.remove);saveFavorites();notify('Removido da sua lista.')}))}
function saveFavorites(){localStorage.setItem(key,JSON.stringify(favorites));renderFavorites()}
// Favorite controls appear on hover/focus without cluttering the service cards.
document.querySelectorAll('.platform-card').forEach(card=>{const name=card.querySelector('h3').textContent;const btn=document.createElement('button');btn.className='favorite-toggle';btn.type='button';btn.textContent=favorites.includes(name)?'♥ Salvo':'♡ Salvar';btn.setAttribute('aria-label',`Salvar ${name} na minha lista`);btn.style.cssText='position:absolute;right:15px;top:16px;border:1px solid #ffffff22;background:#0c111a99;color:#fff;border-radius:20px;padding:6px 9px;font:700 9px Inter;cursor:pointer;z-index:2';btn.addEventListener('click',()=>{if(favorites.includes(name)){favorites=favorites.filter(x=>x!==name);btn.textContent='♡ Salvar';notify('Removido da sua lista.')}else{favorites.push(name);btn.textContent='♥ Salvo';notify('Adicionado à sua lista!')}saveFavorites()});card.appendChild(btn)});
renderFavorites();
document.querySelectorAll('.category-card').forEach(card=>card.addEventListener('click',()=>{const category=card.dataset.category;const targets=category==='Esportes'||category==='Canais ao vivo'?[services[0],services[1]]:[services[0],services[1],services[2]];notify(`Veja opções de ${category} nas plataformas .`);document.getElementById('plataformas').scrollIntoView({behavior:'smooth'});document.querySelectorAll('.platform-card').forEach(el=>el.style.outline='none');targets.forEach(s=>{const el=[...document.querySelectorAll('.platform-card')].find(c=>c.querySelector('h3').textContent===s.name);if(el)el.style.outline='2px solid #ff6549'})}));
document.getElementById('searchInput').addEventListener('input',e=>{const q=e.target.value.toLocaleLowerCase('pt-BR').trim();let count=0;document.querySelectorAll('.platform-card').forEach(c=>{const match=c.innerText.toLocaleLowerCase('pt-BR').includes(q);c.style.display=match?'flex':'none';if(match)count++});document.querySelectorAll('.category-card').forEach(c=>{const match=c.innerText.toLocaleLowerCase('pt-BR').includes(q)||c.dataset.category.toLocaleLowerCase('pt-BR').includes(q);c.style.display=match?'block':'none'});if(q&&count===0)notify('Nenhuma plataforma encontrada com esse termo.')});
const sidebar=document.getElementById('sidebar');document.getElementById('menuToggle').addEventListener('click',()=>sidebar.classList.toggle('open'));document.querySelectorAll('.nav-link').forEach(a=>a.addEventListener('click',()=>{document.querySelectorAll('.nav-link').forEach(x=>x.classList.remove('active'));a.classList.add('active');sidebar.classList.remove('open')}));
if('serviceWorker' in navigator && location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(()=>{}));
