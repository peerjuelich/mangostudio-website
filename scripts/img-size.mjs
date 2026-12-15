// Adds width and height to images in the built pages so the layout does not jump while they load.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let sharp; try { sharp = require('sharp'); } catch { console.log('img-size: sharp not installed, skipped'); process.exit(0); }
const cache = new Map();
const size = async (src) => {
  if (cache.has(src)) return cache.get(src);
  let r = null;
  try { const m = await sharp(join('dist', decodeURIComponent(src.split('?')[0]))).metadata(); if (m.width && m.height) r = [m.width, m.height]; } catch {}
  cache.set(src, r); return r;
};
let n = 0;
const walk = async (dir) => {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) await walk(p);
    else if (e.name.endsWith('.html')) {
      const s = await readFile(p, 'utf8');
      const tags = [...new Set(s.match(/<img\b[^>]*>/g) || [])];
      let out = s;
      for (const t of tags) {
        if (/\swidth=/.test(t)) continue;
        const m = /\ssrc="(\/[^"]+)"/.exec(t); if (!m) continue;
        const wh = await size(m[1]); if (!wh) continue;
        out = out.split(t).join(t.replace(/<img\b/, `<img width="${wh[0]}" height="${wh[1]}"`)); n++;
      }
      if (out !== s) await writeFile(p, out);
    }
  }
};
await walk('dist');
console.log('img-size: sized', n, 'image tags');
