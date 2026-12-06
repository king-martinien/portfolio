// npm run og: screenshots each prerendered /og-card/<id> page into public/og/<id>.png (1200×630).
// Run it after changing a project's name, summary, logo or stack, then commit the PNGs.
import { execFileSync, spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { createServer } from 'node:http';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist/portfolio/browser');
const out = join(root, 'public/og');
const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg' };

execFileSync('npx', ['ng', 'build'], { cwd: root, stdio: 'inherit' });

const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let file = join(dist, path);
  if (!extname(file)) file = join(file, 'index.html');
  if (!file.startsWith(dist) || !existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' }).end(readFileSync(file));
}).listen(0);
const port = server.address().port;

mkdirSync(out, { recursive: true });
// Own throwaway profile: otherwise headless Chrome attaches to the user's open Chrome and never returns.
const profile = mkdtempSync(join(tmpdir(), 'og-chrome-'));
// Chrome writes the screenshot but on macOS never exits: wait for the file, then stop it.
async function shoot(id) {
  const file = join(out, id + '.png');
  rmSync(file, { force: true });
  const chrome = spawn(CHROME, [
    '--headless', `--user-data-dir=${profile}`, '--no-first-run', '--hide-scrollbars', '--force-device-scale-factor=1',
    '--window-size=1200,630', `--screenshot=${file}`, `http://localhost:${port}/og-card/${id}/`,
  ], { stdio: 'ignore' });
  try {
    for (let waited = 0; !(existsSync(file) && statSync(file).size > 0); waited += 250) {
      if (waited > 60_000) throw new Error(`og: ${id} timed out`);
      await new Promise((r) => setTimeout(r, 250));
    }
    await new Promise((r) => setTimeout(r, 500)); // let the write finish
  } finally {
    chrome.kill();
  }
  console.log(`og: ${id}.png`);
}
for (const id of readdirSync(join(dist, 'og-card'))) await shoot(id);
server.close();
rmSync(profile, { recursive: true, force: true });
