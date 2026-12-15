// Stylesheet keeps a stable name; a build stamp in the query makes browsers fetch the new one with the new HTML.
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
const v = Date.now().toString(36);
const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : []; });
let n = 0;
for (const f of walk('dist')) { const s = readFileSync(f, 'utf8'); const t = s.replace(/(\/_astro\/[\w.-]+\.css)(?=")/g, `$1?v=${v}`); if (t !== s) { writeFileSync(f, t); n++; } }
console.log(`css-version: ${n} pages, v=${v}`);
