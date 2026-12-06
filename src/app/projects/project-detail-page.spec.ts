import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { contentFor } from '../content/content';
import { ProjectDetailPage } from './project-detail-page';

async function render(id: string) {
  TestBed.configureTestingModule({ providers: [provideRouter([])] });
  const fixture = TestBed.createComponent(ProjectDetailPage);
  fixture.componentRef.setInput('lang', 'fr');
  fixture.componentRef.setInput('id', id);
  await fixture.whenStable();
  return fixture.nativeElement as HTMLElement;
}

describe('ProjectDetailPage', () => {
  const project = contentFor('fr').projects.find((p) => p.site && p.repo) ?? contentFor('fr').projects[0];

  it('shows the project name, category and summary', async () => {
    const el = await render(project.id);
    expect(el.querySelector('h1')!.textContent).toContain(project.name);
    expect(el.textContent).toContain(project.summary);
  });

  it('lists every feature with a check icon', async () => {
    const el = await render(project.id);
    const items = el.querySelectorAll('[data-feature]');
    expect(items.length).toBe(project.features.length);
    expect(items[0].querySelector('svg')).not.toBeNull();
  });

  it('shows context paragraphs, stack chips and platform info', async () => {
    const el = await render(project.id);
    expect(el.querySelectorAll('[data-about] p').length).toBe(project.about.length);
    expect(el.querySelectorAll('[data-stack] li').length).toBe(project.stack.length);
    expect(el.textContent).toContain(project.platform);
  });

  it('offers the site and code links that exist, opening in a new tab', async () => {
    const el = await render(project.id);
    if (project.site) expect(el.querySelector(`a[href="${project.site}"][target="_blank"]`)).not.toBeNull();
    if (project.repo) expect(el.querySelector(`a[href="${project.repo}"][target="_blank"]`)).not.toBeNull();
  });

  it('puts infos and stack together in a side panel, without a category tag in the title', async () => {
    const el = await render('zowia');
    const aside = el.querySelector('aside')!;
    expect(aside.querySelector('[data-infos]')).not.toBeNull();
    expect(aside.querySelector('[data-stack]')).not.toBeNull();
    expect(el.querySelector('article header')!.textContent).not.toContain('produit');
  });

  it('shows the stack as the same chips as the home page', async () => {
    for (const li of (await render('zowia')).querySelectorAll('[data-stack] li')) {
      expect(li.className).toContain('rounded-lg');
      expect(li.className).toContain('bg-night-2/50');
    }
  });

  it('squares the role badge like the Freelance one', async () => {
    const role = (await render('zowia')).querySelector('[data-role]')!;
    expect(role.className).toMatch(/(^|\s)rounded(\s|$)/);
  });

  it('links back to the projects list', async () => {
    const el = await render(project.id);
    expect(el.querySelector('a[href="/projets"]')).not.toBeNull();
  });

  it('shows not found for an unknown project', async () => {
    const el = await render('nope');
    expect(el.textContent).toContain("Cette page n'existe pas.");
    expect(el.querySelector('a[href="/projets"]')).not.toBeNull();
  });

  it('marks features with diamonds, not checks', async () => {
    const el = await render(project.id);
    expect(el.querySelector('[data-feature] svg[data-icon="diamond"]')).not.toBeNull();
  });

  it('shows the site and both store buttons when the app is published', async () => {
    const el = await render('idieze');
    const p = contentFor('fr').projects.find((x) => x.id === 'idieze')!;
    const play = el.querySelector(`a[href="${p.playStore}"][target="_blank"]`)!;
    const apple = el.querySelector(`a[href="${p.appStore}"][target="_blank"]`)!;
    expect(play.textContent).toContain('Google Play');
    expect(apple.textContent).toContain('App Store');
    expect(play.querySelector('svg')).not.toBeNull();
    expect(el.querySelector(`a[href="${p.site}"]`)!.textContent).toContain('Voir le site');
  });

  it('links BraidsBook clients site, pro space and both stores', async () => {
    const el = await render('braidsbook');
    expect(el.querySelector('a[href="https://braidsbook.com"]')).not.toBeNull();
    expect(el.querySelector('a[href="https://pro.braidsbook.com"]')!.textContent).toContain('Espace pro');
    expect(el.querySelector('a[href*="play.google.com"][href*="com.lsahatech.braidsbook"]')).not.toBeNull();
    expect(el.querySelector('a[href*="apps.apple.com"][href*="6748860477"]')).not.toBeNull();
  });

  it('links the Mawanda 360 site', async () => {
    expect((await render('mawanda')).querySelector('a[href="https://mawanda.martinienfokoue.me"]')).not.toBeNull();
  });

  it('lists Angular for the iDieze web version', async () => {
    expect((await render('idieze')).querySelector('[data-stack]')!.textContent).toContain('Angular');
  });

  it('tells screen readers that outside links open a new tab', async () => {
    const el = await render('idieze');
    for (const a of el.querySelectorAll('a[target="_blank"]')) expect(a.textContent).toContain('(nouvel onglet)');
  });

  it('shares the project with its own large 1200×630 preview image', async () => {
    await render('zowia');
    expect(document.head.querySelector('meta[property="og:image"]')!.getAttribute('content')).toBe('https://martinienfokoue.me/og/zowia.png');
    expect(document.head.querySelector('meta[property="og:image:width"]')!.getAttribute('content')).toBe('1200');
    expect(document.head.querySelector('meta[name="twitter:card"]')!.getAttribute('content')).toBe('summary_large_image');
  });
});
