// Every image path the content points to must exist in public/ (a typo would ship a broken logo).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const src = ['src/app/content/shared.ts', 'src/app/content/fr.ts'].map((f) => readFileSync(new URL(f, root), 'utf8')).join('\n');

test('every referenced image exists, with a PNG twin for link previews', () => {
  const paths = [...src.matchAll(/'(\/(?:projects|companies|schools)\/[^']+|\/me\.webp)'/g)].map((m) => m[1]);
  assert.ok(paths.length >= 8);
  for (const p of paths) {
    assert.ok(existsSync(new URL('public' + p, root)), p);
    if (p.startsWith('/projects/')) assert.ok(existsSync(new URL('public' + p.replace(/\.webp$/, '.png'), root)), p + ' png');
  }
});
