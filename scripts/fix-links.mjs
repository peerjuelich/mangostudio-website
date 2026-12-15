// Imported pages still link to a few addresses that no longer exist (old categories,
// removed services, glossary terms that were never published). This points each of those
// links at the closest page that does exist, so no visitor lands on a 404.
import { readdir, readFile, writeFile, stat } from 'node:fs/promises';
import { join } from 'node:path';

const exists = async (u) => {
  for (const p of [`dist${u}.html`, `dist${u}`]) { try { await stat(p); return true; } catch {} }
  return false;
};
const fallback = (u) => u.startsWith('/kategorie/') ? '/wissen' : u.startsWith('/glossar/') ? '/glossar'
  : u.startsWith('/wissen/') ? '/wissen' : u.startsWith('/ergebnisse/') ? '/ergebnisse' : '/leistungen';
const files = [];
const walk = async (dir) => { for (const e of await readdir(dir, { withFileTypes: true })) {
  const p = join(dir, e.name); if (e.isDirectory()) await walk(p); else if (e.name.endsWith('.html')) files.push(p); } };
await walk('dist');
const cache = new Map(); let fixed = 0;
for (const f of files) {
  const s = await readFile(f, 'utf8'); let out = s;
  for (const m of new Set([...s.matchAll(/href="(\/[a-zA-Z0-9/_-]+)"/g)].map((x) => x[1]))) {
    if (!cache.has(m)) cache.set(m, await exists(m));
    if (!cache.get(m)) { out = out.replaceAll(`href="${m}"`, `href="${fallback(m)}"`); fixed++; }
  }
  if (out !== s) await writeFile(f, out);
}
console.log('links repaired:', fixed);
