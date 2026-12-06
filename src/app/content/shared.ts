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
  { id: 'braidsbook', name: 'BraidsBook', initials: 'BB', logo: '/projects/braidsbook.png', category: 'client', stack: ['Angular', 'Tailwind CSS'], site: 'https://braidsbook.com', platform: 'Web', year: 2025, featured: true }, // TODO_CONTENU année
  { id: 'idieze', name: 'iDieze', initials: 'iD', logo: '/projects/idieze.png', category: 'client', stack: ['Flutter', 'Firebase'], site: 'https://idieze.com', platform: 'Android, iOS', year: 2022, featured: true }, // TODO_CONTENU année
  { id: 'sos-enfants-disparus', name: 'SOS Enfants Disparus', initials: 'SOS', logo: '/projects/sos-enfants-disparus.png', category: 'produit', role: 'Co-fondateur', stack: ['Flutter', 'Angular', 'NestJS', 'PostgreSQL', 'Redis'], platform: 'Android, iOS, Web', year: 2026, featured: true, wip: true },
  { id: 'mawanda', name: 'Mawanda 360', initials: 'MW', logo: '/projects/mawanda.svg', category: 'client', stack: ['Next.js', 'NestJS', 'PostgreSQL', 'Docker'], platform: 'Web', year: 2026, featured: false }, // TODO_CONTENU : année, lien public ?
  { id: 'cameroon-pharmacies', name: 'Cameroon Pharmacies', initials: 'CP', category: 'produit', stack: ['Angular', 'Flutter', 'Firebase'], platform: 'Web, Android, iOS', year: 2025, featured: false },
  { id: 'the-literary-review', name: 'The Literary Review', initials: 'LR', category: 'open-source', stack: ['Angular', 'Tailwind CSS'], site: 'https://tlr.martinienfokoue.me', repo: 'https://github.com/king-martinien/The-Literary-Review', platform: 'Web', year: 2025, featured: false },
  { id: 'kamer-procedures', name: 'Kamer Procédures', initials: 'KP', category: 'open-source', stack: ['.NET MAUI', 'C#'], repo: 'https://github.com/king-martinien/Kamer-procedures-.NET-MAUI', platform: 'Android, iOS', year: 2025, featured: false, archive: true },
];

export type ExperienceBase = Omit<Experience, 'summary' | 'role'>;

// Built from his own project history (git dates); TODO_CONTENU : à confirmer, et ajouter les postes d'avant 2024.
export const EXPERIENCES: ExperienceBase[] = [
  { start: 2024, company: 'Freelance', kind: 'freelance', stack: ['Flutter', 'Angular', 'NestJS', 'PostgreSQL', 'Docker'], current: true },
  { start: 2026, end: 2026, company: 'YesDrives', kind: 'mission', stack: ['Flutter', 'Angular', 'NestJS'] },
  { start: 2026, end: 2026, company: 'ISLAPE', kind: 'mission', stack: ['NestJS', 'Next.js', 'PostgreSQL', 'Docker'] },
  { start: 2025, end: 2026, company: 'AA Digital Tech', kind: 'mission', stack: ['Angular', 'NestJS', 'Tailwind'] },
  { start: 2025, end: 2026, company: 'Africa Express', kind: 'mission', stack: ['Angular', 'NestJS', 'Tailwind'] },
];

export const STACK_ITEMS: StackGroup['items'][] = [
  ['Angular', 'Vue', 'Next.js', 'Tailwind', 'GSAP', 'TypeScript'],
  ['Flutter', 'Dart'],
  ['NestJS', 'Node.js', 'Java', 'PostgreSQL', 'MySQL', 'Redis'],
  ['Docker', 'GitHub Actions', 'Firebase', 'Claude'],
];
