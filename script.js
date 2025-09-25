const SAMPLE_VIDEOS = [
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  "https://media.w3.org/2010/05/sintel/trailer.mp4"
];

const VIDEOS = [
  { id: 'v1', title: "Cinematic Short", category: "urban vlog", src: SAMPLE_VIDEOS[0], duration: "0:30", desc: "30s cinematic short-form edit." },
  { id: 'v2', title: "Long-Form Documentary", category: "documentary", src: SAMPLE_VIDEOS[1], duration: "1:45", desc: "Documentary teaser." },
  { id: 'v3', title: "Gaming Montage", category: "gaming", src: SAMPLE_VIDEOS[0], duration: "0:55", desc: "Gaming montage." },
  { id: 'v4', title: "Football Highlights", category: "sports", src: SAMPLE_VIDEOS[1], duration: "1:10", desc: "Football edit." },
  { id: 'v5', title: "eCommerce Ad", category: "ads", src: SAMPLE_VIDEOS[0], duration: "0:35", desc: "Product ad." },
  { id: 'v6', title: "Street Documentary", category: "documentary", src: SAMPLE_VIDEOS[1], duration: "2:05", desc: "Street documentary." },
  { id: 'v7', title: "Color Grading", category: "color grading", src: SAMPLE_VIDEOS[0], duration: "0:50", desc: "Color grading reel." },
  { id: 'v8', title: "Anime Short Edit", category: "anime", src: SAMPLE_VIDEOS[1], duration: "0:40", desc: "Anime-inspired edit." },
  { id: 'v9', title: "Brand Campaign", category: "ads", src: SAMPLE_VIDEOS[0], duration: "0:25", desc: "Social ad." }
];

const categories = ["all", ...new Set(VIDEOS.map(v => v.category))];
const filtersEl = document.getElementById('filters');
const gridEl = document.getElementById('grid');
const searchInput = document.getElementById('search');
const shownCountEl = document.getElementById('shownCount');
const totalCountEl = document.getElementById('totalCount');
const sortSelect = document.getElementById('sortSelect');
const lightbox = document.getElementById('lightbox');
const lbVideo = document.getElementById('lbVideo');
const lbTitle = document.getElementById('lbTitle');
const lbTags = document.getElementById('lbTags');
const lbDesc = document.getElementById('lbDesc');
const lbClose = document.getElementById('lbClose');
const lbBackdrop = document.getElementById('lbBackdrop');

let activeCategory = 'all';
let shownItems = 9;

function renderFilters(){
  filtersEl.innerHTML = '';
  categories.forEach(cat => {
    const btn = document.createElement('button');
    btn.textContent = (cat === 'all') ? 'All' : prettify(cat);
    btn.dataset.cat = cat;
    btn.setAttribute('aria-pressed', cat === activeCategory ? 'true' : 'false');
    btn.addEventListener('click', () => { activeCategory = cat; updateFiltersUI(); renderGrid(); });
    filtersEl.appendChild(btn);
  });
}

function updateFiltersUI(){
  [...filtersEl.children].forEach(btn => btn.setAttribute('aria-pressed', btn.dataset.cat === activeCategory ? 'true' : 'false'));
}

function renderGrid(){
  const q = searchInput.value.trim().toLowerCase();
  let list = VIDEOS.filter(v => {
    if(activeCategory !== 'all' && v.category !== activeCategory) return false;
    if(!q) return true;
    return v.title.toLowerCase().includes(q) || v.category.toLowerCase().includes(q) || v.desc.toLowerCase().includes(q);
  });

  if(sortSelect.value === 'title') list.sort((a,b)=>a.title.localeCompare(b.title));
  else if(sortSelect.value === 'newest') list = list.slice().reverse();

  totalCountEl.textContent = list.length;
  shownCountEl.textContent = Math.min(list.length, shownItems);

  gridEl.innerHTML = '';
  list.slice(0, shownItems).forEach((video, index) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.style.background = getBoxColor(index);

    card.innerHTML = `
      <div class="card-title">${video.title} — ${prettify(video.category)}</div>
      <div class="card-duration">${video.duration}</div>
    `;
    card.addEventListener('click', () => openLightbox(video));
    gridEl.appendChild(card);
  });
}

function getBoxColor(index){
  const colors = [
    "#99ffff", "#ff99cc", "#ff99cc", "#ffcc99", "#cc99ff",
    "#99ffff", "#ff99cc", "#ff99cc", "#ffcc99",
  ];
  return colors[index % colors.length];
}

function openLightbox(video){
  lbVideo.src = video.src;
  lbTitle.textContent = video.title;
  lbDesc.textContent = video.desc;
  lbTags.innerHTML = `<span class="tag">${prettify(video.category)}</span> <span class="tag">${video.duration}</span>`;
  lightbox.setAttribute('aria-hidden', 'false');
  lightbox.style.display = 'flex';
  lbVideo.play();
}

function closeLightbox(){
  lbVideo.pause(); lbVideo.src = '';
  lightbox.setAttribute('aria-hidden', 'true');
  lightbox.style.display = 'none';
}

function prettify(tag){
  return tag.split(/[-_ ]/).map(s => s[0].toUpperCase()+s.slice(1)).join(' ');
}

document.addEventListener('DOMContentLoaded', ()=>{
  renderFilters(); renderGrid();
  document.getElementById('year').textContent = new Date().getFullYear();
  lbClose.addEventListener('click', closeLightbox);
  lbBackdrop.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeLightbox(); });
});






