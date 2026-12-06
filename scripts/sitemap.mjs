// Writes dist/portfolio/browser/sitemap.xml from the prerendered pages (runs after build).
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = 'https://martinienfokoue.me';

export function pagePaths(dir) {
  const out = [];
  (function walk(d) {
    for (const name of readdirSync(d)) {
      const full = join(d, name);
      if (statSync(full).isDirectory()) walk(full);
      // noindex pages (404, an empty blog) have no business in the sitemap
      else if (name === 'index.html' && !/<meta name="robots" content="noindex/.test(readFileSync(full, 'utf8'))) out.push('/' + relative(dir, d).split(sep).join('/'));
    }
  })(dir);
  return out.map((p) => (p === '/' ? '/' : p.replace(/\/$/, ''))).filter((p) => p !== '/404').sort();
}

export function sitemapXml(dist) {
  const urls = pagePaths(dist).map((p) => {
    const day = statSync(join(dist, p, 'index.html')).mtime.toISOString().slice(0, 10);
    return `  <url><loc>${SITE}${p}</loc><lastmod>${day}</lastmod></url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dist = fileURLToPath(new URL('../dist/portfolio/browser', import.meta.url));
  writeFileSync(join(dist, 'sitemap.xml'), sitemapXml(dist));
  console.log(`sitemap: ${pagePaths(dist).length} urls`);
}
