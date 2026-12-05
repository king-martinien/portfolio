import { EMAIL, EXPERIENCES, PROJECTS, SETUP_ITEMS, SOCIALS, STACK_ITEMS } from './shared';
import { SiteContent } from './types';

const SUMMARIES: Record<string, string> = {
  'cameroon-pharmacies': 'Trouver la pharmacie de garde la plus proche, sur web et mobile.',
  'the-literary-review': 'Magazine littéraire : interviews, articles et une lecture soignée.',
  'vision-assurance': "Site institutionnel d'une compagnie d'assurance.", // TODO_CONTENU
  'africa-express': "Plateforme web d'une entreprise de logistique.", // TODO_CONTENU
  monitoring: 'Supervision de services : disponibilité, alertes et tableaux de bord.', // TODO_CONTENU
  'kamer-procedures': 'Les démarches administratives camerounaises dans une appli mobile.',
};

const ROLES = ['Lead front-end pour des PME et des associations', 'Développeur fullstack', 'Intégration Angular', 'Sites vitrines']; // TODO_CONTENU
const EXP_SUMMARIES = [
  'Conception et développement de sites et applications web pour des clients au Cameroun.', // TODO_CONTENU
  "Développement d'applications métier Angular / Java.", // TODO_CONTENU
  "Intégration d'interfaces Angular à partir de maquettes.", // TODO_CONTENU
  'Premiers sites vitrines pour des petites entreprises.', // TODO_CONTENU
];

export const FR: SiteContent = {
  lang: 'fr',
  profile: {
    name: 'Martinien Fokoue',
    greeting: "Salut, moi c'est Martinien.",
    headlineLead: 'Je construis des produits',
    headlineHighlight: 'web & mobile',
    headlineTail: 'depuis Douala.',
    intro: "Angular, Vue et Flutter côté interface ; Node et Java derrière. Des sites clients aux applis métier, du design au déploiement.",
    email: EMAIL,
    cvUrl: '/cv-martinien-fokoue.pdf', // TODO_CONTENU fichier PDF
    location: 'Douala, Cameroun',
  },
  socials: SOCIALS,
  stats: [
    { value: 40, suffix: '+', label: 'projets livrés' }, // TODO_CONTENU
    { value: 6, suffix: ' ans', label: "d'expérience" }, // TODO_CONTENU
    { value: 15, suffix: '+', label: 'clients & associations' }, // TODO_CONTENU
    { value: 3, label: 'plateformes : web, mobile, API' },
  ],
  projects: PROJECTS.map((p) => ({ ...p, summary: SUMMARIES[p.id] })),
  experiences: EXPERIENCES.map((e, i) => ({ ...e, role: ROLES[i], summary: EXP_SUMMARIES[i] })),
  stack: ['Front', 'Mobile', 'Back', 'Ops'].map((label, i) => ({ label, items: STACK_ITEMS[i] })),
  setup: [
    { label: 'Poste de travail', items: SETUP_ITEMS.workstation.map((i) => ({ ...i, usage: 'Mon outil de tous les jours.' })) }, // TODO_CONTENU
    { label: 'Développement', items: SETUP_ITEMS.dev.map((i) => ({ ...i, usage: 'Pour coder, tester et déployer.' })) }, // TODO_CONTENU
    { label: 'Design & animation', items: SETUP_ITEMS.design.map((i) => ({ ...i, usage: 'Maquettes et animations.' })) }, // TODO_CONTENU
  ],
  ui: {
    nav: { projects: 'projets', experience: 'parcours', blog: 'blog', setup: 'setup' },
    contact: 'Me contacter',
    downloadCv: 'Télécharger le CV',
    kickers: { projects: '01 / réalisations', experience: '02 / parcours', stack: '03 / stack', blog: '04 / articles' },
    projectsTitle: "Ce que j'ai construit",
    projectsCmd: '$ ls ~/projets --tri=récent',
    experienceTitle: "Là où j'ai codé",
    seeAll: 'tout voir',
    filters: { all: 'tout', client: 'client', produit: 'produit', 'open-source': 'open source' },
    kinds: { entreprise: 'Entreprise', mission: 'Mission', freelance: 'Freelance' },
    footerCta: 'Un projet en tête ?',
    footerCtaHighlight: 'Parlons-en.',
    minRead: 'min',
    noPosts: 'Aucun article pour le moment.',
    notFound: "Cette page n'existe pas.",
    backHome: "Retour à l'accueil",
    setupTitle: 'Mon setup',
    blogTitle: 'Articles',
    experiencePageTitle: 'Mon parcours',
    projectsPageTitle: "Ce que j'ai construit",
    since: 'depuis',
    menu: 'Menu',
  },
};
