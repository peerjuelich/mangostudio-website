// Saves the header (menu) of the Webflow staging site so the coded site can use the same one.
import fs from 'node:fs';
const html = await (await fetch('https://jesuss-spectacular-site-4352b5.webflow.io/')).text();
const out = 'content/staging-header';
fs.mkdirSync(out, { recursive: true });
const a = html.indexOf('<header');
const b = html.indexOf('</header>', a) + '</header>'.length;
fs.writeFileSync(`${out}/header.html`, html.slice(a, b));
const scripts = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]).filter((s) => /ms-nav-toggle|ms-mega|ms-menu-toggle|ms-mm|__msInit/.test(s));
fs.writeFileSync(`${out}/header.js`, scripts.join('\n;\n'));
const foot = html.indexOf('<footer');
if (foot > 0) fs.writeFileSync(`${out}/footer.html`, html.slice(foot, html.indexOf('</footer>', foot) + 9));
console.log('header', b - a, 'scripts', scripts.length);

// The first screen (hero) of the staging Home, with the files it needs.
const m0 = html.indexOf('<main'); const m1 = html.indexOf('</main>', m0);
const main = html.slice(html.indexOf('>', m0) + 1, m1);
const starts = [...main.matchAll(/<(section|div)\b[^>]*>/g)];
// top-level children of <main>: walk the tags and keep depth-0 openers
let depth = 0; const tops = [];
for (const t of main.matchAll(/<(\/?)(section|div)\b[^>]*>/g)) {
  if (t[1]) depth--; else { if (depth === 0) tops.push(t.index); depth++; }
}
tops.push(main.length);
const parts = tops.slice(0, -1).map((s, i) => main.slice(s, tops[i + 1]));
fs.writeFileSync(`${out}/home-outline.txt`, parts.map((p, i) => `${i} ${p.length} ${p.slice(0, 160).replace(/\s+/g, ' ')}`).join('\n'));
parts.slice(0, 3).forEach((p, i) => fs.writeFileSync(`${out}/home-part-${i}.html`, p));
for (const u of ['https://mango-media.mangostudio.workers.dev/r25-stage-v1.css', 'https://mango-media.mangostudio.workers.dev/r25-stage-v1.js', 'https://mango-media.mangostudio.workers.dev/r25-swipe-v1.js', 'https://mango-media.mangostudio.workers.dev/r24-motion-v1.js']) {
  const r = await fetch(u); if (r.ok) fs.writeFileSync(`${out}/${u.split('/').pop()}`, await r.text());
}
