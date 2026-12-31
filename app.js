const titles = [
 {id:1,title:"L'Écho des étoiles",type:"film",year:2025,genre:"Science-fiction",symbol:"✦",c1:"#46206e",c2:"#090b2c",desc:"Une jeune exploratrice découvre un signal mystérieux venu des confins de la galaxie."},
 {id:2,title:"Dernier royaume",type:"series",year:2024,genre:"Fantasy",symbol:"♛",c1:"#5b2c38",c2:"#14091e",desc:"Dans un royaume divisé, une nouvelle génération doit choisir entre héritage et liberté."},
 {id:3,title:"Nébula Zero",type:"anime",year:2025,genre:"Action",symbol:"零",c1:"#142b6b",c2:"#10051f",desc:"Un apprenti découvre une énergie rare qui bouleverse l'équilibre de son monde."},
 {id:4,title:"Les Gardiens d'Aurore",type:"cartoon",year:2023,genre:"Aventure",symbol:"☼",c1:"#db7a32",c2:"#392060",desc:"Une équipe d'amis protège une cité fantastique et ses habitants."},
 {id:5,title:"Minuit à Verreville",type:"film",year:2024,genre:"Mystère",symbol:"◈",c1:"#164b55",c2:"#101026",desc:"Une enquête étrange révèle les secrets d'une petite ville côtière."},
 {id:6,title:"Fréquence 9",type:"series",year:2025,genre:"Thriller",symbol:"〰",c1:"#4b1b65",c2:"#101026",desc:"Les membres d'une radio locale reçoivent des messages qui semblent venir du futur."},
 {id:7,title:"Lame Astrale",type:"anime",year:2024,genre:"Fantasy",symbol:"刀",c1:"#752744",c2:"#17102e",desc:"Une combattante parcourt les territoires célestes à la recherche d'une relique perdue."},
 {id:8,title:"Planète P'tits",type:"cartoon",year:2022,genre:"Famille",symbol:"★",c1:"#286d86",c2:"#39215d",desc:"De petites créatures explorent les planètes et apprennent à travailler ensemble."},
 {id:9,title:"La Cité invisible",type:"film",year:2025,genre:"Aventure",symbol:"⌘",c1:"#25426d",c2:"#160b29",desc:"Un cartographe trouve une ville absente de toutes les cartes connues."},
 {id:10,title:"Après l'orage",type:"series",year:2023,genre:"Drame",symbol:"☾",c1:"#45546e",c2:"#171025",desc:"Une famille tente de reconstruire sa vie après un bouleversement inattendu."},
 {id:11,title:"Le Royaume oublié",type:"film",year:2025,genre:"Fantastique",symbol:"♛",c1:"#55266e",c2:"#10051f",desc:"Un jeune héros découvre un royaume magique oublié."},
{id:12,title:"Mission Zéro",type:"film",year:2025,genre:"Action",symbol:"⚔",c1:"#263e72",c2:"#090b20",desc:"Une équipe doit accomplir une mission impossible."},
{id:13,title:"Au-delà des étoiles",type:"film",year:2024,genre:"Science-fiction",symbol:"✦",c1:"#174b75",c2:"#090b2c",desc:"Un voyage spatial révèle un secret extraordinaire."},
{id:14,title:"La Dernière Nuit",type:"film",year:2025,genre:"Mystère",symbol:"☾",c1:"#45304f",c2:"#080611",desc:"Une nuit mystérieuse bouleverse la vie d'une ville."}
];
const channels=[["P1","PIREX ONE","Divertissement"],["ACT","ACTION+","Cinéma"],["N24","NEWS 24","Actualités"],["SP","SPORT LIVE","Sport"],["MUS","MUSIC BOX","Musique"],["KID","KIDS PLANET","Jeunesse"]];
const translations={
 fr:{home:"Accueil",films:"Films",series:"Séries",anime:"Animes",tv:"TV en direct",myList:"Ma liste",streamingWorld:"TON UNIVERS DE STREAMING",tagline:"Entertainment Without Limits.",heroText:"Films, séries, animes et télévision en direct réunis au même endroit.",explore:"Explorer le catalogue",discover:"Découvrir PIREX",freeAccess:"Accès gratuit",adLabel:"ESPACE PUBLICITAIRE",adDemo:"Votre publicité pourrait apparaître ici",adNote:"Emplacement de démonstration — aucune publicité réelle n'est diffusée.",curated:"SÉLECTION PIREX",trending:"Tendances du moment",seeAll:"Tout explorer ↗",all:"Tout",cartoons:"Dessins animés",nothingFound:"Aucun titre trouvé",tryAnother:"Essaie un autre mot-clé ou une autre catégorie.",liveChannels:"Chaînes en direct",allChannels:"Toutes les chaînes ↗",rightsNote:"Les chaînes affichées sont des exemples de démonstration. La diffusion réelle nécessite l'autorisation des détenteurs de droits.",free:"100 % gratuit",freeSub:"Financé par la publicité",multilingual:"Multilingue",everywhere:"Partout avec vous",favorites:"Vos favoris",favoritesSub:"Retrouvez vos titres",footerLine:"Entertainment Without Limits.",demo:"Prototype de démonstration",playTrailer:"Lire l'aperçu",addList:"Ajouter à ma liste",playerNote:"Aperçu de prototype : aucun film ou épisode sous licence n'est intégré."},
 en:{home:"Home",films:"Movies",series:"Series",anime:"Anime",tv:"Live TV",myList:"My List",streamingWorld:"YOUR STREAMING UNIVERSE",tagline:"Entertainment Without Limits.",heroText:"Movies, series, anime and live television in one place.",explore:"Explore catalogue",discover:"Discover PIREX",freeAccess:"Free access",adLabel:"ADVERTISING SPACE",adDemo:"Your advertisement could appear here",adNote:"Demo placement — no real ads are being served.",curated:"PIREX PICKS",trending:"Trending now",seeAll:"Explore all ↗",all:"All",cartoons:"Cartoons",nothingFound:"No titles found",tryAnother:"Try another keyword or category.",liveChannels:"Live channels",allChannels:"All channels ↗",rightsNote:"Displayed channels are demo examples. Real broadcasting requires permission from rights holders.",free:"100% free",freeSub:"Ad-supported",multilingual:"Multilingual",everywhere:"Watch anywhere",favorites:"Your favourites",favoritesSub:"Keep your titles close",footerLine:"Entertainment Without Limits.",demo:"Demo prototype",playTrailer:"Play preview",addList:"Add to my list",playerNote:"Prototype preview: no licensed movie or episode is included."},
 es:{home:"Inicio",films:"Películas",series:"Series",anime:"Anime",tv:"TV en directo",myList:"Mi lista",streamingWorld:"TU UNIVERSO DE STREAMING",tagline:"Entretenimiento sin límites.",heroText:"Películas, series, anime y televisión en directo en un solo lugar.",explore:"Explorar catálogo",discover:"Descubrir PIREX",freeAccess:"Acceso gratuito",adLabel:"ESPACIO PUBLICITARIO",adDemo:"Tu anuncio podría aparecer aquí",adNote:"Espacio de demostración — no se muestran anuncios reales.",curated:"SELECCIÓN PIREX",trending:"Tendencias",seeAll:"Explorar todo ↗",all:"Todo",cartoons:"Dibujos animados",nothingFound:"No se encontraron títulos",tryAnother:"Prueba otra palabra o categoría.",liveChannels:"Canales en directo",allChannels:"Todos los canales ↗",rightsNote:"Los canales son ejemplos de demostración. La emisión real requiere autorización.",free:"100 % gratis",freeSub:"Financiado por anuncios",multilingual:"Multilingüe",everywhere:"En todos tus dispositivos",favorites:"Favoritos",favoritesSub:"Guarda tus títulos",footerLine:"Entretenimiento sin límites.",demo:"Prototipo de demostración",playTrailer:"Ver adelanto",addList:"Añadir a mi lista",playerNote:"Prototipo: no incluye películas ni episodios con licencia."},
 ht:{home:"Akèy",films:"Fim",series:"Seri",anime:"Anime",tv:"Tele an dirèk",myList:"Lis mwen",streamingWorld:"LINIVÈ DIFIZYON OU",tagline:"Divètisman san limit.",heroText:"Fim, seri, anime ak televizyon an dirèk nan yon sèl kote.",explore:"Eksplore katalòg la",discover:"Dekouvri PIREX",freeAccess:"Aksè gratis",adLabel:"ESPAS PÈBLISITE",adDemo:"Piblisite ou ta ka parèt isit la",adNote:"Egzanp sèlman — pa gen piblisite reyèl.",curated:"SELEKSYON PIREX",trending:"Sa k ap fè pale",seeAll:"Eksplore tout ↗",all:"Tout",cartoons:"Desen anime",nothingFound:"Pa gen rezilta",tryAnother:"Eseye yon lòt mo oswa kategori.",liveChannels:"Chèn an dirèk",allChannels:"Tout chèn yo ↗",rightsNote:"Chèn yo se egzanp. Pou difize yo toutbon, fòk gen otorizasyon.",free:"100 % gratis",freeSub:"Piblisite ap finanse li",multilingual:"Plizyè lang",everywhere:"Sou tout aparèy",favorites:"Sa ou renmen",favoritesSub:"Kenbe tit ou yo",footerLine:"Divètisman san limit.",demo:"Pwototip demonstrasyon",playTrailer:"Gade aperçu",addList:"Mete nan lis mwen",playerNote:"Pwototip sèlman: pa gen fim oswa epizòd ki gen lisans ladan."},
 ja:{home:"ホーム",films:"映画",series:"シリーズ",anime:"アニメ",tv:"ライブTV",myList:"マイリスト",streamingWorld:"あなたのストリーミング空間",tagline:"Entertainment Without Limits.",heroText:"映画、シリーズ、アニメ、ライブテレビをひとつの場所に。",explore:"カタログを見る",discover:"PIREXについて",freeAccess:"無料アクセス",adLabel:"広告スペース",adDemo:"ここに広告が表示されます",adNote:"デモ表示 — 実際の広告はありません。",curated:"PIREXセレクション",trending:"人気の作品",seeAll:"すべて見る ↗",all:"すべて",cartoons:"アニメーション",nothingFound:"作品が見つかりません",tryAnother:"別のキーワードをお試しください。",liveChannels:"ライブチャンネル",allChannels:"すべてのチャンネル ↗",rightsNote:"表示チャンネルはデモです。実際の配信には権利者の許可が必要です。",free:"完全無料",freeSub:"広告による運営",multilingual:"多言語対応",everywhere:"どこでも視聴",favorites:"お気に入り",favoritesSub:"作品を保存",footerLine:"Entertainment Without Limits.",demo:"デモプロトタイプ",playTrailer:"プレビュー",addList:"マイリストに追加",playerNote:"デモ版：ライセンス済み作品は含まれていません。"},
 pt:{home:"Início",films:"Filmes",series:"Séries",anime:"Animes",tv:"TV ao vivo",myList:"Minha lista",streamingWorld:"SEU UNIVERSO DE STREAMING",tagline:"Entretenimento sem limites.",heroText:"Filmes, séries, animes e televisão ao vivo em um só lugar.",explore:"Explorar catálogo",discover:"Conhecer PIREX",freeAccess:"Acesso grátis",adLabel:"ESPAÇO PUBLICITÁRIO",adDemo:"Seu anúncio pode aparecer aqui",adNote:"Espaço de demonstração — nenhum anúncio real é exibido.",curated:"SELEÇÃO PIREX",trending:"Em alta",seeAll:"Explorar tudo ↗",all:"Tudo",cartoons:"Desenhos",nothingFound:"Nenhum título encontrado",tryAnother:"Tente outra palavra ou categoria.",liveChannels:"Canais ao vivo",allChannels:"Todos os canais ↗",rightsNote:"Os canais são exemplos. A transmissão real exige autorização dos titulares.",free:"100% grátis",freeSub:"Financiado por anúncios",multilingual:"Multilíngue",everywhere:"Em todos os dispositivos",favorites:"Favoritos",favoritesSub:"Salve seus títulos",footerLine:"Entretenimento sem limites.",demo:"Protótipo de demonstração",playTrailer:"Ver prévia",addList:"Adicionar à lista",playerNote:"Protótipo: nenhum filme ou episódio licenciado está incluído."}
};
let currentView="home",currentFilter="all",currentTitle=null;
let saved=JSON.parse(localStorage.getItem("pirex-saved")||"[]");
const $=s=>document.querySelector(s);
function t(k){return (translations[$("#languageSelect").value]||translations.fr)[k]||translations.fr[k]||k}
function applyLanguage(){document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(translations[$("#languageSelect").value][key])el.textContent=t(key)});$("#searchInput").placeholder=$("#languageSelect").value==="en"?"Search PIREX...":"Rechercher sur PIREX...";render()}
let tvmazeTitles = [];
function render(){
 let data=[...titles,...tvmazeTitles].filter(x=>(currentView==="saved"?saved.includes(x.id):currentView==="films"?x.type==="film":currentView==="series"?x.type==="series":currentView==="anime"?x.type==="anime":currentView==="tv"?false:true));

 if(currentFilter!=="all"&&currentView==="home")data=data.filter(x=>x.type===currentFilter);

 const q=$("#searchInput").value.trim().toLowerCase();
 if(q)data=data.filter(x=>(x.title+" "+x.genre).toLowerCase().includes(q));

 $("#catalogGrid").innerHTML=data.map(x=>`<article class="poster-card" data-id="${x.id}"><div class="poster" style="--c1:${x.c1};--c2:${x.c2};${x.image?`background-image:url('${x.image}');background-size:cover;background-position:center;`:''}" data-symbol="${x.image?'':x.symbol}"><span class="poster-type">${labelType(x.type)}</span><span class="poster-title">${x.title}</span><button class="save-mini" data-save="${x.id}" aria-label="Favori">${saved.includes(x.id)?"♥":"♡"}</button></div><div class="card-info"><span>${x.year} · ${x.genre}</span><span>HD</span></div></article>`).join("");

 $("#emptyState").hidden=!!data.length;

 $("#sectionTitle").textContent=currentView==="saved"?t("myList"):currentView==="tv"?t("liveChannels"):currentView==="home"?t("trending"):({films:t("films"),series:t("series"),anime:t("anime")}[currentView]||t("trending"));

 $("#tvSection").style.display=currentView==="home"||currentView==="tv"?"block":"none";
 $("#filters").style.display=currentView==="home"?"flex":"none";
}

