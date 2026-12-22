import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { Search, Home, Clapperboard, Tv, Film, Baby, Trophy, Globe2, Heart, Menu, Play, ChevronRight, Sparkles, MonitorPlay, X } from "lucide-react";
import "./styles.css";

// Opcional: adicione sua chave de API do TMDB para carregar capas e títulos reais.
const TMDB_API_KEY = "";
const IMG = "https://image.tmdb.org/t/p/w500";

const demo = [
  {id:1,title:"Aventura nas Estrelas",type:"Filme",genre:"Ficção científica",year:2025,poster:"linear-gradient(145deg,#162c58,#8a4a9d 55%,#f1a45b)",tag:"DESTAQUE"},
  {id:2,title:"O Último Mistério",type:"Série",genre:"Suspense",year:2024,poster:"linear-gradient(145deg,#0e182a,#255b65 55%,#d2a66c)"},
  {id:3,title:"Mundo Animal",type:"Documentário",genre:"Natureza",year:2025,poster:"linear-gradient(145deg,#174d3a,#8bb65d 58%,#e9c778)"},
  {id:4,title:"Pequenos Heróis",type:"Desenho",genre:"Infantil",year:2023,poster:"linear-gradient(145deg,#f18b4d,#e7cf68 55%,#4f9fba)"},
  {id:5,title:"Cidade de Neon",type:"Filme",genre:"Ação",year:2025,poster:"linear-gradient(145deg,#11182f,#b53c63 55%,#f2a64c)"},
  {id:6,title:"Entre Dois Mundos",type:"Série",genre:"Drama",year:2024,poster:"linear-gradient(145deg,#283b65,#b28a9a 58%,#e9c9a0)"},
  {id:7,title:"Oceano Profundo",type:"Documentário",genre:"Natureza",year:2022,poster:"linear-gradient(145deg,#062b4b,#1689a0 55%,#b6d9ce)"},
  {id:8,title:"A Vila Mágica",type:"Desenho",genre:"Animação",year:2024,poster:"linear-gradient(145deg,#6949a5,#f08b8a 55%,#f4d06b)"},
  {id:9,title:"Código Vermelho",type:"Filme",genre:"Crime",year:2025,poster:"linear-gradient(145deg,#151515,#8d222e 60%,#d9a25d)"},
  {id:10,title:"Corações em Seul",type:"Série",genre:"Dorama",year:2023,poster:"linear-gradient(145deg,#293b69,#d28eaa 55%,#f5d7bb)"},
  {id:11,title:"Planeta Selvagem",type:"Documentário",genre:"Ciência",year:2024,poster:"linear-gradient(145deg,#244d45,#a6a64e 55%,#e4c98a)"},
  {id:12,title:"Corrida Maluca",type:"Desenho",genre:"Comédia",year:2022,poster:"linear-gradient(145deg,#ed6d4d,#f3c75f 55%,#4a9caa)"}
];
const shelves = [
  {name:"Em alta no ZUPI",kind:"all",icon:Sparkles},
  {name:"Filmes",kind:"movie",icon:Film},
  {name:"Séries",kind:"tv",icon:MonitorPlay},
  {name:"Desenhos e animações",kind:"animation",icon:Baby},
  {name:"Documentários",kind:"documentary",icon:Globe2},
  {name:"Netflix",kind:"netflix",icon:Play},
  {name:"Prime Video",kind:"prime",icon:Play},
  {name:"HBO Max",kind:"hbo",icon:Play},
  {name:"Disney+",kind:"disney",icon:Sparkles},
  {name:"Novelas e doramas",kind:"drama",icon:Heart},
  {name:"Esportes",kind:"sports",icon:Trophy}
];
const providerIds = {netflix:8,prime:119,hbo:1899,disney:337};
const providerNames = {netflix:"Netflix",prime:"Prime Video",hbo:"HBO Max",disney:"Disney+"};

