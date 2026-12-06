import { EMAIL, EXPERIENCES, PROJECTS, SOCIALS, STACK_ITEMS } from './shared';
import { SiteContent } from './types';

const SUMMARIES: Record<string, string> = {
  yesdrives: "L'application YesDrives, avec son back-office d'administration et son API.", // TODO_CONTENU
  'yesdrives-pro': "L'application dédiée aux professionnels de YesDrives.", // TODO_CONTENU
  zowia: 'Trouver la structure de santé ouverte près de soi, maintenant : app mobile, site public et back-office.',
  braidsbook: 'Trouver la coiffeuse qui vous correspond, et réserver.',
  idieze: 'Petites annonces : ouvrir sa boutique, vendre et acheter près de chez soi.',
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
    about: [
      "Zowia répond à une question simple et parfois vitale : quelle structure de santé est ouverte près de moi, maintenant ? C'est mon produit, conçu et développé de bout en bout.",
      "L'application mobile est en Flutter, l'API en NestJS avec PostgreSQL / PostGIS pour la recherche géolocalisée. Le site public zowia.cm, en français et en anglais, et le back-office de l'équipe sont en Angular.",
    ],
    features: ['Application Android et iOS', 'Recherche géolocalisée des structures ouvertes', 'Site public avec annuaire, en français et en anglais', "Back-office d'administration pour l'équipe", 'API NestJS et PostgreSQL / PostGIS'],
  },
  braidsbook: {
    about: ['BraidsBook aide à trouver la coiffeuse qui vous correspond : profils, réalisations et prise de rendez-vous.'], // TODO_CONTENU
    features: ['Recherche de coiffeuses', 'Profils et réalisations', 'Réservation en ligne'], // TODO_CONTENU
  },
  idieze: {
    about: [
      'iDieze est une application mobile de petites annonces : chacun ouvre sa boutique, publie ses articles et discute directement avec les acheteurs.',
      "Elle est construite en Flutter sur Firebase (authentification, Firestore, notifications) et propose la mise en avant payante des annonces et un programme de parrainage.",
    ],
    features: ['Boutiques et annonces', 'Messagerie entre acheteurs et vendeurs', 'Mise en avant (boost) des annonces', 'Recherche par position sur la carte', 'Notifications push', 'Parrainage'],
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

const ROLES = ['Ingénieur logiciel fullstack indépendant', 'Développeur fullstack', 'Développeur fullstack', 'Développeur web fullstack', 'Développeur fullstack'];
const EXP_SUMMARIES = [
  'Applications web, mobiles et API livrées de bout en bout pour des entreprises et des porteurs de projets au Cameroun : cadrage, développement, déploiement sur mes serveurs et suivi.',
  "L'app mobile, le back-office et l'API de YesDrives et YesDrives Pro, puis YESTRIS, une plateforme de collecte et de valorisation des déchets.",
  "Plateforme de candidature, d'admission et de suivi de scolarité : API NestJS, portail des candidats et console d'administration en Next.js.",
  'Les sites aa-digitaltech.com et aa-energy.cm avec leur API, et un portail captif Wi-Fi.',
  "Application web de gestion de contenu et d'abonnements, du front Angular à l'API NestJS.",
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
