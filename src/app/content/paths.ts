import { Lang, PageKey } from './types';

export const PATHS: Record<Lang, Record<PageKey, string>> = {
  fr: { home: '/', projects: '/projets', experience: '/parcours', blog: '/blog', setup: '/setup' },
  en: { home: '/en', projects: '/en/projects', experience: '/en/experience', blog: '/en/blog', setup: '/en/setup' },
};

export function postPath(lang: Lang, slug: string): string {
  return `${PATHS[lang].blog}/${slug}`;
}
