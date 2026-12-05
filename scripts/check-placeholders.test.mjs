import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { findPlaceholders } from './check-placeholders.mjs';

test('reports file and line of each TODO_CONTENU', () => {
  const dir = mkdtempSync(join(tmpdir(), 'c-'));
  writeFileSync(join(dir, 'a.ts'), 'x\ny\nconst z = 1; // TODO_CONTENU\n');
  assert.deepEqual(findPlaceholders([dir]), [{ file: join(dir, 'a.ts'), line: 3 }]);
});

test('a clean folder has no placeholders', () => {
  const dir = mkdtempSync(join(tmpdir(), 'c-'));
  writeFileSync(join(dir, 'a.md'), 'propre\n');
  assert.deepEqual(findPlaceholders([dir]), []);
});
