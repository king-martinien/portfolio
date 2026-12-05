// Lists every `TODO_CONTENU` (invented placeholder content) still in the content files; exits 1 if any.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export function findPlaceholders(dirs) {
  const hits = [];
  for (const dir of dirs) {
    for (const name of readdirSync(dir)) {
      const file = join(dir, name);
      if (statSync(file).isDirectory()) hits.push(...findPlaceholders([file]));
      else if (/\.(ts|md)$/.test(name))
        readFileSync(file, 'utf8')
          .split('\n')
          .forEach((l, i) => l.includes('TODO_CONTENU') && hits.push({ file, line: i + 1 }));
    }
  }
  return hits;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const hits = findPlaceholders([join(root, 'src/app/content'), join(root, 'content/posts')]);
  for (const h of hits) console.log(`${h.file.slice(root.length)}:${h.line}`);
  console.log(hits.length ? `${hits.length} contenu(s) provisoire(s) à remplacer.` : 'Aucun contenu provisoire.');
  process.exit(hits.length ? 1 : 0);
}
