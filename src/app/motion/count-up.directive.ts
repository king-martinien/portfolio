import { afterNextRender, DestroyRef, Directive, ElementRef, inject, input } from '@angular/core';
import { motionAllowed, onFirstVisible } from './motion';

// Object so tests can spy on the lazy import.
export const gsapLoader = { load: () => import('gsap').then((m) => m.gsap) };

/** Shows `value + suffix` (SSR-safe); counts up from 0 once visible when motion is allowed. */
@Directive({ selector: '[appCountUp]', host: { '[textContent]': 'text(appCountUp())' } })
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
      destroyRef.onDestroy(
        onFirstVisible(this.el, async () => {
          const gsap = await gsapLoader.load();
          const counter = { n: 0 };
          gsap.to(counter, {
            n: this.appCountUp(),
            duration: 1.2,
            ease: 'power2.out',
            onUpdate: () => (this.el.textContent = this.text(Math.round(counter.n))),
          });
        }, 0.5),
      );
    });
  }
}
