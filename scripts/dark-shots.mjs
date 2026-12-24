// Preview pictures of the demos have a dark twin (shot-angebot-dark.webp). Browsers in dark mode load that one, all others never see it.
import fs from 'node:fs'; import path from 'node:path';
const D = 'dist', walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? (/^(m|js|_astro|fonts)$/.test(e.name) ? [] : walk(path.join(d, e.name))) : e.name.endsWith('.html') ? [path.join(d, e.name)] : []);
let n = 0;
for (const f of walk(D)) { const h = fs.readFileSync(f, 'utf8'), o = h.replace(/(<picture[^>]*>\s*)?<img[^>]*src="\/m\/(shot-[a-z]+)(-en)?\.webp"[^>]*>/g, (m, a, k, e = '') => a || !fs.existsSync(`${D}/m/${k}-dark${e}.webp`) ? m : (n++, `<picture><source media="(prefers-color-scheme: dark)" srcset="/m/${k}-dark${e}.webp">${m}</picture>`)); if (o !== h) fs.writeFileSync(f, o); }
console.log(`dark previews: ${n}`);
