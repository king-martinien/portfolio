// Writes dist/portfolio/browser/sitemap.xml from the prerendered pages (runs after build).
import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = 'https://martinienfokoue.me';

export function pagePaths(dir) {
  const out = [];
  (function walk(d) {
    for (const name of readdirSync(d)) {
      const full = join(d, name);
      if (statSync(full).isDirectory()) walk(full);
      else if (name === 'index.html') out.push('/' + relative(dir, d).split(sep).join('/'));
    }
  })(dir);
  return out.map((p) => (p === '/' ? '/' : p.replace(/\/$/, ''))).filter((p) => p !== '/404').sort();
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dist = fileURLToPath(new URL('../dist/portfolio/browser', import.meta.url));
  const urls = pagePaths(dist).map((p) => `  <url><loc>${SITE}${p === '/' ? '/' : p}</loc></url>`);
  writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
  console.log(`sitemap: ${urls.length} urls`);
}
