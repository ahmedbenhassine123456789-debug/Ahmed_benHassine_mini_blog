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

const THUMB_GRADIENTS = {
  tech: 'linear-gradient(135deg,#7c3aed,#a78bfa)',
  voyage: 'linear-gradient(135deg,#0891b2,#67e8f9)',
  cuisine: 'linear-gradient(135deg,#d97706,#fcd34d)',
  culture: 'linear-gradient(135deg,#059669,#6ee7b7)',
  science: 'linear-gradient(135deg,#db2777,#f9a8d4)',
  sport: 'linear-gradient(135deg,#16a34a,#86efac)',
  art: 'linear-gradient(135deg,#ea580c,#fdba74)',
  autres: 'linear-gradient(135deg,#64748b,#cbd5e1)'
};

let articles = [
  { id:'1', title:'IA et futur du web', category:'tech', author:'Ahmed', emoji:'🤖', date:'2026-04-20', content:'L IA change tout...' },
  { id:'2', title:'Voyage en Tunisie', category:'voyage', author:'Sara', emoji:'🌍', date:'2026-04-18', content:'La Tunisie est magnifique...' },
  { id:'3', title:'Pizza maison', category:'cuisine', author:'Fatma', emoji:'🍕', date:'2026-04-15', content:'Recette simple...' }
];

let currentFilter = 'all';

function init() {
  buildCategories();
  render();
}

function buildCategories() {
  const bar = document.getElementById("catBar");

  bar.innerHTML =
    `<button onclick="setFilter('all')">✨ Tous</button>` +
    CATEGORIES.map(c =>
      `<button onclick="setFilter('${c.id}')">${c.label}</button>`
    ).join('');
}

function setFilter(cat) {
  currentFilter = cat;
  render();
}

function render() {
  const grid = document.getElementById("articlesGrid");
  const search = document.getElementById("searchInput").value.toLowerCase();

  const filtered = articles.filter(a =>
    (currentFilter === 'all' || a.category === currentFilter) &&
    (a.title.toLowerCase().includes(search) || a.content.toLowerCase().includes(search))
  );

  document.getElementById("feedCount").textContent = filtered.length;

  grid.innerHTML = filtered.map(card).join('');
}

function card(a) {
  const cat = CATEGORIES.find(c => c.id === a.category) || CATEGORIES[7];

  return `
  <div onclick="openArticle('${a.id}')">
    <div style="background:${THUMB_GRADIENTS[a.category]}">
      ${a.emoji}
    </div>
    <h3>${a.title}</h3>
    <p>${a.content.slice(0,80)}...</p>
    <small style="color:${cat.color}">
      ${cat.label}
    </small>
  </div>`;
}

function openArticle(id) {
  const a = articles.find(x => x.id === id);

  document.getElementById("detailContent").innerHTML = `
    <h2>${a.title}</h2>
    <p>${a.content}</p>
  `;

  document.getElementById("detailModal").classList.add("active");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("active");
}

document.addEventListener("DOMContentLoaded", init);