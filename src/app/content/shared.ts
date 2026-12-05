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
  { id: 'zowia', name: 'Zowia', initials: 'ZW', logo: '/projects/zowia.png', category: 'produit', stack: ['Flutter', 'NestJS', 'PostgreSQL'], site: 'https://zowia.cm', platform: 'Android, iOS', year: 2026, featured: true }, // TODO_CONTENU site
  { id: 'braidsbook', name: 'BraidsBook', initials: 'BB', logo: '/projects/braidsbook.png', category: 'client', stack: ['Angular', 'Tailwind CSS'], site: 'https://braidsbook.com', platform: 'Web', year: 2025, featured: true }, // TODO_CONTENU année
  { id: 'idieze', name: 'iDieze', initials: 'iD', logo: '/projects/idieze.png', category: 'client', stack: ['Angular'], site: 'https://i-dieze.vercel.app', platform: 'Web', year: 2022, featured: true }, // TODO_CONTENU catégorie, stack
  { id: 'sos-enfants-disparus', name: 'SOS Enfants Disparus', initials: 'SOS', logo: '/projects/sos-enfants-disparus.png', category: 'produit', role: 'Co-fondateur', stack: ['Flutter', 'Angular', 'NestJS', 'PostgreSQL', 'Redis'], platform: 'Android, iOS, Web', year: 2026, featured: true, wip: true },
  { id: 'mawanda', name: 'Mawanda 360', initials: 'MW', logo: '/projects/mawanda.svg', category: 'client', stack: ['Next.js', 'NestJS', 'PostgreSQL', 'Docker'], platform: 'Web', year: 2026, featured: false }, // TODO_CONTENU : année, lien public ?
  { id: 'cameroon-pharmacies', name: 'Cameroon Pharmacies', initials: 'CP', category: 'produit', stack: ['Angular', 'Flutter', 'Firebase'], platform: 'Web, Android, iOS', year: 2025, featured: false },
  { id: 'the-literary-review', name: 'The Literary Review', initials: 'LR', category: 'open-source', stack: ['Angular', 'Tailwind CSS'], site: 'https://tlr.martinienfokoue.me', repo: 'https://github.com/king-martinien/The-Literary-Review', platform: 'Web', year: 2025, featured: false },
  { id: 'kamer-procedures', name: 'Kamer Procédures', initials: 'KP', category: 'open-source', stack: ['.NET MAUI', 'C#'], repo: 'https://github.com/king-martinien/Kamer-procedures-.NET-MAUI', platform: 'Android, iOS', year: 2025, featured: false, archive: true },
];

export type ExperienceBase = Omit<Experience, 'summary' | 'role'>;

export const EXPERIENCES: ExperienceBase[] = [
  { start: 2024, company: 'Freelance', kind: 'freelance', stack: ['Angular', 'Vue', 'Flutter'], current: true }, // TODO_CONTENU
  { start: 2022, end: 2024, company: 'Entreprise X', kind: 'entreprise', stack: ['Angular', 'Java'] }, // TODO_CONTENU
  { start: 2021, end: 2022, company: 'Client Y', kind: 'mission', stack: ['Angular'] }, // TODO_CONTENU
  { start: 2019, end: 2021, company: 'Indépendant', kind: 'freelance', stack: ['HTML', 'CSS', 'JavaScript'] }, // TODO_CONTENU
];

export const STACK_ITEMS: StackGroup['items'][] = [
  ['Angular', 'Vue', 'Tailwind', 'GSAP', 'TypeScript'],
  ['Flutter', 'Dart'],
  ['Node.js', 'Java', 'MySQL', 'Redis'],
  ['Docker', 'GitHub Actions', 'Firebase', 'Claude'],
];