function App(){
 const [active,setActive]=useState("Início");
 const [query,setQuery]=useState("");
 const [menu,setMenu]=useState(false);
 const [items,setItems]=useState(demo);
 const [tmdbReady,setTmdbReady]=useState(false);
 const [selected,setSelected]=useState(null);
 const [providerData,setProviderData]=useState({});
 useEffect(()=>{
   if(!TMDB_API_KEY) return;
   const load=async()=>{
    try{
     const paths=["trending/all/week","movie/popular","tv/popular","discover/movie?with_genres=16","discover/movie?with_genres=99"];
     const results=await Promise.all(paths.map(p=>fetch(`https://api.themoviedb.org/3/${p}?api_key=${TMDB_API_KEY}&language=pt-BR`).then(r=>r.json())));
     const merged=results.flatMap((r,i)=>(r.results||[]).slice(0,12).map(x=>({...x,type:i===2?"Série":i===3?"Desenho":i===4?"Documentário":"Filme"})));
     setItems(merged); setTmdbReady(true);
     const pd={};
     for(const [k,id] of Object.entries(providerIds)){
       const d=await fetch(`https://api.themoviedb.org/3/discover/movie?api_key=${TMDB_API_KEY}&language=pt-BR&with_watch_providers=${id}&watch_region=BR&sort_by=popularity.desc`).then(r=>r.json());
       pd[k]=(d.results||[]).slice(0,12);
     }
     setProviderData(pd);
    }catch(e){console.warn("Não foi possível carregar TMDB; mantendo demonstração.",e)}
   }; load();
 },[]);
 const filtered=items.filter(x=>(x.title||x.name||"").toLowerCase().includes(query.toLowerCase()));
 const titleOf=x=>x.title||x.name||"Título";
 const posterOf=x=>x.poster_path?IMG+x.poster_path:null;
 const renderCard=(x,i)=> <button className="poster-card" key={x.id??i} onClick={()=>setSelected(x)}>
   <div className="poster" style={posterOf(x)?{backgroundImage:`url(${posterOf(x)})`}:{background:x.poster}}>
    {x.tag&&<span className="tag">{x.tag}</span>}<span className="poster-play"><Play size={18} fill="currentColor"/></span>
   </div><b>{titleOf(x)}</b><small>{x.type||x.media_type==="tv"?"Série":"Filme"} · {x.year||x.release_date?.slice(0,4)||x.first_air_date?.slice(0,4)||"Catálogo"}</small>
  </button>;
 const sectionItems=(kind)=>{
  if(kind==="netflix"||kind==="prime"||kind==="hbo"||kind==="disney") return providerData[kind]?.length?providerData[kind]:items;
  if(kind==="movie") return filtered.filter(x=>x.type==="Filme"||x.media_type==="movie");
  if(kind==="tv"||kind==="drama") return filtered.filter(x=>x.type==="Série"||x.media_type==="tv");
  if(kind==="animation") return filtered.filter(x=>x.type==="Desenho");
  if(kind==="documentary") return filtered.filter(x=>x.type==="Documentário");
  if(kind==="sports") return filtered;
  return filtered;
 };
 const visibleShelves=query?[{name:"Resultados da busca",kind:"all"}]:shelves;
 return <div className="app">
  <header className="topbar">
   <button className="mobile-menu" onClick={()=>setMenu(!menu)}><Menu/></button>
   <div className="brand"><span className="brand-mark">Z</span><span>ZUPI<span className="brand-light">TV</span></span></div>
   <nav className={menu?"nav open":"nav"}>
    {["Início","Filmes","Séries","Categorias"].map(n=><button className={active===n?"active":""} onClick={()=>{setActive(n);setMenu(false)}} key={n}>{n}</button>)}
   </nav>
   <div className="search"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar filmes, séries..."/></div>
   <div className="profile">Z</div>
  </header>
  <main>
   {!query&&<section className="hero">
    <div className="hero-copy"><span className="eyebrow"><Sparkles size={14}/> SEU UNIVERSO DE ENTRETENIMENTO</span>
     <h1>Tem sempre<br/><em>algo incrível</em><br/>para assistir.</h1>
     <p>Explore filmes, séries, animações, documentários e muito mais em um só lugar.</p>
     <button className="primary" onClick={()=>document.getElementById("catalogo")?.scrollIntoView({behavior:"smooth"})}><Play size={16} fill="currentColor"/> Explorar catálogo</button>
    </div>
    <div className="hero-art"><div className="hero-orb"></div><div className="hero-poster p1">ZUPI<br/>ORIGINAL</div><div className="hero-poster p2">NOVA<br/>TEMPORADA</div><div className="hero-poster p3">GRANDES<br/>HISTÓRIAS</div></div>
    <div className="hero-fade"></div>
   </section>}
   <section className="category-strip">
    {shelves.map(s=><button key={s.kind} onClick={()=>{setActive(s.name);setQuery("")}}><s.icon size={17}/><span>{s.name}</span></button>)}
   </section>
   <section id="catalogo" className="catalog">
    <div className="section-heading"><div><span className="eyebrow">DESCUBRA SEU PRÓXIMO FAVORITO</span><h2>{query?"Resultados da busca":"Explore o catálogo"}</h2></div><span className="status">{tmdbReady?"CATÁLOGO ATUALIZADO":"MODO DEMONSTRAÇÃO"}</span></div>
    {visibleShelves.map((s,idx)=>{
      const data=sectionItems(s.kind);
      const list=data.length?data:(s.kind==="all"?demo:demo.filter((_,i)=>i%2===0));
      return <div className="shelf" key={s.kind}>
       <div className="shelf-title"><h3>{s.name}</h3><button onClick={()=>setActive(s.name)}>Ver todos <ChevronRight size={16}/></button></div>
       <div className="poster-row">{list.slice(0,12).map(renderCard)}</div>
      </div>
    })}
   </section>
  </main>
  <footer><div className="brand"><span className="brand-mark">Z</span><span>ZUPI<span className="brand-light">TV</span></span></div><p>Seu entretenimento, organizado em um só lugar.</p><small>Catálogo demonstrativo. Marcas citadas pertencem aos seus respectivos titulares.</small></footer>
  {selected&&<div className="modal-backdrop" onClick={()=>setSelected(null)}><div className="modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setSelected(null)}><X/></button><div className="modal-poster" style={posterOf(selected)?{backgroundImage:`url(${posterOf(selected)})`}:{background:selected.poster}}/><div><span className="eyebrow">DETALHES DO CATÁLOGO</span><h2>{titleOf(selected)}</h2><p>{selected.overview||"Conheça este título no catálogo do ZUPI TV. A reprodução deve ser conectada a uma fonte autorizada."}</p><small>{selected.type||"Conteúdo"} · {selected.year||selected.release_date?.slice(0,4)||"ZUPI TV"}</small></div></div></div>}
 </div>
}
createRoot(document.getElementById("root")).render(<App/>);
