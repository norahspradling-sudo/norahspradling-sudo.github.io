const PARALLAX_PX = 18;

let scrollAttached = false;

function updateParallax() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const wrap = document.querySelector<HTMLElement>('[data-hero-parallax]');
  const img = wrap?.querySelector<HTMLElement>('.hero-parallax-img');
  if (!wrap || !img) return;

  const rect = wrap.getBoundingClientRect();
  const vh = window.innerHeight;
  const center = rect.top + rect.height / 2;
  const viewportCenter = vh / 2;
  const delta = (viewportCenter - center) / vh;
  const y = Math.max(-1, Math.min(1, delta)) * PARALLAX_PX;
  img.style.transform = `translate3d(0, ${y}px, 0)`;
}

function onFrame() {
  updateParallax();
}

function initHeroParallax() {
  if (typeof window === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  if (!scrollAttached) {
    scrollAttached = true;
    window.addEventListener('scroll', onFrame, { passive: true });
    window.addEventListener('resize', onFrame, { passive: true });
  }

  requestAnimationFrame(updateParallax);
}

initHeroParallax();
document.addEventListener('astro:page-load', initHeroParallax);
