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
  /** Link-preview image; defaults to the 1200×630 site card. Square images get the small card. */
  image?: { url: string; alt: string; square?: boolean };
  /** schema.org data for this page (the @context is added). */
  jsonLd?: Record<string, unknown>;
  /** Keep this page out of search results (and the sitemap), e.g. an empty list. */
  noindex?: boolean;
}

const SITE_NAME = 'Martinien FOKOUE';
const DEFAULT_IMAGE = { url: '/og.png', alt: 'Martinien FOKOUE, ingénieur logiciel et développeur fullstack', square: false };
const absolute = (u: string) => (u.startsWith('http') ? u : SITE_URL + u);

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
  const url = SITE_URL + path;

  title.setTitle(`${o.title} — Martinien FOKOUE`);
  meta.updateTag({ name: 'description', content: o.description });
  meta.updateTag({ property: 'og:title', content: o.title });
  meta.updateTag({ property: 'og:description', content: o.description });
  meta.updateTag({ property: 'og:type', content: o.type ?? 'website' });
  meta.updateTag({ property: 'og:locale', content: 'fr_FR' });
  meta.updateTag({ property: 'og:site_name', content: SITE_NAME });

  const img = o.image ?? DEFAULT_IMAGE;
  const imgUrl = absolute(img.url);
  meta.updateTag({ property: 'og:image', content: imgUrl });
  meta.updateTag({ property: 'og:image:alt', content: img.alt });
  if (img.square) {
    meta.removeTag('property="og:image:width"');
    meta.removeTag('property="og:image:height"');
  } else {
    meta.updateTag({ property: 'og:image:width', content: '1200' });
    meta.updateTag({ property: 'og:image:height', content: '630' });
  }
  meta.updateTag({ name: 'twitter:card', content: img.square ? 'summary' : 'summary_large_image' });
  meta.updateTag({ name: 'twitter:creator', content: '@KingMartinien' });
  meta.updateTag({ name: 'twitter:title', content: o.title });
  meta.updateTag({ name: 'twitter:description', content: o.description });
  meta.updateTag({ name: 'twitter:image', content: imgUrl });
  meta.updateTag({ name: 'twitter:image:alt', content: img.alt });
  if (o.page === '404' || o.noindex) meta.updateTag({ name: 'robots', content: 'noindex' });
  else meta.removeTag('name="robots"');

  let canonical = doc.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  // A missing page has no address of its own: no canonical, no og:url.
  if (o.page === '404') {
    canonical?.remove();
    meta.removeTag('property="og:url"');
  } else {
    meta.updateTag({ property: 'og:url', content: url });
  }
  if (o.page !== '404' && !canonical) {
    canonical = doc.createElement('link');
    canonical.rel = 'canonical';
    doc.head.appendChild(canonical);
  }
  canonical?.setAttribute("href", url);

  doc.head.querySelector('script[type="application/ld+json"]')?.remove();
  if (o.jsonLd) {
    const ld = doc.createElement('script');
    ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({ '@context': 'https://schema.org', ...o.jsonLd });
    doc.head.appendChild(ld);
  }
}
