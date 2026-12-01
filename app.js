/* ==========================================================================
   INTERACTIVE HARDWARE FEATURE EXPLORER (INDEX.HTML)
   ========================================================================== */
const hardwareSpecs = [
  {
    img: 'assets/render2.png',
    spec: 'Dual-End Magnetic / Sliding Trays • One-Motion Scrap Sweep & Trash Dump'
  },
  {
    img: 'assets/render3.png',
    spec: '3 Modular Prep Containers • Fridge, Microwave & Oven-Safe Food-Grade Polymer'
  },
  {
    img: 'assets/proto_cad_base.png',
    spec: 'Detachable Prep Deck • Lifts Off Birch Base for Standard Apartment Sink Washing'
  },
  {
    img: 'assets/render4.png',
    spec: 'Integrated Blade Slot • Keeps Chef Knives Secure & Countertops Clutter-Free'
  }
];

function selectFeature(index, btnEl) {
  const imgEl = document.getElementById('explorerImg');
  const specEl = document.getElementById('explorerSpec');
  if (!imgEl || !hardwareSpecs[index]) return;

  document.querySelectorAll('.feature-tab').forEach(tab => tab.classList.remove('active'));
  btnEl.classList.add('active');

  imgEl.src = hardwareSpecs[index].img;
  specEl.textContent = hardwareSpecs[index].spec;
}

/* ==========================================================================
   FULLSCREEN LIGHTBOX GALLERY (PROTOTYPING.HTML)
   ========================================================================== */
let currentGalleryIndex = 0;

function getGalleryItems() {
  const cards = Array.from(document.querySelectorAll('#renderGrid .gallery-item'));
  return cards.map(card => {
    const img = card.querySelector('img');
    const cap = card.querySelector('.gallery-caption');
    return {
      src: img && img.style.display !== 'none' ? img.src : '',
      caption: cap ? cap.innerHTML : ''
    };
  });
}

function openLightbox(index) {
  const items = getGalleryItems();
  if (!items[index] || !items[index].src) return;
  currentGalleryIndex = index;
  document.getElementById('lightboxImg').src = items[index].src;
  document.getElementById('lightboxCaption').innerHTML = items[index].caption;
  document.getElementById('renderLightbox').classList.add('active');
}

function closeLightbox() {
  const lb = document.getElementById('renderLightbox');
  if (lb) lb.classList.remove('active');
}

function stepLightbox(dir) {
  const all = getGalleryItems();
  if (!all.some(item => item.src)) return;
  let next = currentGalleryIndex;
  for (let i = 0; i < all.length; i++) {
    next = (next + dir + all.length) % all.length;
    if (all[next].src) {
      openLightbox(next);
      break;
    }
  }
}

document.addEventListener('keydown', (e) => {
  const lb = document.getElementById('renderLightbox');
  if (!lb || !lb.classList.contains('active')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') stepLightbox(1);
  if (e.key === 'ArrowLeft') stepLightbox(-1);
});