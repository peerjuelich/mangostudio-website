// Photographs in full sharpness. The pictures in public/m are small copies for working; the originals lie on Unsplash (free licence, see /bildnachweise).
// While the site is being built, the same crop is fetched from the original at twice the shown width (list: tools/bilder/fotos.json, [photo, x, y, width, height, out width, out height, mirrored]).
// Visitors never contact Unsplash. If a photo cannot be fetched, the small copy stays.
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
const D = 'dist', L = Object.entries(JSON.parse(fs.readFileSync('tools/bilder/fotos.json', 'utf8'))).filter(([n]) => fs.existsSync(`${D}/m/${n}`));
let sharp; try { sharp = createRequire(import.meta.url)('sharp'); } catch {}
const q = [...L], ok = [], t0 = Date.now(); let stop = false;
const one = async ([n, [id, x, y, w, h, W, H, flip]]) => {
  const u = `https://images.unsplash.com/photo-${id}?rect=${x},${y},${w},${h}&w=${W}&h=${H}&fit=crop&fm=webp&q=${W > 2000 ? 90 : 80}${flip ? '&flip=h' : ''}`;
  const r = await fetch(u, { signal: AbortSignal.timeout(20000) }); if (!r.ok || !/image\/webp/.test(r.headers.get('content-type') || '')) throw new Error('status ' + r.status);
  let b = Buffer.from(await r.arrayBuffer()); if (b.length < 8000) throw new Error('too small'); const src = b;
  // Full size, but never much heavier than 560 KB: the quality steps down until it fits
  if (sharp) { const max = W >= 1800 ? 560e3 : 190e3; for (const k of W >= 1800 ? [72, 66, 60, 54, 48] : [70, 62, 54, 46, 38, 30]) { b = await sharp(src).webp({ quality: k, effort: 5 }).toBuffer(); if (b.length <= max) break; } }
  fs.writeFileSync(`${D}/m/${n}`, b); if (sharp && W >= 1800) { fs.writeFileSync(`${D}/m/${n.replace('.webp', '-h.webp')}`, await sharp(src).resize(Math.round(W / 2)).webp({ quality: 66 }).toBuffer()); ok.push([n, W, true]); } else ok.push([n, W, false]);
};
await Promise.all(Array.from({ length: 8 }, async () => { let e, bad = 0; while (!stop && (e = q.shift())) try { await one(e); } catch (x) { if (++bad > 2 && !ok.length) stop = true; if (bad < 3) console.log('fotos:', e[0], String(x.message).slice(0, 60)); } }));
// Our own large photographs get a small version for phones as well
if (sharp) for (const n of ['h-waldsee.webp', ...['leer', 'warm', 'nord'].map((x) => `demo-altbau-${x}.webp`), ...['foto', 'wohnen', 'studio', 'tafel'].map((x) => `demo-vase-${x}.webp`)]) { const f = `${D}/m/${n}`; if (!fs.existsSync(f)) continue; const { width } = await sharp(f).metadata(); fs.writeFileSync(f.replace('.webp', '-h.webp'), await sharp(f).resize(Math.round(width / 2)).webp({ quality: 66 }).toBuffer()); ok.push([n, width, true]); }
// Computers always load the full file, so that every photo has at least twice its shown width. Only where the picture is a small card (klein.json, measured) half the file is already enough.
const klein = JSON.parse(fs.readFileSync('tools/bilder/klein.json', 'utf8'));
const half = new Map(ok.filter((o) => o[2]).map(([n, W]) => [n, W])); let k = 0;
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.html') ? [path.join(d, e.name)] : []);
if (half.size) for (const f of walk(D)) { const s = fs.readFileSync(f, 'utf8'), kl = klein[f.slice(D.length).replace(/(\/index)?\.html$/, '').replace(/^\/en(?=\/|$)/, '') || '/'] || [], o = s.replace(/<img\b(?![^>]*srcset)([^>]*?)src="\/m\/([\w.-]+\.webp)"/g, (m, a, n) => { const W = half.get(n); if (!W) return m; k++; return `<img${a}src="/m/${n}" srcset="/m/${n.replace('.webp', '-h.webp')} ${Math.round(W / 2)}w, /m/${n} ${W}w" sizes="${kl.includes(n) ? '100vw' : '(min-width: 901px) 3200px, 100vw'}"`; }); if (o !== s) fs.writeFileSync(f, o); }
console.log(`fotos: ${ok.length} of ${L.length} in full size, ${k} pictures with two sizes, ${Math.round((Date.now() - t0) / 1000)} s`);
