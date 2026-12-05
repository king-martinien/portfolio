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
  it('links the ~/martinien logo to the home of the current language', async () => {
    const el = (await render('fr')).nativeElement as HTMLElement;
    const logo = el.querySelector('a[data-logo]')!;
    expect(logo.textContent).toContain('~/martinien');
    expect(logo.getAttribute('href')).toBe('/');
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

  it('toggles the mobile menu with aria-expanded', async () => {
    const fixture = await render('fr');
    const button = (fixture.nativeElement as HTMLElement).querySelector('button[aria-controls="site-nav"]') as HTMLButtonElement;
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(button.querySelector('svg')).not.toBeNull();
    button.click();
    await fixture.whenStable();
    expect(button.getAttribute('aria-expanded')).toBe('true');
  });
});
