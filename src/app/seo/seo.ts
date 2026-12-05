import { DOCUMENT, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { PATHS, postPath, projectPath } from '../content/paths';
import { PageKey } from '../content/types';

export const SITE_URL = 'https://martinienfokoue.me';

export interface SeoOptions {
  page: PageKey | '404';
  title: string;
  description: string;
  slug?: string;
  projectId?: string;
  type?: 'website' | 'article';
}

/** Call in an injection context; returns a setter usable later (e.g. in an effect). FR only for now: no hreflang. */
export function injectSeo(): (o: SeoOptions) => void {
  const doc = inject(DOCUMENT);
  const meta = inject(Meta);
  const title = inject(Title);
  return (o) => applySeo(doc, meta, title, o);
}

function applySeo(doc: Document, meta: Meta, title: Title, o: SeoOptions): void {
  const path =
    o.page === '404' ? '/404' : o.slug ? postPath('fr', o.slug) : o.projectId ? projectPath('fr', o.projectId) : PATHS.fr[o.page];
  const url = SITE_URL + (path === '/' ? '' : path);

  title.setTitle(`${o.title} — Martinien Fokoue`);
  meta.updateTag({ name: 'description', content: o.description });
  meta.updateTag({ property: 'og:title', content: o.title });
  meta.updateTag({ property: 'og:description', content: o.description });
  meta.updateTag({ property: 'og:type', content: o.type ?? 'website' });
  meta.updateTag({ property: 'og:url', content: url });
  meta.updateTag({ property: 'og:locale', content: 'fr_FR' });
  if (o.page === '404') meta.updateTag({ name: 'robots', content: 'noindex' });
  else meta.removeTag('name="robots"');

  let canonical = doc.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = doc.createElement('link');
    canonical.rel = 'canonical';
    doc.head.appendChild(canonical);
  }
  canonical.setAttribute("href", url);
}
