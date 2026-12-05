import { Project, ProjectCategory } from '../content/types';

export type ProjectFilter = 'all' | ProjectCategory;

export function filterProjects(list: Project[], f: ProjectFilter): Project[] {
  const kept = f === 'all' ? list : list.filter((p) => p.category === f);
  return [...kept.filter((p) => !p.archive), ...kept.filter((p) => p.archive)];
}

export function countByFilter(list: Project[]): Record<ProjectFilter, number> {
  const counts: Record<ProjectFilter, number> = { all: list.length, client: 0, produit: 0, 'open-source': 0 };
  for (const p of list) counts[p.category]++;
  return counts;
}
