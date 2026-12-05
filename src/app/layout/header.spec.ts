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
  it('links the avatar and name to home', async () => {
    const el = (await render('fr')).nativeElement as HTMLElement;
    const logo = el.querySelector('a[data-logo]')!;
    expect(logo.getAttribute('href')).toBe('/');
    expect(logo.querySelector('img')!.getAttribute('src')).toBe('/me.jpg');
    expect(logo.textContent).toContain('Martinien');
  });

  it('shows the social networks with icons', async () => {
    const el = (await render('fr')).nativeElement as HTMLElement;
    for (const label of ['GitHub', 'LinkedIn', 'X']) {
      expect(el.querySelector(`a[aria-label="${label}"] svg`)).not.toBeNull();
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
