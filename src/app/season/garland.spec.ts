import { TestBed } from '@angular/core/testing';
import { Garland } from './garland';

describe('Garland', () => {
  afterEach(() => vi.useRealTimers());

  it('hangs coloured bulbs in December', async () => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date(2026, 11, 6) });
    const f = TestBed.createComponent(Garland);
    await f.whenStable();
    const el = f.nativeElement as HTMLElement;
    expect(el.querySelector('[data-garland]')!.getAttribute('aria-hidden')).toBe('true');
    expect(el.querySelectorAll('[data-bulb]').length).toBeGreaterThan(10);
  });

  it('stays cheap: a few repeated layers that only fade, no per-bulb animation', async () => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date(2026, 11, 6) });
    const f = TestBed.createComponent(Garland);
    await f.whenStable();
    const el = f.nativeElement as HTMLElement;
    expect(el.querySelectorAll('[data-garland] svg').length).toBeLessThanOrEqual(8);
    expect(el.querySelectorAll('[data-twinkle]').length).toBe(6);
    expect(el.querySelector('.garland-bulb')).toBeNull();
  });

  it('is gone the rest of the year', async () => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date(2027, 0, 2) });
    const f = TestBed.createComponent(Garland);
    await f.whenStable();
    expect((f.nativeElement as HTMLElement).querySelector('[data-garland]')).toBeNull();
  });
});
