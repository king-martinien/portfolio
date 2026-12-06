import { TestBed } from '@angular/core/testing';
import { Garland } from './garland';

// Rendered (prerendered) always; CSS shows it only under html.xmas, set before first paint by the inline script in index.html.
describe('Garland', () => {
  async function render() {
    const f = TestBed.createComponent(Garland);
    await f.whenStable();
    return f.nativeElement as HTMLElement;
  }

  it('hangs coloured bulbs, hidden from screen readers', async () => {
    const el = await render();
    expect(el.querySelector('[data-garland]')!.getAttribute('aria-hidden')).toBe('true');
    expect(el.querySelectorAll('[data-bulb]').length).toBeGreaterThan(10);
  });

  it('stays cheap: a few repeated layers that only fade, no per-bulb animation', async () => {
    const el = await render();
    expect(el.querySelectorAll('[data-garland] svg').length).toBeLessThanOrEqual(8);
    expect(el.querySelectorAll('[data-twinkle]').length).toBe(6);
    expect(el.querySelector('.garland-bulb')).toBeNull();
  });
});
