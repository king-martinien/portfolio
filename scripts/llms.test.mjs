// llms.txt is hand-written: keep it in step with the projects list.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');

test('llms.txt lists every project page', () => {
  const llms = read('../public/llms.txt');
  const ids = [...read('../src/app/content/shared.ts').matchAll(/\{ id: '([^']+)'/g)].map((m) => m[1]);
  assert.ok(ids.length >= 5); // guards against the regex silently matching nothing
  for (const id of ids) assert.ok(llms.includes(`https://martinienfokoue.me/projets/${id}`), id);
});

test('llms.txt starts with the name as H1 and a summary quote', () => {
  const [h1, , quote] = read('../public/llms.txt').split('\n');
  assert.equal(h1, '# Martinien FOKOUE');
  assert.ok(quote.startsWith('> '));
});
