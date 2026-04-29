const CATEGORIES = [
  { id: 'tech', label: '💻 Tech', color: '#7c3aed', bg: '#ede9fe' },
  { id: 'voyage', label: '✈️ Voyage', color: '#0891b2', bg: '#e0f2fe' },
  { id: 'cuisine', label: '🍕 Cuisine', color: '#d97706', bg: '#fef3c7' },
  { id: 'culture', label: '🎭 Culture', color: '#059669', bg: '#d1fae5' },
  { id: 'science', label: '🔬 Science', color: '#db2777', bg: '#fce7f3' },
  { id: 'sport', label: '⚽ Sport', color: '#16a34a', bg: '#dcfce7' },
  { id: 'art', label: '🎨 Art', color: '#ea580c', bg: '#ffedd5' },
  { id: 'autres', label: '📌 Autres', color: '#64748b', bg: '#f1f5f9' }
];
// BACKGROUND GRADIENTS (thumbnails des articles)
const THUMB = {
  tech:'linear-gradient(135deg,#7c3aed,#a78bfa)',
  voyage:'linear-gradient(135deg,#0891b2,#67e8f9)',
  cuisine:'linear-gradient(135deg,#d97706,#fcd34d)',
  culture:'linear-gradient(135deg,#059669,#6ee7b7)',
  science:'linear-gradient(135deg,#db2777,#f9a8d4)',
  sport:'linear-gradient(135deg,#16a34a,#86efac)',
  art:'linear-gradient(135deg,#ea580c,#fdba74)',
  autres:'linear-gradient(135deg,#64748b,#cbd5e1)'
};
// DATA PRINCIPAL (ARTICLES)
let articles = [
  {id:'1',title:'IA révolution',category:'tech',author:'Ahmed',emoji:'🤖',date:'2026-04-20',content:'IA change le monde web...'},
  {id:'2',title:'Voyage Tokyo',category:'voyage',author:'Sara',emoji:'🗼',date:'2026-04-18',content:'Tokyo est incroyable...'},
  {id:'3',title:'Pizza maison',category:'cuisine',author:'Fatma',emoji:'🍕',date:'2026-04-15',content:'Recette facile pizza...'},
  {id:'4',title:'Musique classique',category:'culture',author:'Ali',emoji:'🎻',date:'2026-04-12',content:'Mozart et Beethoven...'},
  {id:'5',title:'Espace et planètes',category:'science',author:'Lina',emoji:'🚀',date:'2026-04-10',content:'Univers infini...'},
  {id:'6',title:'Football analyse',category:'sport',author:'Omar',emoji:'⚽',date:'2026-04-08',content:'Analyse match...'},
  {id:'7',title:'Art moderne',category:'art',author:'Yasmine',emoji:'🎨',date:'2026-04-05',content:'Art contemporain...'}
];
// FILTRE ACTUEL (catégorie sélectionnée)
let currentFilter='all';
// INITIALISATION PAGE
function init(){
  buildCategories(); // créer boutons catégories
  render();          // afficher articles
}
// AFFICHAGE CATEGORIES
function buildCategories(){
  const bar=document.getElementById("catBar");
  // bouton "Tous" + boutons dynamiques
  bar.innerHTML =
    `<button onclick="setFilter('all')">✨ Tous</button>`+
    CATEGORIES.map(c=>
      `<button onclick="setFilter('${c.id}')">${c.label}</button>`
    ).join('');
}
// CHANGER FILTRE CATÉGORIE
function setFilter(c){
  currentFilter=c;
  render(); // re-affichage après filtre
}
// AFFICHER ARTICLES
function render(){
  const grid=document.getElementById("articlesGrid");
  // recherche texte (si input existe)
  const s=(document.getElementById("searchInput")||{value:''}).value.toLowerCase();
  // filtrage par catégorie + recherche
  const f=articles.filter(a=>
    (currentFilter==='all'||a.category===currentFilter)&&
    (a.title.toLowerCase().includes(s)||a.content.toLowerCase().includes(s))
  );
  // compteur d’articles affichés
  document.getElementById("feedCount").textContent=f.length;
  // génération HTML des cards
  grid.innerHTML=f.map(card).join('');
}
// TEMPLATE D'UNE CARTE ARTICLE
function card(a){
  const c=CATEGORIES.find(x=>x.id===a.category)||CATEGORIES[7];
  return `
  <div class="card" onclick="openArticle('${a.id}')">
    <!-- zone emoji + gradient -->
    <div style="background:${THUMB[a.category]};padding:20px;font-size:30px">
      ${a.emoji}
    </div>
    <!-- contenu article -->
    <div style="padding:10px">
      <h3>${a.title}</h3>
      <!-- extrait du contenu -->
      <p>${a.content.slice(0,80)}...</p>
      <!-- catégorie -->
      <small style="color:${c.color}">${c.label}</small>
      <br>
      <!-- supprimer article -->
      <button onclick="deleteArticle('${a.id}')">🗑</button>
    </div>
  </div>`;
}
// AJOUT ARTICLE
function addArticle(){
  const t=document.getElementById("t").value;
  const c=document.getElementById("c").value;
  const cat=document.getElementById("cat").value;

  // validation simple
  if(!t||!c)return alert("Remplir champs");

  // ajout dans tableau
  articles.push({
    id:Date.now().toString(),
    title:t,
    content:c,
    category:cat,
    author:"User",
    emoji:"📝",
    date:new Date().toISOString().slice(0,10)
  });

  render();
}
// SUPPRESSION ARTICLE
function deleteArticle(id){
  articles=articles.filter(a=>a.id!==id);
  render();
}
// OUVRIR ARTICLE
function openArticle(id){
  const a=articles.find(x=>x.id===id);

  // affichage simple (alert)
  alert(a.title+"\n\n"+a.content);
}
// START APP
document.addEventListener("DOMContentLoaded",init);