import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NotFoundPage } from './not-found-page';

async function render() {
  TestBed.configureTestingModule({ providers: [provideRouter([])] });
  const f = TestBed.createComponent(NotFoundPage);
  await f.whenStable();
  return f.nativeElement as HTMLElement;
}

describe('NotFoundPage', () => {
  it('shows a big 404 and the message', async () => {
    const el = await render();
    expect(el.querySelector('[data-code]')!.textContent).toContain('404');
    expect(el.querySelector('h1')!.textContent).toContain("Cette page n'existe pas");
  });

  it('offers a way back home and to the projects, with icons', async () => {
    const el = await render();
    expect(el.querySelector('a.btn-primary[href="/"] svg')).not.toBeNull();
    expect(el.querySelector('a.btn-outline[href="/projets"] svg')).not.toBeNull();
  });

  it('suggests the main pages', async () => {
    const hrefs = [...(await render()).querySelectorAll('[data-suggest] a')].map((a) => a.getAttribute('href'));
    expect(hrefs).toEqual(['/', '/projets', '/parcours']);
  });
});
