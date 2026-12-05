import { EMAIL, EXPERIENCES, PROJECTS, SOCIALS, STACK_ITEMS } from './shared';
import { SiteContent } from './types';

const SUMMARIES: Record<string, string> = {
  yesdrives: "L'application YesDrives, avec son back-office d'administration et son API.", // TODO_CONTENU
  'yesdrives-pro': "L'application dédiée aux professionnels de YesDrives.", // TODO_CONTENU
  zowia: 'Application mobile géolocalisée, de l’API à l’app Android et iOS.', // TODO_CONTENU
  braidsbook: 'Trouver la coiffeuse qui vous correspond, et réserver.',
  idieze: 'Plateforme web iDieze.', // TODO_CONTENU
  'sos-enfants-disparus': 'Plateforme de signalement et de recherche des enfants disparus : app mobile, site public et back-office.',
  mawanda: "Plateforme de pilotage des programmes d'incubation et d'accélération de startups.",
  'cameroon-pharmacies': 'Trouver la pharmacie de garde la plus proche, sur web et mobile.',
  'the-literary-review': 'Magazine littéraire : interviews, articles et une lecture soignée.',
  'kamer-procedures': 'Les démarches administratives camerounaises dans une appli mobile.',
};

// shortcut: about/features are placeholders written from the repos, replace with the real story of each project.
const DETAILS: Record<string, { about: string[]; features: string[] }> = {
  yesdrives: {
    about: [
      'YesDrives regroupe une application mobile Flutter, un back-office Angular et une API NestJS, développés et déployés de bout en bout.', // TODO_CONTENU
    ],
    features: ['Application mobile Android et iOS', "Back-office d'administration", 'Codes promo et règles de remise', 'API NestJS déployée sur mon VPS'], // TODO_CONTENU
  },
  'yesdrives-pro': {
    about: ["La version de YesDrives pensée pour les professionnels."], // TODO_CONTENU
    features: ['Application mobile dédiée', 'Partage de la même API que YesDrives'], // TODO_CONTENU
  },
  zowia: {
    about: ['Zowia est une application mobile Flutter adossée à une API NestJS et une base PostgreSQL / PostGIS pour les données géolocalisées.'], // TODO_CONTENU
    features: ['Application Android et iOS', 'Recherche géolocalisée (PostGIS)', 'API NestJS'], // TODO_CONTENU
  },
  braidsbook: {
    about: ['BraidsBook aide à trouver la coiffeuse qui vous correspond : profils, réalisations et prise de rendez-vous.'], // TODO_CONTENU
    features: ['Recherche de coiffeuses', 'Profils et réalisations', 'Réservation en ligne'], // TODO_CONTENU
  },
  idieze: {
    about: ['Plateforme web développée pour iDieze.'], // TODO_CONTENU
    features: ['Site responsive', 'Version multilingue'], // TODO_CONTENU
  },
  'sos-enfants-disparus': {
    about: [
      "SOS Enfants Disparus permet de signaler la disparition d'un enfant, de diffuser l'alerte et de coordonner les recherches. J'en suis co-fondateur ; le projet est en cours de développement.",
      "Il réunit une application mobile Flutter, un site public et un back-office Angular, une API NestJS et des traitements en tâche de fond, le tout en français et en anglais.",
    ],
    features: ["Signalement d'une disparition", 'Diffusion des alertes', 'Back-office de suivi des dossiers', 'Application mobile Android et iOS'], // TODO_CONTENU
  },
  mawanda: {
    about: [
      "Mawanda 360 aide une structure d'accompagnement à piloter ses programmes d'incubation et d'accélération : candidatures, suivi des startups et indicateurs.", // TODO_CONTENU
      "La console est en Next.js, l'API en NestJS avec PostgreSQL ; le tout tourne en conteneurs Docker sur mon VPS.",
    ],
    features: ['Collecte des candidatures', 'Espace de suivi des startups', 'Indicateurs et exports', 'Administration des accès'], // TODO_CONTENU
  },
  'cameroon-pharmacies': {
    about: [
      'Au Cameroun, trouver une pharmacie de garde ouverte la nuit ou le week-end relève souvent du bouche-à-oreille. Cameroon Pharmacies centralise ces informations.', // TODO_CONTENU
      "L'application web est construite avec Angular, l'application mobile avec Flutter, et les données passent par Firebase.",
    ],
    features: ['Pharmacies les plus proches selon la position', 'Pharmacies de garde', 'Itinéraire et appel en un geste'], // TODO_CONTENU
  },
  'the-literary-review': {
    about: ["Un magazine littéraire en ligne pensé pour la lecture : interviews d'auteurs, articles de fond et une typographie soignée.", 'Le projet est open source, construit avec Angular et Tailwind CSS.'],
    features: ['Interviews et articles de fond', 'Mise en page centrée sur la lecture', 'Code source ouvert'],
  },
  'kamer-procedures': {
    about: ['Les démarches administratives camerounaises (pièces, coûts, délais) regroupées dans une application mobile .NET MAUI.'],
    features: ['Fiches démarche détaillées', 'Liste des pièces à fournir'], // TODO_CONTENU
  },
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
    name: 'Martinien FOKOUE',
    headline: { before: 'Je suis ', after: ', ingénieur logiciel et développeur fullstack.' },
    // {Tech} renders as an inline chip with its logo.
    intro: [
      'Ingénieur logiciel spécialisé dans les applications web et mobiles, basé à Douala, au Cameroun.',
      "Diplômé d'un master professionnel de Polytechnique de Douala, je conçois des interfaces {Angular} et {Vue}, des applications {Flutter} et des API {NestJS} et {Java}.",
    ],
    email: EMAIL,
    // cvUrl: '/cv-martinien-fokoue.pdf', // TODO_CONTENU : déposer le PDF dans public/ puis décommenter
    avatar: '/me.jpg', // TODO_CONTENU : photo plus grande / en situation
    location: 'Douala, Cameroun',
  },
  socials: SOCIALS,
  stats: [
    { value: 40, suffix: '+', label: 'projets livrés' }, // TODO_CONTENU
    { value: 6, suffix: ' ans', label: "d'expérience" }, // TODO_CONTENU
    { value: 15, suffix: '+', label: 'clients & associations' }, // TODO_CONTENU
    { value: 3, label: 'plateformes : web, mobile, API' },
  ],
  projects: PROJECTS.map((p) => ({ ...p, summary: SUMMARIES[p.id], ...DETAILS[p.id] })),
  experiences: EXPERIENCES.map((e, i) => ({ ...e, role: ROLES[i], summary: EXP_SUMMARIES[i] })),
  education: [
    { school: 'Polytechnique de Douala (ENSPD)', degree: 'Master professionnel', logo: '/schools/enspd.png' }, // TODO_CONTENU : années, spécialité
    { school: 'IUT de Douala', degree: 'Licence professionnelle', logo: '/schools/iut-douala.png' }, // TODO_CONTENU : années, spécialité
    { school: 'IUT de Douala', degree: 'DUT', logo: '/schools/iut-douala.png' }, // TODO_CONTENU : années, spécialité
  ],
  stack: ['Front', 'Mobile', 'Back', 'Ops & outils'].map((label, i) => ({ label, items: STACK_ITEMS[i] })),
  ui: {
    nav: { projects: 'projets', experience: 'parcours', blog: 'blog' },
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
    footerCtaText: 'Freelance, poste ou simple échange : je réponds à chaque message.',
    minRead: 'min',
    noPosts: 'Aucun article pour le moment.',
    notFound: "Cette page n'existe pas.",
    backHome: "Retour à l'accueil",
    blogTitle: 'Articles',
    experiencePageTitle: 'Mon parcours',
    educationTitle: 'Formation',
    projectsPageTitle: "Ce que j'ai construit",
    projectsIntro: "Des produits que j'ai lancés, des applications livrées pour des clients et quelques projets open source. Chacun a sa page : le contexte, ce qu'il fait et la stack.",
    experienceIntro: "Freelance, entreprises et missions : les équipes et les projets qui m'ont appris à livrer, du premier site vitrine aux applications métier.",
    experienceCount: 'expériences',
    allKinds: 'tout',
    since: 'depuis',
    seeFullPath: 'Voir tout le parcours',
    findMe: 'Ailleurs sur le web',
    explore: 'Sur le site',
    photoAlt: 'Portrait de Martinien FOKOUE',
    followOn: 'Suivre sur',
    projectDetail: {
      back: 'Tous les projets',
      about: '# contexte',
      features: '# ce que ça fait',
      stack: '# stack',
      infos: '# infos',
      platform: 'Plateforme',
      year: 'Année',
      category: 'Type',
      visit: 'Voir le site',
      code: 'Voir le code',
    },
    menu: 'Menu',
  },
};
