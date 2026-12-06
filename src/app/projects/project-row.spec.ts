import { TestBed } from '@angular/core/testing';
import { Project } from '../content/types';
import { provideRouter } from '@angular/router';
import { ProjectRow } from './project-row';

const base: Project = {
  id: 'x', name: 'Projet X', initials: 'PX', category: 'client', summary: 'Résumé', stack: ['angular', 'tailwind'],
  site: 'https://example.com', year: 2025, featured: true, platform: 'Web', about: ['A'], features: ['F'],
};

async function render(project: Project, index = 0) {
  TestBed.configureTestingModule({ providers: [provideRouter([])] });
  const fixture = TestBed.createComponent(ProjectRow);
  fixture.componentRef.setInput('project', project);
  fixture.componentRef.setInput('index', index);
  await fixture.whenStable();
  return fixture.nativeElement as HTMLElement;
}

describe('ProjectRow', () => {
  it('squares the "en cours" badge like the Freelance one', async () => {
    const wip = (await render({ ...base, wip: true })).querySelector('[data-wip]')!;
    expect(wip.className).toMatch(/(^|\s)rounded(\s|$)/);
  });

  it('shows no client/produit tag', async () => {
    const el = await render(base);
    expect(el.textContent).not.toContain('client');
  });

  it('shows initials when there is no logo', async () => {
    const el = await render(base);
    expect(el.querySelector('img')).toBeNull();
    expect(el.textContent).toContain('PX');
  });

  it('flags a project still in development', async () => {
    expect((await render({ ...base, wip: true })).querySelector('[data-wip]')!.textContent).toContain('en cours');
  });

  it('shows no flag on a finished project', async () => {
    expect((await render(base)).querySelector('[data-wip]')).toBeNull();
  });

  it('numbers rows on two digits', async () => {
    expect((await render(base, 0)).textContent).toContain('01');
  });

  it('links to the project detail page', async () => {
    const a = (await render(base)).querySelector('a')!;
    expect(a.getAttribute('href')).toBe('/projets/x');
    expect(a.getAttribute('target')).toBeNull();
  });

  it('creates no hover preview without a screenshot', async () => {
    const el = await render(base);
    el.querySelector('a')!.dispatchEvent(new MouseEvent('mouseenter'));
    expect(document.querySelector('[data-preview]')).toBeNull();
  });
});

describe('ProjectRow hover preview', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('shows no preview under reduced motion', async () => {
    vi.stubGlobal('matchMedia', (q: string) => ({ matches: true, media: q }));
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(ProjectRow);
    fixture.componentRef.setInput('project', { ...base, screenshot: '/x.png' });
    fixture.componentRef.setInput('index', 0);
    await fixture.whenStable();
    (fixture.nativeElement as HTMLElement).querySelector('a')!.dispatchEvent(new MouseEvent('mouseenter'));
    expect(document.querySelector('[data-preview]')).toBeNull();
  });
});