function labelType(type){return ({film:t("films"),series:t("series"),anime:t("anime"),cartoon:t("cartoons")})[type]}
async function loadTVmaze(){
 try{
  const response=await fetch("https://api.tvmaze.com/shows?page=0");
  if(!response.ok) throw new Error("Erreur API");
  const shows=await response.json();

  tvmazeTitles=shows.slice(0,100).map(show=>({
   id:10000+show.id,
   title:show.name,
   type:"series",
   year:show.premiered?Number(show.premiered.slice(0,4)):0,
   genre:show.genres?.[0]||"Série",
   symbol:"▶",
   async function loadTVmaze(){
 try{
  const response=await fetch("https://api.tvmaze.com/shows?page=0");
  if(!response.ok) throw new Error("Erreur API");

  const shows=await response.json();

  tvmazeTitles=shows.slice(0,100).map(show=>({
   id:10000+show.id,
   title:show.name,
   type:"series",
   year:show.premiered?Number(show.premiered.slice(0,4)):0,
   genre:show.genres?.[0]||"Série",
   symbol:"▶",
   c1:"#46206e",
   c2:"#090b2c",
   desc:(show.summary||"Description indisponible").replace(/<[^>]*>/g,""),
   image:show.image?.medium||null
  }));

  render();

 }catch(error){
  console.error("Erreur TVmaze :",error);
  showToast("Impossible de charger les séries.");
 }
   }
 try{
  const response=await fetch("https://api.tvmaze.com/shows?page=0");
  if(!response.ok) throw new Error("Erreur API");

  const shows= response.json();

  tvmazeTitles=shows.slice(0,100).map(show=>({
   id:10000+show.id,
   title:show.name,
   type:"series",
   year:show.premiered?Number(show.premiered.slice(0,4)):0,
   genre:show.genres?.[0]||"Série",
   symbol:"▶",
   c1:"#46206e",
   c2:"#090b2c",
   desc:(show.summary||"Description indisponible").replace(/<[^>]*>/g,""),
   image:show.image?.medium||null
  }));

  render();

 }catch(error){
  console.error("Erreur TVmaze :",error);
  showToast("Impossible de charger les séries.");
 }
   }
   image:show.image?.medium||null
  }));

  render();
 }catch(error){
  showToast("Impossible de charger les séries.");
 }
}
function renderChannels(){$("#channelGrid").innerHTML=channels.map(c=>`<button class="channel" data-channel="${c[1]}"><span class="channel-logo">${c[0]}</span><strong>${c[1]}</strong><small>${c[2]}</small></button>`).join("")}
function setView(view){currentView=view;currentFilter="all";document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.view===view));document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.filter==="all"));render();$("#catalogue").scrollIntoView({behavior:"smooth",block:"start"})}
function showToast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2200)}
function openDetail(id){currentTitle=titles.find(x=>x.id===id);if(!currentTitle)return;$("#detailLink").href="details.html?id="+id;$("#modalTitle").textContent=currentTitle.title;$("#modalType").textContent=labelType(currentTitle.type)+" · "+currentTitle.year+" · "+currentTitle.genre;$("#modalDescription").textContent=currentTitle.desc;$("#modalArt").textContent=currentTitle.symbol;$("#modalArt").style.background=`radial-gradient(circle at 70% 30%,${currentTitle.c1},${currentTitle.c2} 70%)`;$("#saveButton").innerHTML=(saved.includes(id)?"♥ ":"♡ ")+`<span>${t("addList")}</span>`;$("#modalBackdrop").hidden=false}
function toggleSave(id){saved=saved.includes(id)?saved.filter(x=>x!==id):[...saved,id];localStorage.setItem("pirex-saved",JSON.stringify(saved));render();if(currentTitle&&currentTitle.id===id)$("#saveButton").innerHTML=(saved.includes(id)?"♥ ":"♡ ")+`<span>${t("addList")}</span>`;showToast(saved.includes(id)?"Ajouté à votre liste":"Retiré de votre liste")}
document.querySelectorAll(".nav-link").forEach(b=>b.addEventListener("click",()=>setView(b.dataset.view)));
$("#filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;currentFilter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));render()});
$("#catalogGrid").addEventListener("click",e=>{const save=e.target.closest("[data-save]");if(save){e.stopPropagation();toggleSave(Number(save.dataset.save));return}const card=e.target.closest("[data-id]");if(card)openDetail(Number(card.dataset.id))});
$("#channelGrid").addEventListener("click",e=>{const c=e.target.closest("[data-channel]");if(c)showToast("Chaîne de démonstration : "+c.dataset.channel)});
$("#searchInput").addEventListener("input",render);
$("#languageSelect").addEventListener("change",applyLanguage);
$("#closeModal").addEventListener("click",()=>$("#modalBackdrop").hidden=true);
$("#modalBackdrop").addEventListener("click",e=>{if(e.target.id==="modalBackdrop")e.currentTarget.hidden=true});
$("#saveButton").addEventListener("click",()=>currentTitle&&toggleSave(currentTitle.id));
$("#playButton").addEventListener("click",()=>{if(currentTitle){let history=JSON.parse(localStorage.getItem("pirex-history")||"[]");history=history.filter(x=>x.id!==currentTitle.id);history.unshift({id:currentTitle.id,title:currentTitle.title,at:new Date().toISOString()});localStorage.setItem("pirex-history",JSON.stringify(history.slice(0,30)));}showToast("Aperçu de démonstration — aucun flux vidéo connecté.");});
$("#exploreBtn").addEventListener("click",()=>$("#catalogue").scrollIntoView({behavior:"smooth"}));
$("#aboutBtn").addEventListener("click",()=>showToast("PIREX : films, séries, animes et TV au même endroit."));
$("#seeAll").addEventListener("click",()=>{currentFilter="all";setView("home")});
document.querySelectorAll("[data-view-link]").forEach(b=>b.addEventListener("click",()=>setView(b.dataset.viewLink)));
$("#mobileMenu").addEventListener("click",()=>{const nav=$(".main-nav");const open=nav.classList.toggle("open");$("#mobileMenu").setAttribute("aria-expanded",String(open));$("#mobileMenu").setAttribute("aria-label",open?"Fermer le menu":"Ouvrir le menu")});
document.querySelectorAll(".nav-link").forEach(b=>b.addEventListener("click",()=>{if(window.matchMedia("(max-width:760px)").matches){$(".main-nav").classList.remove("open");$("#mobileMenu").setAttribute("aria-expanded","false");$("#mobileMenu").setAttribute("aria-label","Ouvrir le menu")}}));
if("serviceWorker" in navigator && location.protocol.startsWith("http")){window.addEventListener("load",()=>navigator.serviceWorker.register("/sw.js").catch(()=>{}));}
renderChannels();render();loadTVmaze();

// V12: afficher une annonce active gérée depuis PIREX Studio.
(async()=>{const slot=document.querySelector('.ad-slot');if(!slot)return;try{const r=await fetch('/api/ads?placement=home');if(!r.ok)return;const {ads=[]}=await r.json();const ad=ads[0];if(!ad)return;slot.innerHTML=`<span class="ad-label">PUBLICITÉ</span><strong></strong><small></small>`;slot.querySelector('strong').textContent=ad.title;slot.querySelector('small').textContent=ad.body;fetch(`/api/ads/${encodeURIComponent(ad.id)}/impression`,{method:'POST'}).catch(()=>{});if(ad.imageUrl){const img=document.createElement('img');img.src=ad.imageUrl;img.alt='';img.loading='lazy';img.style.cssText='max-height:70px;max-width:100%;object-fit:contain;margin:8px auto;display:block';slot.append(img);}if(ad.targetUrl){slot.style.cursor='pointer';slot.setAttribute('role','link');slot.tabIndex=0;const go=()=>{fetch(`/api/ads/${encodeURIComponent(ad.id)}/click`,{method:'POST'}).catch(()=>{});window.open(ad.targetUrl,'_blank','noopener,noreferrer');};slot.addEventListener('click',go);slot.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go();}});}}catch{}})();
