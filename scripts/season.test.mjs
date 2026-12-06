// The December garland is switched on before first paint by the inline script in index.html (html.xmas).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const html = readFileSync(new URL('../src/index.html', import.meta.url), 'utf8');
const script = html.match(/<script>(.*?)<\/script>/s)[1];

function classesOn(date) {
  const list = new Set();
  const RealDate = Date;
  class FakeDate extends RealDate { constructor(...a) { super(...(a.length ? a : [date])); } }
  runInNewContext(script, {
    Date: FakeDate,
    document: { documentElement: { classList: { add: (c) => list.add(c) } } },
    localStorage: { getItem: () => 'dark' },
    matchMedia: () => ({ matches: false }),
  });
  return list;
}

test('adds html.xmas in December only', () => {
  assert.ok(classesOn('2026-12-06T12:00:00').has('xmas'));
  assert.ok(!classesOn('2027-01-02T12:00:00').has('xmas'));
});

test('the stylesheet hides the garland unless html.xmas', () => {
  const css = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');
  assert.match(css, /html:not\(\.xmas\) \[data-garland\]\s*\{\s*display: none/);
});
