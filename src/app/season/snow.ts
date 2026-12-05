import { afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, DOCUMENT, ElementRef, inject, signal, viewChild } from '@angular/core';
import { motionAllowed } from '../motion/motion';

export function isSnowSeason(d: Date): boolean {
  return d.getMonth() === 11;
}

interface Flake { x: number; y: number; r: number; vy: number; drift: number; phase: number }

/** December only: a few light flakes on a fixed canvas. Off under reduced motion, paused when the tab is hidden. */
@Component({
  selector: 'app-snow',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (on()) {
      <canvas #canvas aria-hidden="true" class="pointer-events-none fixed inset-0 z-40 h-full w-full"></canvas>
    }
  `,
})
export class Snow {
  protected readonly on = signal(false);
  private readonly canvas = viewChild<ElementRef<HTMLCanvasElement>>('canvas');

  constructor() {
    const doc = inject(DOCUMENT);
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const win = doc.defaultView;
      if (!win || !isSnowSeason(new Date()) || !motionAllowed(win)) return;
      this.on.set(true);
      // Start after the page is idle so the snow never competes with the first paint.
      const idle = win.requestIdleCallback ?? ((cb: () => void) => win.setTimeout(cb, 1200));
      const begin = () => idle(() => {
        const el = this.canvas()?.nativeElement;
        if (el) destroyRef.onDestroy(this.run(win, doc, el));
      }, { timeout: 4000 });
      if (doc.readyState === 'complete') win.setTimeout(begin, 1500);
      else win.addEventListener('load', () => win.setTimeout(begin, 1500), { once: true });
    });
  }

  private run(win: Window, doc: Document, canvas: HTMLCanvasElement): () => void {
    const ctx = canvas.getContext('2d');
    if (!ctx) return () => {};
    let w = 0, h = 0, raf = 0, last = 0;
    const flakes: Flake[] = [];
    const resize = () => {
      const dpr = 1; // tiny dots: full resolution buys nothing and costs a full-screen raster per frame
      w = win.innerWidth; h = win.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const count = Math.round(Math.min(40, w / 36));
    for (let i = 0; i < count; i++) {
      flakes.push({ x: Math.random() * w, y: Math.random() * h, r: 0.8 + Math.random() * 1.8, vy: 12 + Math.random() * 28, drift: 6 + Math.random() * 14, phase: Math.random() * 6.28 });
    }
    const frame = (t: number) => {
      raf = win.requestAnimationFrame(frame);
      if (t - last < 33) return; // ~30 fps is plenty for snow and halves the work
      const dt = Math.min((t - last) / 1000, 0.05);
      last = t;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = doc.documentElement.classList.contains('light') ? 'rgba(100,116,139,.45)' : 'rgba(255,255,255,.7)';
      ctx.beginPath();
      for (const f of flakes) {
        f.y += f.vy * dt;
        f.phase += dt;
        const x = f.x + Math.sin(f.phase) * f.drift;
        if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; }
        ctx.moveTo(x + f.r, f.y);
        ctx.arc(x, f.y, f.r, 0, 6.283);
      }
      ctx.fill();
    };
    const start = () => { if (!raf) { last = win.performance.now(); raf = win.requestAnimationFrame(frame); } };
    const stop = () => { win.cancelAnimationFrame(raf); raf = 0; };
    const onVisibility = () => (doc.hidden ? stop() : start());
    win.addEventListener('resize', resize);
    doc.addEventListener('visibilitychange', onVisibility);
    start();
    return () => { stop(); win.removeEventListener('resize', resize); doc.removeEventListener('visibilitychange', onVisibility); };
  }
}
