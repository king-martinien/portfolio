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

    it(`(${c.lang}) gives every project a link, a context and features`, () => {
      for (const p of c.projects) {
        expect(p.about.length).toBeGreaterThan(0);
        expect(p.features.length).toBeGreaterThan(0);
        expect(p.platform).toBeTruthy();
      }
      expect(new Set(c.projects.map((p) => p.id)).size).toBe(c.projects.length);
    });

    it(`(${c.lang}) features 4 to 6 projects, never an archived one`, () => {
      const featured = c.projects.filter((p) => p.featured);
      expect(featured.length).toBeGreaterThanOrEqual(4);
      expect(featured.length).toBeLessThanOrEqual(6);
      expect(c.projects.some((p) => p.featured && p.archive)).toBe(false);
    });

    it(`(${c.lang}) lists NestJS among the back-end tools`, () => {
      expect(c.stack.find((g) => g.label === 'Back')!.items).toContain('NestJS');
    });

    it(`(${c.lang}) shows Zowia's public site and its admin back-office`, () => {
      const z = c.projects.find((p) => p.id === 'zowia')!;
      expect(z.site).toBe('https://zowia.cm');
      expect(z.stack).toContain('Angular');
      expect(z.features.join(' ')).toMatch(/back-office/i);
      expect(z.features.join(' ')).toMatch(/site public/i);
    });

    it(`(${c.lang}) describes the iDieze app with its real link`, () => {
      const d = c.projects.find((p) => p.id === 'idieze')!;
      expect(d.site).toBe('https://idieze.com');
      expect(d.summary).not.toBe('Plateforme web iDieze.');
      expect(d.features.length).toBeGreaterThanOrEqual(4);
    });

    it(`(${c.lang}) has no placeholder companies in the parcours`, () => {
      const names = c.experiences.map((e) => e.company).join(' ');
      expect(names).not.toMatch(/Entreprise X|Client Y/);
    });

    it(`(${c.lang}) dates every degree, specialty in the title (from the CV)`, () => {
      expect(c.education.map((e) => [e.start, e.end])).toEqual([[2024, 2026], [2023, 2024], [2021, 2023]]);
      expect(c.education[0].degree).toContain('Génie Logiciel');
    });

    it(`(${c.lang}) follows the CV's experience, YesDrives first and current`, () => {
      expect(c.experiences.map((e) => e.company)).toEqual(['YesDrives', 'AA Digital Tech', 'Africa Express', 'L.SAHA TECH', 'Nextbiot Consulting', 'iDieze']);
      expect(c.experiences[0].current).toBe(true);
    });

    it(`(${c.lang}) offers the CV for download`, () => {
      expect(c.profile.cvUrl).toBe('/cv-martinien-fokoue.pdf');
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
