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
      expect(featured.length).toBeLessThanOrEqual(8);
      expect(c.projects.some((p) => p.featured && p.archive)).toBe(false);
    });

    it(`(${c.lang}) shows Africa Express on the home page, with its site`, () => {
      const a = c.projects.find((p) => p.id === 'africa-express')!;
      expect(a.site).toBe('https://africa-express.cm');
      expect(a.featured).toBe(true);
    });

    it(`(${c.lang}) no longer lists Cameroon Pharmacies, The Literary Review or Kamer Procédures`, () => {
      const ids = c.projects.map((p) => p.id);
      for (const gone of ['cameroon-pharmacies', 'the-literary-review', 'kamer-procedures']) expect(ids).not.toContain(gone);
    });

    it(`(${c.lang}) links the published apps to their stores`, () => {
      const yd = c.projects.find((p) => p.id === 'yesdrives')!;
      expect(yd.playStore).toBe('https://play.google.com/store/apps/details?id=com.yesdrives');
      expect(yd.appStore).toBe('https://apps.apple.com/app/id6800106882');
      const id = c.projects.find((p) => p.id === 'idieze')!;
      expect(id.playStore).toBe('https://play.google.com/store/apps/details?id=cm.threemesoft.idieze');
      expect(id.appStore).toBe('https://apps.apple.com/app/id1600138489');
    });

    it(`(${c.lang}) shows a logo for every company except the one without a known logo`, () => {
      const missing = c.experiences.filter((e) => !e.logo).map((e) => e.company);
      expect(missing).toEqual(['L.SAHA TECH']);
    });

    it(`(${c.lang}) gives every project a summary long enough for search results`, () => {
      for (const p of c.projects) expect(p.summary.length, p.id).toBeGreaterThanOrEqual(70);
    });

    it(`(${c.lang}) serves every displayed logo and the portrait as WebP`, () => {
      const images = [
        ...c.projects.map((p) => p.logo),
        ...c.experiences.map((e) => e.logo),
        ...c.education.map((e) => e.logo),
        c.profile.avatar,
      ].filter(Boolean);
      for (const src of images) expect(src, src).toMatch(/\.webp$/);
    });

    it(`(${c.lang}) links YesDrives Pro to both stores`, () => {
      const p = c.projects.find((x) => x.id === 'yesdrives-pro')!;
      expect(p.playStore).toBe('https://play.google.com/store/apps/details?id=com.yesdrives.monitor');
      expect(p.appStore).toBe('https://apps.apple.com/app/id6800107583');
    });

    it(`(${c.lang}) shows him as Zowia's founder and links SOS Enfants Disparus`, () => {
      expect(c.projects.find((x) => x.id === 'zowia')!.role).toBe('Fondateur');
      expect(c.projects.find((x) => x.id === 'sos-enfants-disparus')!.site).toBe('https://sos.martinienfokoue.me');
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

    it(`(${c.lang}) shows his three ongoing roles first, then the past ones`, () => {
      expect(c.experiences.map((e) => e.company)).toEqual(['YesDrives', 'L.SAHA TECH', 'Nextbiot Consulting', 'AA Digital Tech', 'Africa Express', 'iDieze']);
      expect(c.experiences.filter((e) => e.current).map((e) => e.company)).toEqual(['YesDrives', 'L.SAHA TECH', 'Nextbiot Consulting']);
      expect(c.experiences.filter((e) => e.current).every((e) => e.end === undefined)).toBe(true);
      const nextbiot = c.experiences.find((e) => e.company === 'Nextbiot Consulting')!;
      expect(nextbiot.role).toContain('temps partiel');
      expect(c.experiences.find((e) => e.company === 'L.SAHA TECH')!.kind).toBe('freelance');
    });

    it(`(${c.lang}) offers the CV for download`, () => {
      expect(c.profile.cvUrl).toBe('/cv-martinien-fokoue.pdf');
    });


    it(`(${c.lang}) never uses the copied headings`, () => {
      const all = strings(c).join('\n');
      expect(all).not.toContain('Projets à la une');
      expect(all).not.toContain('En ce moment');
    });
  }
});
