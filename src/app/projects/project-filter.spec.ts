import { contentFor } from '../content/content';
import { Project } from '../content/types';
import { countByFilter, filterProjects } from './project-filter';

const p = (id: string, category: Project['category'], archive = false): Project => ({
  id, name: id, initials: 'X', category, summary: '', stack: ['x'], site: '#', year: 2025, featured: false, archive, platform: 'Web', about: [], features: [],
});

describe('project filters', () => {
  const list = [p('a', 'client'), p('b', 'produit', true), p('c', 'client'), p('d', 'open-source')];

  it('keeps only the chosen category, in order', () => {
    expect(filterProjects(list, 'client').map((x) => x.id)).toEqual(['a', 'c']);
  });

  it('moves archived projects to the end', () => {
    expect(filterProjects(list, 'all').map((x) => x.id)).toEqual(['a', 'c', 'd', 'b']);
  });

  it('counts per filter, categories summing to all', () => {
    const counts = countByFilter(contentFor('fr').projects);
    expect(counts.all).toBe(contentFor('fr').projects.length);
    expect(counts.client + counts.produit + counts['open-source']).toBe(counts.all);
  });
});
