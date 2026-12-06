import { TestBed } from '@angular/core/testing';
import { TechLogo, techLogoUrl } from './tech-logo';

describe('TechLogo', () => {
  it('maps stack names to the full-colour logo files', () => {
    expect(techLogoUrl('Angular')).toBe('/tech/angular.svg');
    expect(techLogoUrl('Tailwind CSS')).toBe('/tech/tailwind.svg');
    expect(techLogoUrl('Node.js')).toBe('/tech/nodejs.svg');
    expect(techLogoUrl('GSAP')).toBeUndefined();
  });

  async function render(name: string) {
    const f = TestBed.createComponent(TechLogo);
    f.componentRef.setInput('name', name);
    await f.whenStable();
    return f.nativeElement as HTMLElement;
  }

  it('renders the colour logo as a decorative image', async () => {
    const img = (await render('Flutter')).querySelector('img')!;
    expect(img.getAttribute('src')).toBe('/tech/flutter.svg');
    expect(img.getAttribute('alt')).toBe('');
  });

  // Lazy on purpose: eager, the ~30 logos compete with the page's own files on slow mobile (FCP 1.3 s → 1.6 s).
  it('loads lazily', async () => {
    expect((await render('Flutter')).querySelector('img')!.getAttribute('loading')).toBe('lazy');
  });

  it('falls back to the brand icon when there is no colour logo', async () => {
    expect((await render('GSAP')).querySelector('svg')).not.toBeNull();
  });
});
