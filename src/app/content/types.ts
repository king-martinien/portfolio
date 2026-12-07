// FR only for now; adding EN = widen this type, add en.ts and the /en routes.
export type Lang = 'fr';
export type PageKey = 'home' | 'projects' | 'experience' | 'blog';
export type ProjectCategory = 'client' | 'produit' | 'open-source';

export interface Project {
  id: string;
  name: string;
  initials: string;
  logo?: string;
  screenshot?: string;
  category: ProjectCategory;
  summary: string;
  stack: string[];
  /** Live site and/or source code; at least one is set. */
  site?: string;
  /** Second site for professionals (e.g. pro.braidsbook.com). */
  proSite?: string;
  repo?: string;
  /** Store listings, when the app is published. */
  playStore?: string;
  appStore?: string;
  platform: string;
  /** Context paragraphs shown on the detail page. */
  about: string[];
  features: string[];
  year: number;
  featured: boolean;
  archive?: boolean;
  /** His part when it is not the whole project, e.g. « Co-fondateur ». */
  role?: string;
  /** Still in development: flagged « en cours ». */
  wip?: boolean;
}

export interface Experience {
  start: number;
  end?: number;
  company: string;
  role: string;
  kind: 'entreprise' | 'mission' | 'freelance';
  summary: string;
  stack: string[];
  current?: boolean;
  logo?: string;
}

export interface Education {
  logo?: string;
  start?: number;
  end?: number;
  school: string;
  degree: string;
  /** Spécialité, e.g. « Génie logiciel ». */
  field?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: number;
  /** Page publique de vérification. */
  url: string;
  logo?: string;
}

export interface Stat {
  value: number;
  suffix?: string;
  label: string;
}

export interface StackGroup {
  label: string;
  items: string[];
}

export interface Social {
  label: 'GitHub' | 'LinkedIn' | 'X';
  url: string;
}

export interface Post {
  slug: string;
  lang: Lang;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  readingMinutes: number;
  html: string;
}

export interface UiStrings {
  nav: Record<Exclude<PageKey, 'home'>, string>;
  contact: string;
  downloadCv: string;
  kickers: { projects: string; experience: string; stack: string; blog: string };
  projectsTitle: string;
  projectsCmd: string;
  experienceTitle: string;
  seeAll: string;
  filters: Record<'all' | ProjectCategory, string>;
  kinds: Record<Experience['kind'], string>;
  footerCta: string;
  footerCtaHighlight: string;
  footerCtaText: string;
  minRead: string;
  noPosts: string;
  notFound: string;
  backHome: string;
  blogTitle: string;
  experiencePageTitle: string;
  educationTitle: string;
  certificationsTitle: string;
  projectsPageTitle: string;
  projectsIntro: string;
  experienceIntro: string;
  experienceCount: string;
  allKinds: string;
  since: string;
  seeFullPath: string;
  findMe: string;
  explore: string;
  photoAlt: string;
  followOn: string;
  projectDetail: { back: string; about: string; features: string; stack: string; infos: string; platform: string; year: string; category: string; visit: string;
      proSite: string; code: string };
  menu: string;
}

export interface SiteContent {
  lang: Lang;
  profile: {
    name: string;
    /** h1 = before + name (highlighted) + after. */
    headline: { before: string; after: string };
    /** First-person paragraphs under the h1. */
    intro: string[];
    email: string;
    /** Shown only once the PDF exists in public/. */
    cvUrl?: string;
    avatar?: string;
    location: string;
  };
  socials: Social[];
  stats: Stat[];
  projects: Project[];
  experiences: Experience[];
  education: Education[];
  certifications: Certification[];
  stack: StackGroup[];
  ui: UiStrings;
}
