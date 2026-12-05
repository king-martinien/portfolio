import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HomePage } from './home-page';

async function render() {
  TestBed.configureTestingModule({ providers: [provideRouter([])] });
  const fixture = TestBed.createComponent(HomePage);
  fixture.componentRef.setInput('lang', 'fr');
  await fixture.whenStable();
  return fixture.nativeElement as HTMLElement;
}

describe('HomePage', () => {
  it('opens with > whoami and the greeting headline', async () => {
    const el = await render();
    expect(el.querySelector('.font-mono')!.textContent).toContain('> whoami');
    const h1 = el.querySelector('h1')!.textContent!;
    expect(h1).toContain("Salut, moi c'est Martinien.");
    expect(h1).toContain('web & mobile');
  });

  it('offers contact, CV download and social links', async () => {
    const el = await render();
    expect(el.querySelector('a[href="mailto:martinienfokoue@gmail.com"]')).not.toBeNull();
    const cv = el.querySelector('a[download]')!;
    expect(cv.getAttribute('href')).toBe('/cv-martinien-fokoue.pdf');
    expect(el.querySelector('a[aria-label="GitHub"]')).not.toBeNull();
  });

  it('renders the 4 stats with their final values', async () => {
    const el = await render();
    const stats = el.querySelectorAll('[data-stat]');
    expect(stats.length).toBe(4);
    expect(stats[0].textContent).toContain('40+');
  });

  it('shows the 4 stack groups', async () => {
    const el = await render();
    expect(el.querySelectorAll('[data-stack-group]').length).toBe(4);
  });

  it('never uses the copied headings', async () => {
    const text = (await render()).textContent!;
    expect(text).not.toContain('En ce moment');
    expect(text).not.toContain('Projets à la une');
  });
});
