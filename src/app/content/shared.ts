import { Experience, Project, Social, StackGroup } from './types';

// Language-independent data; fr.ts adds the text.

export const SOCIALS: Social[] = [
  { label: 'GitHub', url: 'https://github.com/king-martinien' },
  { label: 'LinkedIn', url: 'https://linkedin.com/in/martinien-fokoue' },
  { label: 'X', url: 'https://twitter.com/KingMartinien' },
];

export const EMAIL = 'martinienfokoue@gmail.com';

export type ProjectBase = Omit<Project, 'summary' | 'about' | 'features'>;

// Order = display order. Private repos have no public link: the detail page just omits the buttons.
export const PROJECTS: ProjectBase[] = [
  { id: 'yesdrives', name: 'YesDrives', initials: 'YD', logo: '/projects/yesdrives.png', category: 'client', stack: ['Flutter', 'Angular', 'NestJS'], platform: 'Android, iOS, Web', year: 2026, featured: true }, // TODO_CONTENU site, année
  { id: 'yesdrives-pro', name: 'YesDrives Pro', initials: 'YP', logo: '/projects/yesdrives-pro.png', category: 'client', stack: ['Flutter', 'NestJS'], platform: 'Android, iOS', year: 2026, featured: true }, // TODO_CONTENU site, stack, année
  { id: 'zowia', name: 'Zowia', initials: 'ZW', logo: '/projects/zowia.png', category: 'produit', stack: ['Flutter', 'Angular', 'NestJS', 'PostgreSQL'], site: 'https://zowia.cm', platform: 'Android, iOS, Web', year: 2026, featured: true },
  { id: 'braidsbook', name: 'BraidsBook', initials: 'BB', logo: '/projects/braidsbook.png', category: 'client', stack: ['Angular', 'Flutter'], site: 'https://braidsbook.com', platform: 'Web, Android, iOS', year: 2024, featured: true }, // TODO_CONTENU année
  { id: 'idieze', name: 'iDieze', initials: 'iD', logo: '/projects/idieze.png', category: 'client', stack: ['Flutter', 'Firebase'], site: 'https://idieze.com', platform: 'Android, iOS', year: 2022, featured: true }, // TODO_CONTENU année
  { id: 'sos-enfants-disparus', name: 'SOS Enfants Disparus', initials: 'SOS', logo: '/projects/sos-enfants-disparus.png', category: 'produit', role: 'Co-fondateur', stack: ['Flutter', 'Angular', 'NestJS', 'PostgreSQL', 'Redis'], platform: 'Android, iOS, Web', year: 2026, featured: true, wip: true },
  { id: 'mawanda', name: 'Mawanda 360', initials: 'MW', logo: '/projects/mawanda.svg', category: 'client', stack: ['Next.js', 'NestJS', 'PostgreSQL', 'Docker'], platform: 'Web', year: 2026, featured: false }, // TODO_CONTENU : année, lien public ?
  { id: 'cameroon-pharmacies', name: 'Cameroon Pharmacies', initials: 'CP', category: 'produit', stack: ['Angular', 'Flutter', 'Firebase'], platform: 'Web, Android, iOS', year: 2025, featured: false },
  { id: 'the-literary-review', name: 'The Literary Review', initials: 'LR', category: 'open-source', stack: ['Angular', 'Tailwind CSS'], site: 'https://tlr.martinienfokoue.me', repo: 'https://github.com/king-martinien/The-Literary-Review', platform: 'Web', year: 2025, featured: false },
  { id: 'kamer-procedures', name: 'Kamer Procédures', initials: 'KP', category: 'open-source', stack: ['.NET MAUI', 'C#'], repo: 'https://github.com/king-martinien/Kamer-procedures-.NET-MAUI', platform: 'Android, iOS', year: 2025, featured: false, archive: true },
];

export type ExperienceBase = Omit<Experience, 'summary' | 'role'>;

// From his CV (most recent first).
export const EXPERIENCES: ExperienceBase[] = [
  { start: 2026, company: 'YesDrives', kind: 'freelance', stack: ['Flutter', 'Angular', 'NestJS', 'PostgreSQL'], current: true },
  { start: 2025, end: 2025, company: 'AA Digital Tech', kind: 'freelance', stack: ['Angular', 'NestJS', 'MySQL'] },
  { start: 2025, end: 2025, company: 'Africa Express', kind: 'freelance', stack: ['Angular', 'NestJS', 'PostgreSQL'] },
  { start: 2023, end: 2025, company: 'L.SAHA TECH', kind: 'entreprise', stack: ['Angular', 'Flutter'] },
  { start: 2023, end: 2025, company: 'Nextbiot Consulting', kind: 'entreprise', stack: ['Angular', 'TypeScript'] },
  { start: 2021, end: 2022, company: 'iDieze', kind: 'entreprise', stack: ['Angular'] },
];

export const STACK_ITEMS: StackGroup['items'][] = [
  ['Angular', 'Vue', 'Nuxt', 'Next.js', 'Tailwind', 'TypeScript'],
  ['Flutter', 'Dart'],
  ['NestJS', 'Spring Boot', 'Node.js', 'PostgreSQL', 'MySQL', 'Redis'],
  ['Docker', 'GitHub Actions', 'Firebase', 'Figma', 'Claude'],
];
