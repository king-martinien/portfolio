import { DestroyRef, Directive, DOCUMENT, inject, input } from '@angular/core';
import { gsapLoader, motionAllowed } from '../motion/motion';

/** Desktop-only screenshot that follows the cursor while hovering a project row. */
@Directive({
  selector: '[appHoverPreview]',
  host: { '(mouseenter)': 'show($event)', '(mouseleave)': 'hide()' },
})
export class HoverPreview {
  readonly appHoverPreview = input<string | undefined>();
  private readonly doc = inject(DOCUMENT);
  private img?: HTMLImageElement;
  private move?: (e: MouseEvent) => void;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.hide());
  }

  protected async show(e: MouseEvent): Promise<void> {
    const src = this.appHoverPreview();
    const win = this.doc.defaultView;
    // Decorative and motion-only: skipped on touch screens and under reduced motion.
    if (!src || !win || !motionAllowed(win) || !win.matchMedia('(hover: hover)').matches) return;
    const img = this.doc.createElement('img');
    Object.assign(img, { src, alt: '' });
    img.setAttribute('aria-hidden', 'true');
    img.dataset['preview'] = '';
    img.className = 'pointer-events-none fixed left-0 top-0 z-50 w-60 rounded-lg border border-edge shadow-2xl';
    img.style.transform = `translate(${e.clientX + 24}px, ${e.clientY - 60}px)`; // no corner flash while GSAP loads
    this.doc.body.appendChild(img);
    this.img = img;
    const gsap = await gsapLoader.load().catch(() => undefined); // stale chunk after a deploy: keep the static preview
    if (!gsap || this.img !== img) return;
    const x = gsap.quickTo(img, 'x', { duration: 0.35, ease: 'power3' });
    const y = gsap.quickTo(img, 'y', { duration: 0.35, ease: 'power3' });
    gsap.set(img, { x: e.clientX + 24, y: e.clientY - 60 });
    this.move = (ev) => (x(ev.clientX + 24), y(ev.clientY - 60));
    win.addEventListener('mousemove', this.move, { passive: true });
  }

  protected hide(): void {
    if (this.move) this.doc.defaultView?.removeEventListener('mousemove', this.move);
    this.img?.remove();
    this.img = this.move = undefined;
  }
}
