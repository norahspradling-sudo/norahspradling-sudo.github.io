const STRENGTH = 0.22;
const MAX_DIST = 96;

const inited = new WeakSet<HTMLElement>();

function initMagnetic() {
  if (typeof window === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((btn) => {
    if (inited.has(btn)) return;
    inited.add(btn);

    let raf = 0;

    const reset = () => {
      btn.style.transform = '';
    };

    btn.addEventListener(
      'pointermove',
      (e) => {
        const rect = btn.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.hypot(dx, dy);
        if (dist > MAX_DIST) {
          reset();
          return;
        }
        const falloff = 1 - dist / MAX_DIST;
        const tx = dx * STRENGTH * falloff;
        const ty = dy * STRENGTH * falloff;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          btn.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
        });
      },
      { passive: true }
    );

    btn.addEventListener('pointerleave', reset);
    btn.addEventListener('pointercancel', reset);
  });
}

initMagnetic();
document.addEventListener('astro:page-load', initMagnetic);
