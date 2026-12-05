import { contentFor } from './content';
import { SiteContent } from './types';

function strings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === 'object') return Object.values(value).flatMap(strings);
  return [];
}

describe('site content', () => {
  const fr = contentFor('fr');

  for (const c of [fr] as SiteContent[]) {
    it(`(${c.lang}) gives every project 1-3 initials and a stack`, () => {
      for (const p of c.projects) {
        expect(p.initials.length).toBeGreaterThanOrEqual(1);
        expect(p.initials.length).toBeLessThanOrEqual(3);
        expect(p.stack.length).toBeGreaterThan(0);
      }
    });

    it(`(${c.lang}) features 4 to 6 projects, never an archived one`, () => {
      const featured = c.projects.filter((p) => p.featured);
      expect(featured.length).toBeGreaterThanOrEqual(4);
      expect(featured.length).toBeLessThanOrEqual(6);
      expect(c.projects.some((p) => p.featured && p.archive)).toBe(false);
    });

    it(`(${c.lang}) has exactly one current experience`, () => {
      expect(c.experiences.filter((e) => e.current).length).toBe(1);
    });

    it(`(${c.lang}) never uses the copied headings`, () => {
      const all = strings(c).join('\n');
      expect(all).not.toContain('Projets à la une');
      expect(all).not.toContain('En ce moment');
    });
  }
});
