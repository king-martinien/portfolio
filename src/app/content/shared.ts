import { Experience, Project, Social, StackGroup } from './types';

// Language-independent data; fr.ts / en.ts add the translated text.

export const SOCIALS: Social[] = [
  { label: 'GitHub', url: 'https://github.com/king-martinien' },
  { label: 'LinkedIn', url: 'https://linkedin.com/in/martinien-fokoue' },
  { label: 'X', url: 'https://twitter.com/KingMartinien' },
];

export const EMAIL = 'martinienfokoue@gmail.com';

export type ProjectBase = Omit<Project, 'summary'>;

export const PROJECTS: ProjectBase[] = [
  { id: 'cameroon-pharmacies', name: 'Cameroon Pharmacies', initials: 'CP', category: 'produit', stack: ['angular', 'flutter', 'firebase'], url: 'https://github.com/king-martinien', isRepo: false, year: 2025, featured: true }, // TODO_CONTENU url
  { id: 'the-literary-review', name: 'The Literary Review', initials: 'LR', category: 'open-source', stack: ['angular', 'tailwind'], url: 'https://github.com/king-martinien/The-Literary-Review', isRepo: true, year: 2025, featured: true },
  { id: 'vision-assurance', name: 'Vision Assurance', initials: 'VA', category: 'client', stack: ['angular', 'tailwind'], url: 'https://github.com/king-martinien', isRepo: false, year: 2025, featured: true }, // TODO_CONTENU url
  { id: 'africa-express', name: 'Africa Express', initials: 'AE', category: 'client', stack: ['angular', 'node.js'], url: 'https://github.com/king-martinien', isRepo: false, year: 2025, featured: true }, // TODO_CONTENU url, stack
  { id: 'monitoring', name: 'Monitoring', initials: 'MO', category: 'produit', stack: ['angular', 'java', 'grafana'], url: 'https://github.com/king-martinien', isRepo: false, year: 2026, featured: true }, // TODO_CONTENU url, stack
  { id: 'kamer-procedures', name: 'Kamer Procédures', initials: 'KP', category: 'open-source', stack: ['.net maui', 'c#'], url: 'https://github.com/king-martinien/Kamer-procedures-.NET-MAUI', isRepo: true, year: 2025, featured: false, archive: true }, // TODO_CONTENU archive?
];

export type ExperienceBase = Omit<Experience, 'summary' | 'role'>;

export const EXPERIENCES: ExperienceBase[] = [
  { start: 2024, company: 'Freelance', kind: 'freelance', stack: ['angular', 'vue', 'flutter'], current: true }, // TODO_CONTENU
  { start: 2022, end: 2024, company: 'Entreprise X', kind: 'entreprise', stack: ['angular', 'java'] }, // TODO_CONTENU
  { start: 2021, end: 2022, company: 'Client Y', kind: 'mission', stack: ['angular'] }, // TODO_CONTENU
  { start: 2019, end: 2021, company: 'Indépendant', kind: 'freelance', stack: ['html', 'css', 'javascript'] }, // TODO_CONTENU
];

export const STACK_ITEMS: StackGroup['items'][] = [
  ['Angular', 'Vue', 'Tailwind', 'GSAP', 'TypeScript'],
  ['Flutter', 'Dart'],
  ['Node.js', 'Java', 'MySQL', 'Redis'],
  ['Docker', 'GitHub Actions', 'Firebase'],
];

export const SETUP_ITEMS = {
  workstation: [
    { name: 'MacBook Pro', url: 'https://www.apple.com/macbook-pro/' }, // TODO_CONTENU
    { name: 'Écran 27"', url: 'https://www.dell.com' }, // TODO_CONTENU
  ],
  dev: [
    { name: 'WebStorm', url: 'https://www.jetbrains.com/webstorm/' }, // TODO_CONTENU
    { name: 'VS Code', url: 'https://code.visualstudio.com' }, // TODO_CONTENU
    { name: 'Claude Code', url: 'https://claude.com/claude-code' }, // TODO_CONTENU
    { name: 'Docker', url: 'https://www.docker.com' },
  ],
  design: [
    { name: 'Figma', url: 'https://www.figma.com' }, // TODO_CONTENU
    { name: 'GSAP', url: 'https://gsap.com' },
  ],
};
