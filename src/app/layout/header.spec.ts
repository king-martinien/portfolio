import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Header } from './header';

async function render(lang: 'fr') {
  TestBed.configureTestingModule({ imports: [Header], providers: [provideRouter([])] });
  const fixture = TestBed.createComponent(Header);
  fixture.componentRef.setInput('lang', lang);
  await fixture.whenStable();
  return fixture;
}

describe('Header', () => {
  it('links home with a dev-style name, no photo', async () => {
    const el = (await render('fr')).nativeElement as HTMLElement;
    const logo = el.querySelector('a[data-logo]')!;
    expect(logo.getAttribute('href')).toBe('/');
    expect(logo.querySelector('img')).toBeNull();
    expect(logo.textContent).toMatch(/>\s*martinien/);
    expect(logo.getAttribute('aria-label')).toContain('Martinien FOKOUE');
  });

  it('puts the page links on the right, next to the social icons', async () => {
    const el = (await render('fr')).nativeElement as HTMLElement;
    const nav = el.querySelector('nav[aria-label="Navigation principale"]')!;
    expect(nav.parentElement!.querySelector('a[aria-label="GitHub (nouvel onglet)"]')).not.toBeNull();
  });

  it('leaves room under the December garland', async () => {
    const bar = (await render('fr')).nativeElement.querySelector('header') as HTMLElement;
    expect(bar.className).toContain('pt-10');
  });

  it('draws the desktop nav as a framed bar, not a mono pill', async () => {
    const ul = (await render('fr')).nativeElement.querySelector('#site-nav') as HTMLElement;
    expect(ul.className).not.toContain('rounded-full');
    expect(ul.className).not.toContain('font-mono');
    expect(ul.className).toContain('ring-1');
  });

  it('shows the social networks with icons', async () => {
    const el = (await render('fr')).nativeElement as HTMLElement;
    for (const label of ['GitHub', 'LinkedIn', 'X']) {
      expect(el.querySelector(`a[aria-label="${label} (nouvel onglet)"] svg`)).not.toBeNull();
    }
  });

  it('shows the page links with translated labels', async () => {
    const el = (await render('fr')).nativeElement as HTMLElement;
    const hrefs = [...el.querySelectorAll('#site-nav a')].map((a) => a.getAttribute('href'));
    expect(hrefs).toEqual(['/projets', '/parcours']);
    expect(el.querySelector('#site-nav')!.textContent).toContain('parcours');
  });

  it('hides the blog link when there are no posts', async () => {
    const el = (await render('fr')).nativeElement as HTMLElement;
    expect(el.querySelector('#site-nav a[href="/blog"]')).toBeNull();
  });

  it('opens a floating mobile menu panel and closes it', async () => {
    const fixture = await render('fr');
    const el = fixture.nativeElement as HTMLElement;
    const button = el.querySelector('button[aria-controls="mobile-menu"]') as HTMLButtonElement;
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(el.querySelector('#mobile-menu')).toBeNull();
    button.click();
    await fixture.whenStable();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    const panel = el.querySelector('#mobile-menu')!;
    expect([...panel.querySelectorAll('nav a')].map((a) => a.getAttribute('href'))).toEqual(['/projets', '/parcours']);
    expect(panel.querySelector('button[aria-label="Fermer le menu"]')).not.toBeNull();
    (panel.querySelector('button[aria-label="Fermer le menu"]') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(el.querySelector('#mobile-menu')).toBeNull();
  });

  it('closes the mobile menu with Escape', async () => {
    const fixture = await render('fr');
    const el = fixture.nativeElement as HTMLElement;
    (el.querySelector('button[aria-controls="mobile-menu"]') as HTMLButtonElement).click();
    await fixture.whenStable();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();
    expect(el.querySelector('#mobile-menu')).toBeNull();
  });

  it('puts the desktop links in a labelled navigation landmark', async () => {
    const el = (await render('fr')).nativeElement as HTMLElement;
    const nav = el.querySelector('nav[aria-label="Navigation principale"]')!;
    expect(nav.querySelector('a[href="/projets"]')).not.toBeNull();
  });

  it('moves focus into the mobile menu, keeps the page behind out of reach, and gives focus back on close', async () => {
    const fixture = await render('fr');
    const el = fixture.nativeElement as HTMLElement;
    const trigger = el.querySelector('button[aria-controls="mobile-menu"]') as HTMLButtonElement;
    trigger.focus();
    trigger.click();
    await fixture.whenStable();
    const close = el.querySelector('button[aria-label="Fermer le menu"]') as HTMLButtonElement;
    expect(document.activeElement).toBe(close);
    expect(el.querySelector('header')!.inert).toBe(true);
    close.click();
    await fixture.whenStable();
    expect(el.querySelector('header')!.inert).toBe(false);
    expect(document.activeElement).toBe(trigger);
  });

  it('says that social links open a new tab', async () => {
    const el = (await render('fr')).nativeElement as HTMLElement;
    expect(el.querySelector('a[aria-label="GitHub (nouvel onglet)"]')).not.toBeNull();
  });
});
