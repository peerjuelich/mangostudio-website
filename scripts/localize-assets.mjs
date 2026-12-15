// Copies every file the site still loads from the Webflow CDN or the media Worker
// into the site's own files, shrinks large pictures, and rewrites the addresses.
// Runs in GitHub Actions (the CDN is reachable there). Safe to run again: addresses
// that are already local no longer match.
import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { createHash } from 'node:crypto';
import sharp from 'sharp';

const HOSTS = /https:\/\/(?:cdn\.prod\.website-files\.com|mango-media\.mangostudio\.workers\.dev)\/[^"'\s)>\\,]+\.(?:webp|jpe?g|png|svg|gif|avif|css|js|csv|woff2)/gi;
const ROOTS = ['src', 'content', 'public'];
const TEXT = /\.(html|astro|json|css|md|js|mjs|txt)$/;
const MAX_W = 1600;

const files = [];
const walk = async (dir) => {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) { if (!p.startsWith('public/img') && !p.startsWith('public/m')) await walk(p); }
    else if (TEXT.test(e.name)) files.push(p);
  }
};
for (const r of ROOTS) await walk(r);

const found = new Map();
const texts = new Map();
for (const f of files) {
  const s = await readFile(f, 'utf8');
  const m = s.match(HOSTS);
  if (m) { texts.set(f, s); for (const u of m) found.set(u, null); }
}
console.log(found.size, 'addresses in', texts.size, 'files');

await mkdir('public/m', { recursive: true });
let saved = 0, before = 0, after = 0, failed = [];
for (const url of found.keys()) {
  try {
    const res = await fetch(url.replace(/&amp;/g, '&'));
    if (!res.ok) throw new Error('HTTP ' + res.status);
    let buf = Buffer.from(await res.arrayBuffer());
    before += buf.length;
    let ext = extname(new URL(url).pathname).toLowerCase();
    const base = decodeURIComponent(new URL(url).pathname.split('/').pop()).split('/').pop()
      .replace(/\.[a-z0-9]+$/i, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(-60);
    const tag = createHash('sha1').update(url).digest('hex').slice(0, 6);
    if (/\.(webp|jpe?g|png|avif)$/.test(ext)) {
      const img = sharp(buf, { animated: false });
      const meta = await img.metadata();
      const out = await img.resize({ width: Math.min(meta.width || MAX_W, MAX_W), withoutEnlargement: true }).webp({ quality: 80 }).toBuffer();
      if (out.length < buf.length || ext !== '.webp') { buf = out; ext = '.webp'; }
    }
    const name = `${base}-${tag}${ext}`;
    await writeFile(join('public/m', name), buf);
    after += buf.length;
    found.set(url, '/m/' + name);
    saved++;
  } catch (e) { failed.push(url + '  ' + e.message); }
}
for (const [f, s0] of texts) {
  let s = s0;
  for (const [u, local] of found) if (local) s = s.split(u).join(local);
  if (s !== s0) await writeFile(f, s);
}
console.log('saved', saved, 'files;', (before / 1e6).toFixed(1), 'MB ->', (after / 1e6).toFixed(1), 'MB');
if (failed.length) console.log('FAILED\n' + failed.join('\n'));
