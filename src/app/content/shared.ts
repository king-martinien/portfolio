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
  { id: 'yesdrives', name: 'YesDrives', initials: 'YD', logo: '/projects/yesdrives.webp', category: 'client', stack: ['Flutter', 'Angular', 'NestJS'], playStore: 'https://play.google.com/store/apps/details?id=com.yesdrives', appStore: 'https://apps.apple.com/app/id6800106882', platform: 'Android, iOS, Web', year: 2026, featured: true }, // TODO_CONTENU site, année
  { id: 'yesdrives-pro', name: 'YesDrives Pro', initials: 'YP', logo: '/projects/yesdrives-pro.webp', category: 'client', stack: ['Flutter', 'NestJS'], playStore: 'https://play.google.com/store/apps/details?id=com.yesdrives.monitor', appStore: 'https://apps.apple.com/app/id6800107583', platform: 'Android, iOS', year: 2026, featured: false }, // TODO_CONTENU site, stack, année
  { id: 'zowia', name: 'Zowia', initials: 'ZW', logo: '/projects/zowia.webp', category: 'produit', role: 'Fondateur', stack: ['Flutter', 'Angular', 'NestJS', 'PostgreSQL'], site: 'https://zowia.cm', platform: 'Android, iOS, Web', year: 2026, featured: true },
  { id: 'braidsbook', name: 'BraidsBook', initials: 'BB', logo: '/projects/braidsbook.webp', category: 'client', stack: ['Angular', 'Flutter'], site: 'https://braidsbook.com', proSite: 'https://pro.braidsbook.com', playStore: 'https://play.google.com/store/apps/details?id=com.lsahatech.braidsbook.androidxstartup', appStore: 'https://apps.apple.com/app/id6748860477', platform: 'Web, Android, iOS', year: 2024, featured: true }, // TODO_CONTENU année
  { id: 'idieze', name: 'iDieze', initials: 'iD', logo: '/projects/idieze.webp', category: 'client', stack: ['Flutter', 'Angular', 'Firebase'], site: 'https://idieze.com', playStore: 'https://play.google.com/store/apps/details?id=cm.threemesoft.idieze', appStore: 'https://apps.apple.com/app/id1600138489', platform: 'Android, iOS, Web', year: 2022, featured: true }, // TODO_CONTENU année
  { id: 'sos-enfants-disparus', name: 'SOS Enfants Disparus', initials: 'SOS', logo: '/projects/sos-enfants-disparus.webp', category: 'produit', role: 'Co-fondateur', stack: ['Flutter', 'Angular', 'NestJS', 'PostgreSQL', 'Redis'], site: 'https://sos.martinienfokoue.me', platform: 'Android, iOS, Web', year: 2026, featured: true, wip: true },
  { id: 'africa-express', name: 'Africa Express', initials: 'AE', logo: '/projects/africa-express.webp', category: 'client', stack: ['Angular', 'NestJS', 'PostgreSQL'], site: 'https://africa-express.cm', platform: 'Web', year: 2025, featured: true },
  { id: 'mawanda', name: 'Mawanda 360', initials: 'MW', logo: '/projects/mawanda.webp', category: 'client', stack: ['Next.js', 'NestJS', 'PostgreSQL', 'Docker'], site: 'https://mawanda.martinienfokoue.me', platform: 'Web', year: 2026, featured: false },
];

export type ExperienceBase = Omit<Experience, 'summary' | 'role'>;

// From his CV and his own corrections: ongoing roles first (most recent start first), then past ones.
export const EXPERIENCES: ExperienceBase[] = [
  { start: 2026, company: 'YesDrives', logo: '/projects/yesdrives.webp', kind: 'freelance', stack: ['Flutter', 'Angular', 'NestJS', 'PostgreSQL'], current: true },
  { start: 2023, company: 'L.SAHA TECH', kind: 'freelance', stack: ['Angular', 'TypeScript'], current: true },
  { start: 2023, company: 'Nextbiot Consulting', logo: '/companies/nextbiot.webp', kind: 'entreprise', stack: ['Angular', 'Flutter', 'TypeScript'], current: true },
  { start: 2025, end: 2025, company: 'AA Digital Tech', logo: '/companies/aa-digitaltech.webp', kind: 'freelance', stack: ['Angular', 'NestJS', 'MySQL'] },
  { start: 2025, end: 2025, company: 'Africa Express', logo: '/projects/africa-express.webp', kind: 'freelance', stack: ['Angular', 'NestJS', 'PostgreSQL'] },
  { start: 2021, end: 2022, company: 'iDieze', logo: '/projects/idieze.webp', kind: 'entreprise', stack: ['Angular'] },
];

export const STACK_ITEMS: StackGroup['items'][] = [
  ['Angular', 'Vue', 'Nuxt', 'Next.js', 'Tailwind', 'TypeScript'],
  ['Flutter', 'Dart'],
  ['NestJS', 'Spring Boot', 'Node.js', 'PostgreSQL', 'MySQL', 'Redis'],
  ['Docker', 'GitHub Actions', 'Firebase', 'Figma', 'Claude'],
];
