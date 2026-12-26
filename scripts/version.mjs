// Browsers keep pictures for a week. Every picture address therefore carries a short code of its content: a changed picture is a new address, so nobody sees the old one.
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const D = 'dist', seen = {}; let n = 0;
const code = (u) => seen[u] ??= fs.existsSync(D + u) ? crypto.createHash('sha1').update(fs.readFileSync(D + u)).digest('hex').slice(0, 6) : '';
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : /\.(html|css)$/.test(e.name) ? [path.join(d, e.name)] : []);
for (const f of walk(D)) { const h = fs.readFileSync(f, 'utf8');
  const o = h.replace(/((?:\s(?:src|srcset|href|poster|imagesrcset|data-[a-z-]+)="|url\(["']?|url\(&quot;|,\s*)(?:\/m\/))([\w./-]+\.(?:webp|svg|jpe?g|png|mp3|mp4))(?=["')\s,&])/g, (m, a, u) => { const c = code('/m/' + u); if (c) n++; return c ? `${a}${u}?v=${c}` : m; });
  if (o !== h) fs.writeFileSync(f, o); }
console.log('versioned pictures:', n);
