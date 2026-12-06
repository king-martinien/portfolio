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
  { id: 'yesdrives-pro', name: 'YesDrives Pro', initials: 'YP', logo: '/projects/yesdrives-pro.png', category: 'client', stack: ['Flutter', 'NestJS'], platform: 'Android, iOS', year: 2026, featured: false }, // TODO_CONTENU site, stack, année
  { id: 'zowia', name: 'Zowia', initials: 'ZW', logo: '/projects/zowia.png', category: 'produit', stack: ['Flutter', 'Angular', 'NestJS', 'PostgreSQL'], site: 'https://zowia.cm', platform: 'Android, iOS, Web', year: 2026, featured: true },
  { id: 'braidsbook', name: 'BraidsBook', initials: 'BB', logo: '/projects/braidsbook.png', category: 'client', stack: ['Angular', 'Flutter'], site: 'https://braidsbook.com', platform: 'Web, Android, iOS', year: 2024, featured: true }, // TODO_CONTENU année
  { id: 'idieze', name: 'iDieze', initials: 'iD', logo: '/projects/idieze.png', category: 'client', stack: ['Flutter', 'Firebase'], site: 'https://idieze.com', platform: 'Android, iOS', year: 2022, featured: true }, // TODO_CONTENU année
  { id: 'sos-enfants-disparus', name: 'SOS Enfants Disparus', initials: 'SOS', logo: '/projects/sos-enfants-disparus.png', category: 'produit', role: 'Co-fondateur', stack: ['Flutter', 'Angular', 'NestJS', 'PostgreSQL', 'Redis'], platform: 'Android, iOS, Web', year: 2026, featured: true, wip: true },
  { id: 'africa-express', name: 'Africa Express', initials: 'AE', logo: '/projects/africa-express.png', category: 'client', stack: ['Angular', 'NestJS', 'PostgreSQL'], site: 'https://africa-express.cm', platform: 'Web', year: 2025, featured: true },
  { id: 'mawanda', name: 'Mawanda 360', initials: 'MW', logo: '/projects/mawanda.svg', category: 'client', stack: ['Next.js', 'NestJS', 'PostgreSQL', 'Docker'], platform: 'Web', year: 2026, featured: false }, // TODO_CONTENU : année, lien public ?
];

export type ExperienceBase = Omit<Experience, 'summary' | 'role'>;

// From his CV and his own corrections: ongoing roles first (most recent start first), then past ones.
export const EXPERIENCES: ExperienceBase[] = [
  { start: 2026, company: 'YesDrives', kind: 'freelance', stack: ['Flutter', 'Angular', 'NestJS', 'PostgreSQL'], current: true },
  { start: 2023, company: 'L.SAHA TECH', kind: 'freelance', stack: ['Angular', 'Flutter'], current: true },
  { start: 2023, company: 'Nextbiot Consulting', kind: 'entreprise', stack: ['Angular', 'TypeScript'], current: true },
  { start: 2025, end: 2025, company: 'AA Digital Tech', kind: 'freelance', stack: ['Angular', 'NestJS', 'MySQL'] },
  { start: 2025, end: 2025, company: 'Africa Express', kind: 'freelance', stack: ['Angular', 'NestJS', 'PostgreSQL'] },
  { start: 2021, end: 2022, company: 'iDieze', kind: 'entreprise', stack: ['Angular'] },
];

export const STACK_ITEMS: StackGroup['items'][] = [
  ['Angular', 'Vue', 'Nuxt', 'Next.js', 'Tailwind', 'TypeScript'],
  ['Flutter', 'Dart'],
  ['NestJS', 'Spring Boot', 'Node.js', 'PostgreSQL', 'MySQL', 'Redis'],
  ['Docker', 'GitHub Actions', 'Firebase', 'Figma', 'Claude'],
];
