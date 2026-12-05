import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { CountUp, gsapLoader } from './count-up.directive';

@Component({
  imports: [CountUp],
  template: `<span [appCountUp]="40" appCountUpSuffix="+"></span>`,
})
class Host {}

let observed: ((entries: { isIntersecting: boolean }[]) => void) | undefined;

class StubObserver {
  constructor(cb: (entries: { isIntersecting: boolean }[]) => void) {
    observed = cb;
  }
  observe() {}
  unobserve() {}
  disconnect() {}
}

describe('CountUp', () => {
  beforeEach(() => {
    observed = undefined;
    vi.stubGlobal('IntersectionObserver', StubObserver);
  });
  afterEach(() => vi.unstubAllGlobals());

  it('renders the final value before anything is visible', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent!.trim()).toBe('40+');
  });

  it('never loads gsap and keeps the final value under reduced motion', async () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    const load = vi.spyOn(gsapLoader, 'load');
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    observed?.([{ isIntersecting: true }]);
    await fixture.whenStable();
    expect(load).not.toHaveBeenCalled();
    expect((fixture.nativeElement as HTMLElement).textContent!.trim()).toBe('40+');
  });
});
