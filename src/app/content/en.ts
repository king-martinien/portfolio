import { EMAIL, EXPERIENCES, PROJECTS, SETUP_ITEMS, SOCIALS, STACK_ITEMS } from './shared';
import { SiteContent } from './types';

const SUMMARIES: Record<string, string> = {
  'cameroon-pharmacies': 'Find the nearest on-duty pharmacy, on web and mobile.',
  'the-literary-review': 'A literary magazine: interviews, articles and a careful reading experience.',
  'vision-assurance': 'Corporate website for an insurance company.', // TODO_CONTENU
  'africa-express': 'Web platform for a logistics company.', // TODO_CONTENU
  monitoring: 'Service monitoring: uptime, alerts and dashboards.', // TODO_CONTENU
  'kamer-procedures': 'Cameroonian administrative procedures in a mobile app.',
};

const ROLES = ['Front-end lead for SMEs and non-profits', 'Fullstack developer', 'Angular integration', 'Showcase websites']; // TODO_CONTENU
const EXP_SUMMARIES = [
  'Designing and building websites and web apps for clients in Cameroon.', // TODO_CONTENU
  'Building Angular / Java business applications.', // TODO_CONTENU
  'Implementing Angular interfaces from design mockups.', // TODO_CONTENU
  'First showcase websites for small businesses.', // TODO_CONTENU
];

export const EN: SiteContent = {
  lang: 'en',
  profile: {
    name: 'Martinien Fokoue',
    greeting: "Hi, I'm Martinien.",
    headlineLead: 'I build',
    headlineHighlight: 'web & mobile products',
    headlineTail: 'from Douala.',
    intro: 'Angular, Vue and Flutter on the front; Node and Java behind. From client websites to business apps, from design to deployment.',
    email: EMAIL,
    cvUrl: '/cv-martinien-fokoue.pdf', // TODO_CONTENU PDF file
    location: 'Douala, Cameroon',
  },
  socials: SOCIALS,
  stats: [
    { value: 40, suffix: '+', label: 'projects shipped' }, // TODO_CONTENU
    { value: 6, suffix: ' yrs', label: 'of experience' }, // TODO_CONTENU
    { value: 15, suffix: '+', label: 'clients & non-profits' }, // TODO_CONTENU
    { value: 3, label: 'platforms: web, mobile, API' },
  ],
  projects: PROJECTS.map((p) => ({ ...p, summary: SUMMARIES[p.id] })),
  experiences: EXPERIENCES.map((e, i) => ({
    ...e,
    company: e.company === 'Indépendant' ? 'Independent' : e.company,
    role: ROLES[i],
    summary: EXP_SUMMARIES[i],
  })),
  stack: ['Front', 'Mobile', 'Back', 'Ops'].map((label, i) => ({ label, items: STACK_ITEMS[i] })),
  setup: [
    { label: 'Workstation', items: SETUP_ITEMS.workstation.map((i) => ({ ...i, usage: 'My everyday tool.' })) }, // TODO_CONTENU
    { label: 'Development', items: SETUP_ITEMS.dev.map((i) => ({ ...i, usage: 'To code, test and ship.' })) }, // TODO_CONTENU
    { label: 'Design & motion', items: SETUP_ITEMS.design.map((i) => ({ ...i, usage: 'Mockups and animations.' })) }, // TODO_CONTENU
  ],
  ui: {
    nav: { projects: 'projects', experience: 'experience', blog: 'blog', setup: 'setup' },
    contact: 'Get in touch',
    downloadCv: 'Download my CV',
    kickers: { projects: '01 / work', experience: '02 / experience', stack: '03 / stack', blog: '04 / writing' },
    projectsTitle: "What I've built",
    projectsCmd: '$ ls ~/projects --sort=recent',
    experienceTitle: "Where I've shipped code",
    seeAll: 'see all',
    filters: { all: 'all', client: 'client', produit: 'product', 'open-source': 'open source' },
    kinds: { entreprise: 'Company', mission: 'Contract', freelance: 'Freelance' },
    footerCta: 'Got a project in mind?',
    footerCtaHighlight: "Let's talk.",
    minRead: 'min',
    noPosts: 'No articles yet.',
    notFound: "This page doesn't exist.",
    backHome: 'Back home',
    setupTitle: 'My setup',
    blogTitle: 'Writing',
    experiencePageTitle: 'Experience',
    projectsPageTitle: "What I've built",
    since: 'since',
    menu: 'Menu',
  },
};
