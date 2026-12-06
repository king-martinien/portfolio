import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { pagePaths } from './sitemap.mjs';

test('lists prerendered pages, root first, without /404', () => {
  const dir = mkdtempSync(join(tmpdir(), 'dist-'));
  for (const p of ['', 'projets', '404', 'blog/mon-article']) {
    mkdirSync(join(dir, p), { recursive: true });
    writeFileSync(join(dir, p, 'index.html'), '');
  }
  writeFileSync(join(dir, 'index.csr.html'), '');
  assert.deepEqual(pagePaths(dir), ['/', '/blog/mon-article', '/projets']);
});

test('leaves out pages marked noindex (empty blog, 404)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'dist-'));
  for (const p of ['', 'blog']) mkdirSync(join(dir, p), { recursive: true });
  writeFileSync(join(dir, 'index.html'), '<head></head>');
  writeFileSync(join(dir, 'blog', 'index.html'), '<head><meta name="robots" content="noindex"></head>');
  assert.deepEqual(pagePaths(dir), ['/']);
});

test('dates every URL', async () => {
  const { sitemapXml } = await import('./sitemap.mjs');
  const dir = mkdtempSync(join(tmpdir(), 'dist-'));
  writeFileSync(join(dir, 'index.html'), '');
  assert.match(sitemapXml(dir), /<url><loc>https:\/\/martinienfokoue\.me\/<\/loc><lastmod>\d{4}-\d{2}-\d{2}<\/lastmod><\/url>/);
});
