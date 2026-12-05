export function motionAllowed(win: Window | null): boolean {
  return typeof win?.matchMedia === 'function' && !win.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Calls `cb` once when `el` first enters the viewport (browser only). */
export function onFirstVisible(el: Element, cb: () => void, threshold = 0.15): () => void {
  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        cb();
      }
    },
    { threshold },
  );
  io.observe(el);
  return () => io.disconnect();
}

// Object so tests can spy on the lazy import. Only the project hover preview uses GSAP.
export const gsapLoader = { load: () => import('gsap').then((m) => m.gsap) };
