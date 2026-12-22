/* ZUPI TV — página inicial com 200 conteúdos distintos em quatro fileiras. */
const IMG="https://image.tmdb.org/t/p/w500";
const catalog=[

["A Origem","filmes","2010","/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg"],
["Titanic","filmes","1997","/9xjZS2rlVxm8SFx8es8iQ9k5G1.jpg"],
["Breaking Bad","series","2008","/ggFHVNu6YYI5L9pCfOacjizRGt.jpg"],
["Stranger Things","series","2016","/49WJfeN0moxb9IPfGn8AIqMGskD.jpg"],
["Vingadores: Ultimato","acao","2019","/or06FN3Dka5tukK1e9sl16pB3iy.jpg"],
["John Wick","acao","2014","/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg"],
["Deadpool","comedia","2016","/zq8Cl3PNIDZU3iWNR3W6j7h7s5.jpg"],
["Se Beber, Não Case!","comedia","2009",""],
["A Freira","terror","2018","/sFC1ElvoKGdHJIWRpNB3xWJ9lJA.jpg"],
["Pânico","terror","1996","/lRQiJXETkCnVVurHmglNvMXrENn.jpg"],
["Nosso Planeta","documentarios","2019",""],
["Free Solo","documentarios","2018",""],
["Toy Story","desenhos","1995","/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg"],
["Shrek","desenhos","2001",""],
["Demon Slayer","anime","2019","/wrCVHdkBlBWdJUZPmM6ZyX7xPog.jpg"],
["Your Name","anime","2016","/q719jXXEW1PNWu8a6uKUXx3L8y.jpg"],
["Avenida Brasil","novelas","2012",""],
["O Clone","novelas","2001",""],
["Viva: A Vida é uma Festa","familia","2017","/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg"],
["Paddington 2","familia","2017",""],
["Senna","esportes","2010",""],
["Creed: Nascido para Lutar","esportes","2015",""],
["Spotlight: Segredos Revelados","noticias","2015","/ngKxbvsn9Si5TYVJfi1EGag6w.jpg"],
["The Post: A Guerra Secreta","noticias","2017",""],
["Canais de entretenimento","ao-vivo","2024",""],
["Programação ao Vivo","ao-vivo","2024",""],
["Interestelar","ficcao","2014","/gEU2QniE6E77NI6lCU6M24N3Yuo.jpg"],
["Duna","ficcao","2021","/d5NXSklXo0qyIYkgV94XAgMIckC.jpg"],
["Coringa","drama","2019","/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"],
["Oppenheimer","drama","2023","/ptpr0kGAckfQkJeJIt8st5dglvd.jpg"],
["O Poderoso Chefão","crime","1972","/3bhkrj58Vtu7enYsRolD1fZdja1.jpg"],
["Os Infiltrados","crime","2006",""],
["Frozen: Uma Aventura Congelante","infantil","2013","/kgwjIb2JDHRhNk13lmSxiClFjVk.jpg"],
["Procurando Nemo","infantil","2003","/eHuGQ10FUzK1mdOY69wF5pGgEf5.jpg"],
["Chef's Table","reality","2015",""],
["MasterChef","reality","2010",""],
["De Volta para o Futuro","retro","1985",""],
["Matrix","retro","1999",""],
["La La Land: Cantando Estações","romance","2016","/uDO8zWDhfWwoFdKS4fzkUJt0.jpg"],
["Diário de uma Paixão","romance","2004",""],
["O Senhor dos Anéis: A Sociedade do Anel", "filmes", "2001", ""],
["Gladiador", "filmes", "2000", ""],
["Mad Max: Estrada da Fúria", "filmes", "2015", ""],
["The Last of Us", "series", "2023", ""],
["Game of Thrones", "series", "2011", ""],
["The Crown", "series", "2016", ""],
["Missão: Impossível — Efeito Fallout", "acao", "2018", ""],
["Batman: O Cavaleiro das Trevas", "acao", "2008", ""],
["Top Gun: Maverick", "acao", "2022", ""],
["As Branquelas", "comedia", "2004", ""],
["Todo Poderoso", "comedia", "2003", ""],
["Minha Mãe é uma Peça", "comedia", "2013", ""],
["Invocação do Mal", "terror", "2013", ""],
["Hereditário", "terror", "2018", ""],
["It: A Coisa", "terror", "2017", ""],
["13ª Emenda", "documentarios", "2016", ""],
["O Dilema das Redes", "documentarios", "2020", ""],
["Amy", "documentarios", "2015", ""],
["Procurando Dory", "desenhos", "2016", ""],
["Os Incríveis", "desenhos", "2004", ""],
["Kung Fu Panda", "desenhos", "2008", ""],
["Naruto", "anime", "2002", ""],
["Attack on Titan", "anime", "2013", ""],
["One Piece", "anime", "1999", ""],
["Pantanal", "novelas", "2022", ""],
["O Rebu", "novelas", "2014", ""],
["Caminho das Índias", "novelas", "2009", ""],
["Matilda", "familia", "1996", ""],
["Jumanji: Bem-vindo à Selva", "familia", "2017", ""],
["Extraordinário", "familia", "2017", ""],
["Rush: No Limite da Emoção", "esportes", "2013", ""],
["F1: Dirigir para Viver", "esportes", "2019", ""],
["Eu, Tonya", "esportes", "2017", ""],
["Spotlight", "noticias", "2015", ""],
["Todos os Homens do Presidente", "noticias", "1976", ""],
["O Jornal", "noticias", "1994", ""],
["Jornal da Noite", "ao-vivo", "2024", ""],
["Mundo ao Vivo", "ao-vivo", "2024", ""],
["Notícias 24 Horas", "ao-vivo", "2024", ""],
["Blade Runner 2049", "ficcao", "2017", ""],
["Devoradores de Estrelas", "ficcao", "2024", ""],
["Gravidade", "ficcao", "2013", ""],
["Clube da Luta", "drama", "1999", ""],
["À Procura da Felicidade", "drama", "2006", ""],
["O Pianista", "drama", "2002", ""],
["Seven: Os Sete Crimes Capitais", "crime", "1995", ""],
["Sherlock", "crime", "2010", ""],
["Garota Exemplar", "crime", "2014", ""],
["Meu Malvado Favorito", "infantil", "2010", ""],
["Moana: Um Mar de Aventuras", "infantil", "2016", ""],
["O Rei Leão", "infantil", "1994", ""],
["The Great British Bake Off", "reality", "2010", ""],
["Queer Eye", "reality", "2018", ""],
["Largados e Pelados", "reality", "2013", ""],
["E.T. — O Extraterrestre", "retro", "1982", ""],
["Os Caça-Fantasmas", "retro", "1984", ""],
["Jurassic Park", "retro", "1993", ""],
["Questão de Tempo", "romance", "2013", ""],
["Como Eu Era Antes de Você", "romance", "2016", ""],
["Simplesmente Acontece", "romance", "2014", ""]
];

