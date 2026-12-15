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
