// Every project page shares its own 1200×630 image (made by `npm run og`).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);

test('every project has a 1200×630 PNG preview in public/og', () => {
  const ids = [...readFileSync(new URL('src/app/content/shared.ts', root), 'utf8').matchAll(/\{ id: '([^']+)'/g)].map((m) => m[1]);
  assert.ok(ids.length >= 5);
  for (const id of ids) {
    const file = new URL(`public/og/${id}.png`, root);
    assert.ok(existsSync(file), `${id}: run npm run og`);
    const png = readFileSync(file);
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630], id);
  }
});
