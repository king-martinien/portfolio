import { Lang, PageKey } from './types';

export const PATHS: Record<Lang, Record<PageKey, string>> = {
  fr: { home: '/', projects: '/projets', experience: '/parcours', blog: '/blog' },
};

export function postPath(lang: Lang, slug: string): string {
  return `${PATHS[lang].blog}/${slug}`;
}

export function projectPath(lang: Lang, id: string): string {
  return `${PATHS[lang].projects}/${id}`;
}
