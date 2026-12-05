import { afterNextRender, DestroyRef, Directive, ElementRef, inject } from '@angular/core';
import { onFirstVisible } from './motion';

/** Fades its host in once visible. Hidden only under html.motion-ok, so SSR / no-JS keeps content visible. */
@Directive({ selector: '[appReveal]' })
export class Reveal {
  constructor() {
    const el = inject(ElementRef<HTMLElement>).nativeElement;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (typeof IntersectionObserver === 'undefined') return el.classList.add('is-visible');
      destroyRef.onDestroy(onFirstVisible(el, () => el.classList.add('is-visible')));
    });
  }
}
