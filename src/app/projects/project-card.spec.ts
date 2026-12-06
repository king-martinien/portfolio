import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Project } from '../content/types';
import { ProjectCard } from './project-card';

const base: Project = {
  id: 'braidsbook', name: 'BraidsBook', initials: 'BB', logo: '/projects/braidsbook.png', category: 'produit', summary: 'Résumé',
  stack: ['Angular'], site: 'https://braidsbook.com', repo: 'https://github.com/x/y', year: 2025, featured: true, platform: 'Web', about: ['A'], features: ['F'],
};

async function render(project: Project) {
  TestBed.configureTestingModule({ providers: [provideRouter([])] });
  const f = TestBed.createComponent(ProjectCard);
  f.componentRef.setInput('project', project);
  await f.whenStable();
  return f.nativeElement as HTMLElement;
}

describe('ProjectCard', () => {
  it('shows the logo, category, name and summary, and opens the detail page', async () => {
    const el = await render(base);
    expect(el.querySelector('img')!.getAttribute('src')).toBe('/projects/braidsbook.png');
    expect(el.textContent).not.toContain('produit');
    expect(el.querySelector('h2 a')!.getAttribute('href')).toBe('/projets/braidsbook');
    expect(el.textContent).toContain('Résumé');
  });

  it('lists the site by host name and the repo, opening in a new tab', async () => {
    const el = await render(base);
    const site = el.querySelector('a[href="https://braidsbook.com"]')!;
    expect(site.textContent).toContain('braidsbook.com');
    expect(site.getAttribute('target')).toBe('_blank');
    expect(el.querySelector('a[href="https://github.com/x/y"] svg')).not.toBeNull();
  });

  it('has no border, only a soft hover background', async () => {
    const card = (await render(base)).querySelector('article')!;
    expect(card.className).not.toMatch(/(^|\s)border(\s|$)/);
    expect(card.className).toContain('hover:bg-night-2/40');
  });

  it('shows his role when he did not own the whole project', async () => {
    expect((await render({ ...base, role: 'Co-fondateur' })).querySelector('[data-role]')!.textContent).toContain('Co-fondateur');
  });

  it('shows the platform when there is no public link', async () => {
    const el = await render({ ...base, site: undefined, repo: undefined, platform: 'Android, iOS' });
    expect(el.textContent).toContain('Android, iOS');
  });
});