const labels={filmes:"Filmes",series:"Séries",acao:"Ação",comedia:"Comédia",terror:"Terror",documentarios:"Documentários",desenhos:"Desenhos",anime:"Anime",novelas:"Novelas",familia:"Família",esportes:"Esportes",noticias:"Notícias","ao-vivo":"Canais ao vivo",ficcao:"Ficção científica",drama:"Drama",crime:"Crime e investigação",infantil:"Infantil",reality:"Reality shows",retro:"Clássicos",romance:"Romance"};
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function makePoster(title,category){
 // Arte vetorial local: não depende de CDN, CORS ou conexão para aparecer.
 const safe=esc(title),cat=esc(labels[category]||category).toUpperCase();
 let hash=0; for(let i=0;i<title.length;i++) hash=(hash*31+title.charCodeAt(i))>>>0;
 const hue=hash%360, hue2=(hue+48)%360;
 const words=title.split(/\s+/); const lines=[]; let line="";
 for(const word of words){
  const next=line?line+" "+word:word;
  if(next.length>18 && line){lines.push(line);line=word;}else line=next;
 }
 if(line) lines.push(line);
 const shown=lines.slice(0,4).map((v,i)=>`<text x="34" y="570" dy="${i*43}" fill="#ffffff" font-family="Arial,sans-serif" font-size="34" font-weight="700">${esc(v)}</text>`).join("");
 const art=category==="ao-vivo"
  ? `<rect x="95" y="155" width="310" height="205" rx="24" fill="#ffffff" opacity=".10"/><rect x="120" y="180" width="260" height="155" rx="12" fill="#080b16" opacity=".65"/><path d="M210 235l90 0m-45 -45v90" stroke="#ffffff" stroke-width="12" stroke-linecap="round" opacity=".8"/><circle cx="355" cy="205" r="9" fill="#b5ed50"/>`
  : `<circle cx="355" cy="205" r="132" fill="#ffffff" opacity=".09"/><circle cx="355" cy="205" r="92" fill="none" stroke="#ffffff" stroke-width="2" opacity=".22"/><path d="M0 430 Q120 340 235 430 T500 420 V750 H0Z" fill="#050812" opacity=".42"/><path d="M0 500 Q150 405 285 505 T500 485" fill="none" stroke="#ffffff" stroke-width="3" opacity=".16"/>`;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="500" height="750" viewBox="0 0 500 750"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="hsl(${hue},48%,27%)"/><stop offset=".58" stop-color="hsl(${hue2},50%,17%)"/><stop offset="1" stop-color="#080b16"/></linearGradient><linearGradient id="shine" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffffff" stop-opacity=".20"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient></defs><rect width="500" height="750" fill="url(#bg)"/><path d="M0 0H500V750H0Z" fill="url(#shine)"/>${art}<text x="34" y="62" fill="#c8ff72" font-family="Arial,sans-serif" font-size="18" font-weight="700" letter-spacing="3">ZUPI TV</text><text x="34" y="535" fill="#c8ff72" font-family="Arial,sans-serif" font-size="15" font-weight="700" letter-spacing="2">${cat}</text>${shown}<path d="M34 720H466" stroke="#ffffff" stroke-opacity=".3"/><text x="34" y="741" fill="#ffffff" opacity=".72" font-family="Arial,sans-serif" font-size="11" letter-spacing="2">CATÁLOGO DE ENTRETENIMENTO</text></svg>`;
 return "data:image/svg+xml;charset=UTF-8,"+encodeURIComponent(svg);
}
const verifiedPosters={"A Origem": "/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg", "Titanic": "/9xjZS2rlVxm8SFx8es8iQ9k5G1.jpg", "O Poderoso Chefão": "/3bhkrj58Vtu7enYsRolD1fZdja1.jpg", "Batman: O Cavaleiro das Trevas": "/qJ2tW6WMUDux911r6m7haRef0WH.jpg", "Pulp Fiction: Tempo de Violência": "/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg", "Forrest Gump": "/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg", "Matrix": "/gynBNzwyahKtxqIEKKLioNkjKgN.jpg", "Os Infiltrados": "/tGLO9zw5ZtCeyyEWgbYGgsFxC6i.jpg", "O Resgate do Soldado Ryan": "/35CMz4t7PuUiQqt5h4u5nbrXZlF.jpg", "O Silêncio dos Inocentes": "/uS9m8OBk1A8eM9I042bx8XXpqAq.jpg", "Cidade de Deus": "/gCqnQaq8T4CfioP9uETLx9iMJF4.jpg"};
const baseItems=catalog.map(([title,category,year,path])=>{const poster=verifiedPosters[title]||path;return {title,category,year,image:poster?IMG+poster:makePoster(title,category),fallback:makePoster(title,category),needsLookup:!poster};});
const photoCache=new Map();
async function wikipediaPhoto(title){
 if(photoCache.has(title)) return photoCache.get(title);
 const aliases={
  "A Origem":"Inception (2010 film)","Titanic":"Titanic (1997 film)",
  "O Poderoso Chefão":"The Godfather","Batman: O Cavaleiro das Trevas":"The Dark Knight (film)",
  "Pulp Fiction: Tempo de Violência":"Pulp Fiction","Forrest Gump":"Forrest Gump (film)",
  "Matrix":"The Matrix","Os Infiltrados":"The Departed",
  "O Resgate do Soldado Ryan":"Saving Private Ryan",
  "O Silêncio dos Inocentes":"The Silence of the Lambs (film)",
  "Cidade de Deus":"City of God (2002 film)","O Rei Leão":"The Lion King (1994 film)"
 };
 const names=[aliases[title]||title,title].filter((v,i,a)=>v&&a.indexOf(v)===i);
 for(const name of names){
  for(const lang of ["en","pt"]){
   try{
    const api=`https://${lang}.wikipedia.org/w/api.php?action=query&format=json&prop=pageimages&piprop=thumbnail&pithumbsize=600&redirects=1&titles=${encodeURIComponent(name)}&origin=*`;
    const r=await fetch(api,{mode:"cors",cache:"force-cache"});
    if(!r.ok) continue;
    const d=await r.json();
    const page=Object.values(d.query?.pages||{})[0];
    const url=page?.thumbnail?.source;
    if(url && await getImageWithRetry(url,2)){photoCache.set(title,url);return url;}
   }catch(e){}
  }
 }
 // Não usa busca genérica no Commons: ela pode retornar imagens de outra obra com nome parecido.
 photoCache.set(title,null);return null;
}
const emaltaTitles=["A Origem", "Titanic", "O Senhor dos Anéis: A Sociedade do Anel", "Gladiador", "Mad Max: Estrada da Fúria", "Vingadores: Guerra Infinita", "Pantera Negra", "Homem-Aranha: Sem Volta para Casa", "Avatar: O Caminho da Água", "Top Gun: Maverick", "John Wick 4: Baba Yaga", "Missão: Impossível — Efeito Fallout", "007: Sem Tempo para Morrer", "Duna: Parte Dois", "Oppenheimer", "Barbie", "Pobres Criaturas", "Parasita", "Tudo em Todo o Lugar ao Mesmo Tempo", "Entre Facas e Segredos", "Knives Out: Glass Onion", "Um Lugar Silencioso", "Invocação do Mal", "Hereditário", "Corra!", "Nós", "A Chegada", "Interestelar", "Blade Runner 2049", "Gravidade", "O Grande Truque", "Clube da Luta", "À Procura da Felicidade", "O Pianista", "Green Book", "Whiplash", "La La Land", "Questão de Tempo", "Como Eu Era Antes de Você", "Extraordinário", "Viva: A Vida é uma Festa", "Soul", "Divertida Mente 2", "Os Incríveis 2", "Ratatouille", "Kung Fu Panda 4", "Gato de Botas 2", "Minions 2", "Shrek 2", "Como Treinar o Seu Dragão", "O Menino e a Garça", "Your Name", "Suzume", "A Viagem de Chihiro", "Akira", "O Castelo Animado", "Bohemian Rhapsody", "Rocketman", "Ford vs Ferrari", "Gran Turismo"];
const seriesTitles=["Breaking Bad", "Better Call Saul", "Stranger Things", "The Last of Us", "Game of Thrones", "House of the Dragon", "The Crown", "The Mandalorian", "The Boys", "Invincible", "The Office", "Brooklyn Nine-Nine", "Friends", "How I Met Your Mother", "Modern Family", "The Big Bang Theory", "Young Sheldon", "The Bear", "Shogun", "The White Lotus", "Succession", "Euphoria", "The Sopranos", "The Wire", "Peaky Blinders", "Sherlock", "Lupin", "Dark", "Black Mirror", "Mindhunter", "True Detective", "Fargo", "Dexter", "Hannibal", "The Walking Dead", "The Good Doctor", "Grey’s Anatomy", "House", "The Rookie", "9-1-1", "Chicago Fire", "Law & Order: SVU", "NCIS", "CSI: Vegas", "Blue Bloods", "Suits", "The Lincoln Lawyer", "Reacher", "Jack Ryan", "The Night Agent", "Vikings", "The Last Kingdom", "Outlander", "Bridgerton", "Queen’s Gambit", "Wednesday", "Cobra Kai", "One Piece (série)", "Round 6", "Wandinha"];
const channelTitles=["TV Brasil", "TV Cultura", "TV Câmara", "TV Senado", "TV Justiça", "Canal Gov", "Canal Saúde", "TV Escola", "Futura", "Record News", "CNN Brasil", "BandNews TV", "Jovem Pan News", "GloboNews", "BBC News", "France 24", "DW Brasil", "Al Jazeera English", "NHK World", "Bloomberg Television", "NASA TV", "TV Aparecida", "Canção Nova", "Rede Vida", "TV Pai Eterno", "TV Novo Tempo", "SescTV", "Arte1", "Music Box Brazil", "Trace Brazuca", "Multishow", "Bis", "Gloob", "Gloobinho", "ZooMoo Kids", "TV Rá-Tim-Bum", "Cartoon Network", "Discovery Kids", "Nickelodeon", "Pluto TV Cine Sucessos", "Pluto TV Filmes Ação", "Pluto TV Comédia", "Pluto TV Séries", "Pluto TV Anime", "Pluto TV Kids", "Pluto TV Retrô", "Pluto TV Investigação", "Pluto TV Natureza", "Pluto TV Reality", "Pluto TV Música", "Pluto TV Esportes", "Pluto TV Novelas", "Pluto TV Mistérios", "Pluto TV Terror", "Pluto TV Documentários", "Pluto TV MasterChef", "Pluto TV Naruto", "Pluto TV South Park", "Pluto TV CSI", "Pluto TV Todo Mundo Odeia o Chris", "TV Brasil 2", "TV Cultura Digital", "TV Cultura Educação", "TV Escola Internacional", "Canal Rural", "AgroMais", "Terra Viva", "SBT News", "Times Brasil CNBC", "Euronews"];
const top10Titles=["O Poderoso Chefão", "Batman: O Cavaleiro das Trevas", "Pulp Fiction: Tempo de Violência", "Forrest Gump", "Matrix", "Os Infiltrados", "O Resgate do Soldado Ryan", "O Silêncio dos Inocentes", "Cidade de Deus", "O Rei Leão"];
function makeShelf(titles,category,tag){return titles.map((title,i)=>{const existing=baseItems.find(x=>x.title.toLocaleLowerCase("pt-BR")===title.toLocaleLowerCase("pt-BR")&&x.image&&!x.image.startsWith("data:"));const fallback=makePoster(title,category);return {title,category,year:category==="series"?"Série":category==="ao-vivo"?"Canal ao vivo":"Em destaque",image:verifiedPosters[title]?IMG+verifiedPosters[title]:(existing?existing.image:fallback),fallback,sourceLabel:tag,needsLookup:!verifiedPosters[title]&&(!existing||existing.image.startsWith("data:")),rank:i+1};});}
const homeGroups=[
 {title:"EM ALTA",items:makeShelf(emaltaTitles,"filmes","EM ALTA")},
 {title:"SÉRIES",items:makeShelf(seriesTitles,"series","SÉRIES")},
 {title:"CANAIS AO VIVO",items:makeShelf(channelTitles,"ao-vivo","AO VIVO")},
 {title:"TOP 10",items:makeShelf(top10Titles,"filmes","TOP 10")}
];
const homeItems=homeGroups.flatMap(g=>g.items);
const allTitles=homeItems.map(x=>x.title);
if(homeItems.length!==200 || new Set(allTitles.map(x=>x.toLocaleLowerCase("pt-BR"))).size!==200) console.error("Atenção: o catálogo inicial precisa ter 200 títulos únicos.");
const items=[...baseItems,...homeItems];
function cardMarkup(x,eager=false){
 const fallback=x.fallback||makePoster(x.title,x.category);
 return `<article class="content-card"><div class="poster"><img class="poster-photo" data-title="${esc(x.title)}" src="${x.image}" data-fallback="${esc(fallback)}" alt="Capa de ${esc(x.title)}" loading="${eager?"eager":"lazy"}" decoding="async" referrerpolicy="no-referrer" onerror="this.onerror=null;if(this.dataset.fallback){this.src=this.dataset.fallback;}this.classList.add('poster-missing')"><span class="poster-platform">${esc(x.sourceLabel||"ZUPI • CATÁLOGO")}</span><span class="poster-title">${esc(x.title)}</span></div><div class="card-meta"><span>${esc(labels[x.category]||"Entretenimento")} • ${esc(x.year||"")}</span></div></article>`;
}
function renderHomeRows(){
 const host=document.getElementById("homeRows");
 host.innerHTML=homeGroups.map(({title,items:list})=>`<section class="poster-row"><div class="row-heading"><h2>${title}</h2><button type="button" data-row-filter="${title}">Ver todos <span>›</span></button></div><div class="row-track">${list.map(x=>cardMarkup(x,true)).join("")}</div></section>`).join("");
 host.querySelectorAll("[data-row-filter]").forEach(btn=>btn.addEventListener("click",()=>{const cat=btn.dataset.rowFilter==="SÉRIES"?"series":btn.dataset.rowFilter==="CANAIS AO VIVO"?"ao-vivo":"todos";setFilter(cat);document.getElementById("catalogo").scrollIntoView({behavior:"smooth"});}));
}
let activeFilter="todos";
const grid=document.getElementById("contentGrid"),search=document.getElementById("searchInput");
function render(){
 const term=search.value.trim().toLocaleLowerCase("pt-BR");
 const visible=items.filter(x=>(activeFilter==="todos"||x.category===activeFilter)&&(`${x.title} ${labels[x.category]||""} ${x.year}`).toLocaleLowerCase("pt-BR").includes(term));
 grid.innerHTML=visible.map(cardMarkup).join("");document.getElementById("emptyState").hidden=visible.length!==0;
 document.getElementById("catalogTitle").textContent=activeFilter==="todos"?"Explore por categoria":labels[activeFilter];
 document.getElementById("catalogStatus").textContent=`${visible.length} títulos exibidos • 200 conteúdos na página inicial.`;
}
function setFilter(cat){activeFilter=cat;document.querySelectorAll(".chip").forEach(b=>b.classList.toggle("selected",b.dataset.filter===cat));document.querySelectorAll(".nav-link").forEach(a=>a.classList.toggle("active",a.dataset.category===(cat==="todos"?"inicio":cat)));document.getElementById("currentSection").textContent=cat==="todos"?"Início":labels[cat];render();}
document.querySelectorAll(".chip").forEach(b=>b.addEventListener("click",()=>setFilter(b.dataset.filter)));
document.querySelectorAll(".nav-link[data-category]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();setFilter(a.dataset.category==="inicio"?"todos":a.dataset.category);closeMenu();}));
document.querySelectorAll(".platform-nav").forEach(a=>a.addEventListener("click",()=>closeMenu()));
search.addEventListener("input",render);
const sidebar=document.getElementById("sidebar"),scrim=document.getElementById("scrim");
function closeMenu(){sidebar.classList.remove("open");scrim.classList.remove("show");}
document.getElementById("menuToggle").addEventListener("click",()=>{sidebar.classList.toggle("open");scrim.classList.toggle("show");});
scrim.addEventListener("click",closeMenu);document.getElementById("year").textContent=new Date().getFullYear();
render();renderHomeRows();
// Carregamento resiliente: todos os cartões têm uma capa local imediata. Para títulos
// sem pôster cadastrado, tentamos localizar uma imagem pública e substituímos a reserva
// somente depois de confirmar que a imagem carregou corretamente.
function imageLoads(url, timeout=12000){
 return new Promise(resolve=>{
  const im=new Image(); let done=false;
  const finish=ok=>{if(done)return;done=true;clearTimeout(timer);im.onload=im.onerror=null;resolve(ok);};
  const timer=setTimeout(()=>finish(false),timeout);
  im.onload=()=>finish(im.naturalWidth>0 && im.naturalHeight>0);
  im.onerror=()=>finish(false);
  im.referrerPolicy="no-referrer";
  im.src=url;
 });
}
async function getImageWithRetry(url, attempts=2){
 for(let n=0;n<attempts;n++){
  if(await imageLoads(url)) return url;
  await new Promise(r=>setTimeout(r,500*(n+1)));
 }
 return null;
}
async function wikipediaPhoto(title){
 if(photoCache.has(title)) return photoCache.get(title);
 const clean=title.replace(/\s*\([^)]*\)\s*/g," ").trim();
 const variants=[clean,clean.replace(/:.*/,"").trim()].filter(Boolean);
 for(const name of variants){
  for(const lang of ["pt","en"]){
   try{
    const api=`https://${lang}.wikipedia.org/w/api.php?action=query&format=json&prop=pageimages&piprop=thumbnail&pithumbsize=600&redirects=1&titles=${encodeURIComponent(name)}&origin=*`;
    const r=await fetch(api,{mode:"cors",cache:"force-cache"});
    if(!r.ok) continue;
    const d=await r.json();
    const page=Object.values(d.query?.pages||{})[0];
    const url=page?.thumbnail?.source;
    if(url && await getImageWithRetry(url,2)){photoCache.set(title,url);return url;}
   }catch(e){}
  }
 }
 // Busca complementar no Wikimedia Commons, priorizando cartazes, capas e logotipos.
 const searches=[`${clean} film poster`,`${clean} television series poster`,`${clean} logo`];
 for(const q of searches){
  try{
   const api=`https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrsearch=${encodeURIComponent(q)}&gsrnamespace=6&gsrlimit=8&prop=imageinfo&iiprop=url&iiurlwidth=600&origin=*`;
   const r=await fetch(api,{mode:"cors",cache:"force-cache"});
   if(!r.ok) continue;
   const d=await r.json();
   const pages=Object.values(d.query?.pages||{});
   const candidates=pages.map(x=>x.imageinfo?.[0]?.thumburl).filter(Boolean);
   for(const url of candidates){
    if(await getImageWithRetry(url,1)){photoCache.set(title,url);return url;}
   }
  }catch(e){}
 }
 photoCache.set(title,null);return null;
}
async function upgradeImages(){
 let cursor=0;
 const missing=[...new Set([...items,...homeItems].filter(item=>item.needsLookup))];
 async function worker(){
  while(cursor<missing.length){
   const item=missing[cursor++];
   const url=await wikipediaPhoto(item.title);
   if(url){
    item.image=url;item.needsLookup=false;
    document.querySelectorAll(`[data-title="${CSS.escape(item.title)}"]`).forEach(img=>{
     img.dataset.fallback=item.fallback;
     img.onerror=function(){
      this.onerror=null;
      this.src=this.dataset.fallback;
      this.classList.add("poster-missing");
     };
     img.src=url;
    });
   }
  }
 }
 // Quatro tarefas simultâneas evitam sobrecarregar as APIs públicas.
 await Promise.all(Array.from({length:4},worker));
}
// A imagem de reserva é embutida no próprio HTML e não depende de servidor externo.
// Assim, qualquer poster remoto com erro troca imediatamente para arte local.
upgradeImages();
