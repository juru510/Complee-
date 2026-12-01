let currentRenderIndex = 0;

function getRenderItems() {
  const cards = Array.from(document.querySelectorAll('#renderGrid .render-card'));
  return cards.map(card => {
    const img = card.querySelector('img');
    const cap = card.querySelector('.render-caption');
    return {
      src: img && img.style.display !== 'none' ? img.src : '',
      caption: cap ? cap.innerHTML : ''
    };
  });
}

function openLightbox(index) {
  const items = getRenderItems();
  if (!items[index] || !items[index].src) return;
  currentRenderIndex = index;
  document.getElementById('lightboxImg').src = items[index].src;
  document.getElementById('lightboxCaption').innerHTML = items[index].caption;
  document.getElementById('renderLightbox').classList.add('active');
}

function closeLightbox() {
  const lb = document.getElementById('renderLightbox');
  if (lb) lb.classList.remove('active');
}

function stepLightbox(dir) {
  const all = getRenderItems();
  if (!all.some(item => item.src)) return;
  let next = currentRenderIndex;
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