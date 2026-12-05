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
