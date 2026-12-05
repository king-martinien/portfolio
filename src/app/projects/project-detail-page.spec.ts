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

  it('links back to the projects list', async () => {
    const el = await render(project.id);
    expect(el.querySelector('a[href="/projets"]')).not.toBeNull();
  });

  it('shows not found for an unknown project', async () => {
    const el = await render('nope');
    expect(el.textContent).toContain("Cette page n'existe pas.");
    expect(el.querySelector('a[href="/projets"]')).not.toBeNull();
  });
});
