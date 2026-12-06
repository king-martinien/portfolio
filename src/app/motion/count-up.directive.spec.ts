import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { CountUp } from './count-up.directive';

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

  it('reserves the width of the final value so counting never reflows the line', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const span = (fixture.nativeElement as HTMLElement).querySelector('span')!;
    expect(span.style.minWidth).toBe('3ch');
    expect(span.classList).toContain('tabular-nums');
  });

  it('renders the final value before anything is visible', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent!.trim()).toBe('40+');
  });

  it('never animates and keeps the final value under reduced motion', async () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    expect(observed).toBeUndefined();
    expect((fixture.nativeElement as HTMLElement).textContent!.trim()).toBe('40+');
  });
});

describe('CountUp with motion', () => {
  const at = (top: number) => vi.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue({ top, bottom: top + 20 } as DOMRect);
  beforeEach(() => {
    observed = undefined;
    vi.stubGlobal('IntersectionObserver', StubObserver);
    vi.stubGlobal('matchMedia', () => ({ matches: false }));
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('does not count when already on screen at load: the first view never changes', async () => {
    at(100);
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    expect(observed).toBeUndefined();
    expect((fixture.nativeElement as HTMLElement).textContent!.trim()).toBe('40+');
  });

  it('counts from 0 and ends on the exact value when scrolled into view', async () => {
    at(5000);
    const frames: FrameRequestCallback[] = [];
    vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => frames.push(cb));
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    frames.length = 0; // drop Angular's own scheduler frames
    observed!([{ isIntersecting: true }]);
    const el = fixture.nativeElement as HTMLElement;
    frames.shift()!(0);
    expect(el.textContent!.trim()).toBe('0+');
    while (frames.length) frames.shift()!(5000);
    expect(el.textContent!.trim()).toBe('40+');
  });
});
