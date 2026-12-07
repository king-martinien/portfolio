import { EMAIL, EXPERIENCES, PROJECTS, SOCIALS, STACK_ITEMS } from './shared';
import { SiteContent } from './types';

const SUMMARIES: Record<string, string> = {
  yesdrives: "Auto-école numérique : cours de code en vidéo, préparation à l'examen et leçons de conduite avec des moniteurs proches.",
  'yesdrives-pro': "L'application des moniteurs YesDrives : vérification du dossier, demandes d'élèves proches, créneaux et suivi des séances.",
  zowia: 'Trouver la structure de santé ouverte près de soi, maintenant : app mobile, site public et back-office.',
  braidsbook: "Marketplace qui met en relation clientes et coiffeuses : découverte sur carte, réservation, messagerie et boutique.",
  idieze: 'Petites annonces : ouvrir sa boutique, vendre et acheter près de chez soi.',
  'sos-enfants-disparus': 'Plateforme de signalement et de recherche des enfants disparus : app mobile, site public et back-office.',
  'africa-express': "Presse numérique : articles, kiosque de journaux et de magazines, abonnements payés par mobile money avec MyCoolPay.",
  mawanda: "Plateforme de pilotage des programmes d'incubation et d'accélération de startups.",
};

// shortcut: about/features are placeholders written from the repos, replace with the real story of each project.
const DETAILS: Record<string, { about: string[]; features: string[] }> = {
  yesdrives: {
    about: [
      "YesDrives est une auto-école numérique : l'élève apprend le code avec des cours en vidéo, se prépare à l'examen du permis, puis réserve ses leçons de conduite avec un moniteur indépendant proche de lui.",
      "J'ai conçu et développé l'application mobile Flutter, publiée sur Google Play et l'App Store, l'API NestJS avec PostgreSQL et le dashboard d'administration Angular. Les paiements passent par Orange Money et MTN MoMo.",
    ],
    features: ["Cours de code en vidéo", "Préparation à l'examen du permis", "Recherche de moniteurs autour de soi", "Début de séance par code QR", "Révision des notions à revoir et classement des élèves", "Forfaits et paiement Orange Money / MTN MoMo", "Back-office : cours, examens, moniteurs, transactions"],
  },

  'yesdrives-pro': {
    about: [
      "YesDrives Pro est l'application des moniteurs de conduite indépendants qui travaillent avec YesDrives.",
      "Le moniteur fait vérifier son dossier, se rend disponible, reçoit les demandes des élèves proches et démarre chaque séance en scannant le code QR de l'élève. L'application partage l'API NestJS de YesDrives.",
    ],
    features: ["Vérification du dossier : permis, CNI, assurance", "Demandes des élèves à proximité", "Statut disponible ou indisponible", "Gestion des créneaux de conduite", "Démarrage de séance par scan QR", "Suivi des élèves et de leur progression", "Portefeuille et historique des gains"],
  },

  zowia: {
    about: [
      "Zowia répond à une question simple et parfois vitale : quelle structure de santé est ouverte près de moi, maintenant ? Je l'ai fondé et j'en porte toute la partie technique.",
      "L'application mobile est en Flutter, l'API en NestJS avec PostgreSQL / PostGIS pour la recherche géolocalisée. Le site public zowia.cm, en français et en anglais, et le back-office de l'équipe sont en Angular.",
    ],
    features: ["Carte des structures de santé ouvertes autour de soi", "Gardes et onglet urgences", "Favoris consultables hors ligne", "Avis et signalement d'erreurs", "Espace pro : fiche et horaires de l'établissement", "Site public avec annuaire, en français et en anglais", "Back-office de validation pour l'équipe"],
  },

  braidsbook: {
    about: [
      "BraidsBook met en relation les clientes avec des coiffeuses et des salons de tresses, chacun avec son espace : la cliente découvre et réserve, la coiffeuse gère son activité.",
      "La plateforme a deux sites web, braidsbook.com pour les clientes et pro.braidsbook.com pour les coiffeuses et les salons, plus des applications mobiles sur Google Play et l'App Store.",
      "Chez L.SAHA TECH, au sein d'une équipe distribuée, j'ai travaillé sur la partie web : les deux sites en Angular (avec rendu serveur) et le dashboard d'administration.",
    ],
    features: ["Découverte des coiffeuses sur la carte", "Réservation et gestion des créneaux", "Messagerie entre cliente et coiffeuse", "Boutique de produits capillaires", "Abonnements et tableau de bord pro", "Avis, catalogue de coiffures et parrainage"],
  },

  idieze: {
    about: [
      'iDieze est une application mobile de petites annonces : chacun ouvre sa boutique, publie ses articles et discute directement avec les acheteurs.',
      "L'application est construite en Flutter sur Firebase (authentification, Firestore, notifications), avec une version web en Angular. Elle propose la mise en avant payante des annonces et un programme de parrainage.",
    ],
    features: ['Boutiques et annonces', 'Messagerie entre acheteurs et vendeurs', 'Mise en avant (boost) des annonces', 'Recherche par position sur la carte', 'Notifications push', 'Parrainage'],
  },
  'sos-enfants-disparus': {
    about: [
      "SOS Enfants Disparus permet de signaler la disparition d'un enfant, de diffuser l'alerte et de coordonner les recherches. J'en suis co-fondateur ; le projet est en cours de développement.",
      "Il réunit une application mobile Flutter, un site public et un back-office Angular, une API NestJS et des traitements en tâche de fond, le tout en français et en anglais.",
    ],
    features: ["Déclaration guidée d'une disparition, avec photos", "Choix du commissariat et procédure police", "Alertes publiques faciles à partager", "Modération des déclarations par l'équipe", "Diffusion des alertes par notification", "Site public en français et en anglais"],
  },

  'africa-express': {
    about: [
      "Africa Express est une plateforme de presse numérique : articles par catégorie, kiosque de journaux et de magazines en PDF, et contenus réservés aux abonnés.",
      "J'ai développé le front Angular et l'API NestJS avec PostgreSQL, en remote pour une équipe de Yaoundé, ainsi que le back-office de la rédaction et l'intégration du paiement mobile MyCoolPay.",
    ],
    features: ["Articles par catégorie", "Kiosque de journaux et magazines en PDF", "Abonnements payés par mobile money (MyCoolPay)", "Compte lecteur avec vérification de l'e-mail", "Back-office : contenus, offres, paiements, médias", "Tableau de bord et statistiques"],
  },

  mawanda: {
    about: [
      "Mawanda 360 aide une structure d'accompagnement à piloter ses programmes d'incubation et d'accélération : candidatures, suivi des startups et indicateurs.", // TODO_CONTENU
      "La console est en Next.js, l'API en NestJS avec PostgreSQL ; le tout tourne en conteneurs Docker sur mon VPS.",
    ],
    features: ['Collecte des candidatures', 'Espace de suivi des startups', 'Indicateurs et exports', 'Administration des accès'], // TODO_CONTENU
  },



};

