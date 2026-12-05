import { TestBed } from '@angular/core/testing';
import { Project } from '../content/types';
import { ProjectRow } from './project-row';

const base: Project = {
  id: 'x', name: 'Projet X', initials: 'PX', category: 'client', summary: 'Résumé', stack: ['angular', 'tailwind'],
  url: 'https://example.com', isRepo: false, year: 2025, featured: true,
};

async function render(project: Project, index = 0) {
  const fixture = TestBed.createComponent(ProjectRow);
  fixture.componentRef.setInput('project', project);
  fixture.componentRef.setInput('index', index);
  await fixture.whenStable();
  return fixture.nativeElement as HTMLElement;
}

describe('ProjectRow', () => {
  it('shows initials when there is no logo', async () => {
    const el = await render(base);
    expect(el.querySelector('img')).toBeNull();
    expect(el.textContent).toContain('PX');
  });

  it('numbers rows on two digits', async () => {
    expect((await render(base, 0)).textContent).toContain('01');
  });

  it('labels repository links as github', async () => {
    const el = await render({ ...base, isRepo: true });
    expect(el.querySelector('a')!.textContent).toContain('github');
  });

  it('opens the project in a new tab safely', async () => {
    const a = (await render(base)).querySelector('a')!;
    expect(a.getAttribute('href')).toBe('https://example.com');
    expect(a.getAttribute('target')).toBe('_blank');
    expect(a.getAttribute('rel')).toContain('noopener');
  });

  it('creates no hover preview without a screenshot', async () => {
    const el = await render(base);
    el.querySelector('a')!.dispatchEvent(new MouseEvent('mouseenter'));
    expect(document.querySelector('[data-preview]')).toBeNull();
  });
});
