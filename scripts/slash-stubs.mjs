// The stub forwards to the .html file itself, so it can never loop with the host's own slash handling.
// Addresses typed with a slash at the end (/ergebnisse/) forward to the page without it.
import { readdir, writeFile, mkdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
let n = 0;
const walk = async (dir, url) => {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (e.isDirectory()) { if (!['_astro', 'm', 'img', 'fonts', 'js', 'legacy'].includes(e.name) || url) await walk(join(dir, e.name), url + '/' + e.name); continue; }
    if (!e.name.endsWith('.html') || e.name === 'index.html' || e.name === '404.html') continue;
    const slug = e.name.slice(0, -5), target = `${url}/${slug}`, d = join(dir, slug), f = join(d, 'index.html');
    try { await stat(f); continue; } catch {}
    await mkdir(d, { recursive: true });
    await writeFile(f, `<!doctype html><title>Weiterleitung</title><meta http-equiv="refresh" content="0;url=${target}.html"><meta name="robots" content="noindex"><link rel="canonical" href="https://mangostudio.ai${target}"><a href="${target}.html">Weiter</a>`);
    n++;
  }
};
await walk('dist', '');
console.log('slash-stubs:', n);