const ROLES = ['Développeur fullstack', 'Développeur frontend', 'Développeur frontend & mobile (temps partiel)', 'Développeur fullstack', 'Développeur fullstack', 'Développeur frontend'];
const EXP_SUMMARIES = [
  "Toute la partie technique de YesDrives, une auto-école numérique : l'app élève et l'app moniteur YesDrives Pro, publiées sur Google Play et l'App Store, l'API et le dashboard d'administration.",
  "La partie web de BraidsBook : le site des clientes, l'espace pro des coiffeuses et des salons, et le dashboard d'administration. En remote avec une équipe distribuée basée au Canada.",
  "Développement et maintenance d'interfaces web et d'applications mobiles sur les projets clients de l'agence, à temps partiel et en remote.",
  "Le site vitrine de l'agence, aa-digitaltech.com, développé en Angular avec une API NestJS.",
  "La plateforme d'articles et le magazine en ligne Africa Express, avec le paiement mobile MyCoolPay. En remote, pour une équipe de Yaoundé.",
  "Toute l'interface du site de l'entreprise, sous Angular.",
];

export const FR: SiteContent = {
  lang: 'fr',
  profile: {
    name: 'Martinien FOKOUE',
    headline: { before: 'Je suis ', after: ', ingénieur logiciel et développeur fullstack.' },
    // {Tech} renders as an inline chip with its logo.
    intro: [
      'Ingénieur logiciel spécialisé dans les applications web et mobiles, basé à Douala, au Cameroun.',
      "Diplômé d'un master professionnel en génie logiciel de Polytechnique de Douala, je développe des interfaces {Angular} et {Vue}, des applications {Flutter} et des API {NestJS} et {Spring Boot}.",
    ],
    email: EMAIL,
    cvUrl: '/cv-martinien-fokoue.pdf',
    avatar: '/me.webp', // TODO_CONTENU : photo plus grande / en situation
    location: 'Douala, Cameroun',
  },
  socials: SOCIALS,
  stats: [
    { value: 40, suffix: '+', label: 'projets livrés' }, // TODO_CONTENU
    { value: 4, suffix: ' ans', label: "d'expérience" },
    { value: 15, suffix: '+', label: 'clients & associations' }, // TODO_CONTENU
    { value: 3, label: 'plateformes : web, mobile, API' },
  ],
  projects: PROJECTS.map((p) => ({ ...p, summary: SUMMARIES[p.id], ...DETAILS[p.id] })),
  experiences: EXPERIENCES.map((e, i) => ({ ...e, role: ROLES[i], summary: EXP_SUMMARIES[i] })),
  education: [
    { school: 'Polytechnique de Douala (ENSPD)', degree: 'Master professionnel en Génie Logiciel', start: 2024, end: 2026, logo: '/schools/enspd.webp' },
    { school: 'IUT de Douala', degree: 'Licence technologique en Génie Logiciel', start: 2023, end: 2024, logo: '/schools/iut-douala.webp' },
    { school: 'IUT de Douala', degree: 'DUT en Génie Informatique', start: 2021, end: 2023, logo: '/schools/iut-douala.webp' },
  ],
  certifications: [
    { name: 'Certified Junior Angular Developer', issuer: 'Certificates.dev', year: 2024, url: 'https://certificates.dev/c/85b16703-07c1-4f13-82b9-144000fecb65', logo: '/certifications/angular-junior.svg' },
  ],
  stack: ['Front', 'Mobile', 'Back', 'Ops & outils'].map((label, i) => ({ label, items: STACK_ITEMS[i] })),
  ui: {
    nav: { projects: 'projets', experience: 'parcours', blog: 'blog' },
    contact: 'Me contacter',
    downloadCv: 'Télécharger le CV',
    kickers: { projects: '01 / réalisations', experience: '02 / parcours', stack: '03 / stack', blog: '04 / articles' },
    projectsTitle: 'Projets récents',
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
    experiencePageTitle: 'Expériences & formation',
    educationTitle: 'Formation',
    certificationsTitle: 'Certifications',
    projectsPageTitle: 'Mes réalisations',
    projectsIntro: "Applications mobiles, plateformes web et API : mes propres produits et des missions pour des clients au Cameroun et ailleurs. Ouvrez un projet pour voir à quoi il sert et avec quoi il est fait.",
    experienceIntro: "Depuis 2021, je développe des applications web et mobiles en entreprise et en freelance, le plus souvent en remote. Les postes en cours d'abord, puis les précédents, et ma formation en bas de page.",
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
      proSite: 'Espace pro',
      code: 'Voir le code',
    },
    menu: 'Menu',
  },
};
