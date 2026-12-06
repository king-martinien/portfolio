import { DOCUMENT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { injectSeo, SeoOptions } from './seo';


function head() {
  return TestBed.inject(DOCUMENT).head;
}

describe('injectSeo', () => {
  const apply = (o: SeoOptions) => TestBed.runInInjectionContext(() => injectSeo())(o);

  it('sets title, description, canonical and Open Graph', () => {
    apply({ page: 'projects', title: 'Projets', description: 'Desc' });
    expect(TestBed.inject(DOCUMENT).title).toBe('Projets — Martinien FOKOUE');
    expect(head().querySelector('meta[name="description"]')!.getAttribute('content')).toBe('Desc');
    expect(head().querySelector('link[rel="canonical"]')!.getAttribute('href')).toBe('https://martinienfokoue.me/projets');
    expect(head().querySelector('meta[property="og:url"]')!.getAttribute('content')).toBe('https://martinienfokoue.me/projets');
    expect(head().querySelector('meta[property="og:locale"]')!.getAttribute('content')).toBe('fr_FR');
  });

  it('keeps a single canonical when called twice', () => {
    apply({ page: 'home', title: 'A', description: 'a' });
    apply({ page: 'experience', title: 'B', description: 'b' });
    const links = head().querySelectorAll('link[rel="canonical"]');
    expect(links.length).toBe(1);
    expect(links[0].getAttribute('href')).toBe('https://martinienfokoue.me/parcours');
  });

  it('builds post canonicals from the slug', () => {
    apply({ page: 'blog', slug: 'mon-article', title: 'T', description: 'd', type: 'article' });
    expect(head().querySelector('link[rel="canonical"]')!.getAttribute('href')).toBe('https://martinienfokoue.me/blog/mon-article');
    expect(head().querySelector('meta[property="og:type"]')!.getAttribute('content')).toBe('article');
  });

  it('marks the 404 page noindex and removes it otherwise', () => {
    apply({ page: '404', title: '404', description: 'x' });
    expect(head().querySelector('meta[name="robots"]')!.getAttribute('content')).toBe('noindex');
    apply({ page: 'home', title: 'A', description: 'a' });
    expect(head().querySelector('meta[name="robots"]')).toBeNull();
  });
});

describe('injectSeo, crawl hygiene', () => {
  const apply = (o: SeoOptions) => TestBed.runInInjectionContext(() => injectSeo())(o);

  it('gives the home page the same URL as the sitemap, with its slash', () => {
    apply({ page: 'home', title: 'A', description: 'a' });
    expect(head().querySelector('link[rel="canonical"]')!.getAttribute('href')).toBe('https://martinienfokoue.me/');
    expect(head().querySelector('meta[property="og:url"]')!.getAttribute('content')).toBe('https://martinienfokoue.me/');
  });

  it('puts no canonical or og:url on the 404 page', () => {
    apply({ page: 'home', title: 'A', description: 'a' });
    apply({ page: '404', title: '404', description: 'x' });
    expect(head().querySelector('link[rel="canonical"]')).toBeNull();
    expect(head().querySelector('meta[property="og:url"]')).toBeNull();
  });

  it('can keep a thin page out of the index', () => {
    apply({ page: 'blog', title: 'Articles', description: 'd', noindex: true });
    expect(head().querySelector('meta[name="robots"]')!.getAttribute('content')).toBe('noindex');
  });
});

describe('injectSeo for project pages', () => {
  it('builds the canonical from the project id', () => {
    TestBed.runInInjectionContext(() => injectSeo())({ page: 'projects', projectId: 'zowia', title: 'Zowia', description: 'd' });
    expect(TestBed.inject(DOCUMENT).head.querySelector('link[rel="canonical"]')!.getAttribute('href')).toBe('https://martinienfokoue.me/projets/zowia');
  });
});

describe('injectSeo link previews', () => {
  const apply = (o: SeoOptions) => TestBed.runInInjectionContext(() => injectSeo())(o);
  const metaContent = (sel: string) => head().querySelector(sel)?.getAttribute('content');

  it('uses the site share image by default, as a large card', () => {
    apply({ page: 'home', title: 'A', description: 'a' });
    expect(metaContent('meta[property="og:image"]')).toBe('https://martinienfokoue.me/og.png');
    expect(metaContent('meta[property="og:image:width"]')).toBe('1200');
    expect(metaContent('meta[property="og:image:alt"]')).toBeTruthy();
    expect(metaContent('meta[property="og:site_name"]')).toBe('Martinien FOKOUE');
    expect(metaContent('meta[name="twitter:card"]')).toBe('summary_large_image');
    expect(metaContent('meta[name="twitter:image"]')).toBe('https://martinienfokoue.me/og.png');
    expect(metaContent('meta[name="twitter:creator"]')).toBe('@KingMartinien');
  });

  it('uses a square image as a small card (project logos)', () => {
    apply({ page: 'projects', projectId: 'zowia', title: 'Zowia', description: 'd', image: { url: '/projects/zowia.png', alt: 'Logo Zowia', square: true } });
    expect(metaContent('meta[property="og:image"]')).toBe('https://martinienfokoue.me/projects/zowia.png');
    expect(metaContent('meta[name="twitter:card"]')).toBe('summary');
    expect(head().querySelector('meta[property="og:image:width"]')).toBeNull();
  });

  it('writes one JSON-LD block, replaced on each page', () => {
    apply({ page: 'home', title: 'A', description: 'a', jsonLd: { '@type': 'Person', name: 'X' } });
    apply({ page: 'experience', title: 'B', description: 'b', jsonLd: { '@type': 'Person', name: 'Y' } });
    const blocks = head().querySelectorAll('script[type="application/ld+json"]');
    expect(blocks.length).toBe(1);
    expect(JSON.parse(blocks[0].textContent!)).toEqual({ '@context': 'https://schema.org', '@type': 'Person', name: 'Y' });
    apply({ page: 'blog', title: 'C', description: 'c' });
    expect(head().querySelectorAll('script[type="application/ld+json"]').length).toBe(0);
  });
});
