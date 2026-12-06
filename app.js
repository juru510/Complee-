/* ==========================================================================
   INTERACTIVE HARDWARE FEATURE EXPLORER (INDEX.HTML)
   ========================================================================== */
const hardwareSpecs = [
  {
    img: 'assets/CR6.jpg',
    spec: 'Bilateral & Rear Slide-Out Trays • One-Motion Scrap Sweep & Zero-Mess Disposal'
  },
  {
    img: 'assets/CR1.jpg',
    spec: 'Multi-Bay Modular Compartments • Separate Chopped Ingredients & Scrap Zones'
  },
  {
    img: 'assets/CR8.jpg',
    spec: '3-Tier Exploded Architecture • Lift-Off Cutting Deck Fits Standard Apartment Sinks'
  },
  {
    img: 'assets/CR5.jpg',
    spec: 'Integrated Side Blade Slot • Docks Chef’s Knives Flush & Keeps Counters Clear'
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