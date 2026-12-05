import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { buildPosts } from './build-posts.mjs';

function dirWith(files) {
  const dir = mkdtempSync(join(tmpdir(), 'posts-'));
  for (const [name, body] of Object.entries(files)) writeFileSync(join(dir, name), body);
  return dir;
}
const post = (fm, body = 'Hello') => `---\n${fm}\n---\n${body}\n`;

test('slug strips the date prefix', async () => {
  const [p] = await buildPosts(dirWith({ '2026-01-02-mon-article.md': post('title: T\ndate: 2026-01-02\nsummary: S\nlang: fr') }), { includeDrafts: false });
  assert.equal(p.slug, 'mon-article');
});

test('reading time is ceil(words / 200), at least 1', async () => {
  const words = Array(401).fill('mot').join(' ');
  const [p] = await buildPosts(dirWith({ '2026-01-02-a.md': post('title: T\ndate: 2026-01-02\nsummary: S\nlang: fr', words) }), { includeDrafts: false });
  assert.equal(p.readingMinutes, 3);
});

test('posts are sorted newest first', async () => {
  const fm = (d) => post(`title: T\ndate: ${d}\nsummary: S\nlang: fr`);
  const posts = await buildPosts(dirWith({ '2026-01-01-old.md': fm('2026-01-01'), '2026-03-01-new.md': fm('2026-03-01') }), { includeDrafts: false });
  assert.deepEqual(posts.map((p) => p.slug), ['new', 'old']);
});

test('drafts are excluded unless asked for', async () => {
  const dir = dirWith({ '2026-01-02-d.md': post('title: T\ndate: 2026-01-02\nsummary: S\nlang: fr\ndraft: true') });
  assert.equal((await buildPosts(dir, { includeDrafts: false })).length, 0);
  assert.equal((await buildPosts(dir, { includeDrafts: true })).length, 1);
});

test('a missing lang fails with the file name', async () => {
  const dir = dirWith({ '2026-01-02-bad.md': post('title: T\ndate: 2026-01-02\nsummary: S') });
  await assert.rejects(buildPosts(dir, { includeDrafts: false }), /2026-01-02-bad\.md/);
});

test('code fences are highlighted at build time', async () => {
  const body = '```ts\nconst a = 1;\n```';
  const [p] = await buildPosts(dirWith({ '2026-01-02-c.md': post('title: T\ndate: 2026-01-02\nsummary: S\nlang: fr', body) }), { includeDrafts: false });
  assert.match(p.html, /<pre class="shiki/);
});
