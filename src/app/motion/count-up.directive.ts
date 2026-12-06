import { afterNextRender, DestroyRef, Directive, ElementRef, inject, input } from '@angular/core';
import { motionAllowed, onFirstVisible } from './motion';

const DURATION_MS = 1200;

/** Shows `value + suffix` (SSR-safe); counts up from 0 when scrolled into view (not when on screen at load) and motion is allowed. */
// Plain rAF instead of GSAP: loading GSAP for this cost ~3 s of blocking time on mobile Lighthouse.
@Directive({ selector: '[appCountUp]', host: {
    '[textContent]': 'text(appCountUp())',
    // Fixed width (tabular digits) so the counting never re-wraps the line: no layout shift.
    class: 'inline-block tabular-nums',
    '[style.min-width.ch]': 'text(appCountUp()).length',
  } })
export class CountUp {
  readonly appCountUp = input.required<number>();
  readonly appCountUpSuffix = input('');

  private readonly el = inject(ElementRef<HTMLElement>).nativeElement;

  protected text(n: number): string {
    return `${n}${this.appCountUpSuffix()}`;
  }

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (!motionAllowed(window) || typeof IntersectionObserver === 'undefined') return;
      // Already on screen at load: keep the final value, so the first view never changes (Speed Index).
      if (this.el.getBoundingClientRect().top < window.innerHeight) return;
      destroyRef.onDestroy(onFirstVisible(this.el, () => this.run(), 0.5));
    });
  }

  private run(): void {
    const target = this.appCountUp();
    let start: number | undefined;
    const frame = (t: number) => {
      start ??= t;
      const p = Math.min(1, (t - start) / DURATION_MS);
      this.el.textContent = this.text(Math.round(target * (1 - (1 - p) ** 3)));
      if (p < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }
}
