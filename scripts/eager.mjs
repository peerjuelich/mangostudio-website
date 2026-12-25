// Pictures that stand on the first screen load at once. Everything further down stays lazy.
import fs from 'node:fs';
const FIRST = { ergebnisse: ['work-fg-start', 'work-fg-phone', 'work-jv-feld'], leistungen: ['demo-luftbild'], kontakt: ['peer-klein'] };
let n = 0;
for (const [p, names] of Object.entries(FIRST)) for (const f of [`dist/${p}.html`, `dist/en/${p}.html`]) {
  if (!fs.existsSync(f)) continue;
  let left = [...names];
  const s = fs.readFileSync(f, 'utf8').replace(/<img\b[^>]*>/g, (t) => { const k = left.find((x) => t.includes(x)); if (!k || !t.includes('loading="lazy"')) return t; left = left.filter((x) => x !== k); n++; return t.replace(' loading="lazy"', ''); });
  fs.writeFileSync(f, s);
}
// "Auftritt" is a gig for bands and a web presence for advisers
const v = 'dist/en/versicherungs-und-finanzberater.html';
if (fs.existsSync(v)) fs.writeFileSync(v, fs.readFileSync(v, 'utf8').replace(/>Gig</g, '>Web presence<'));
console.log('eager: ' + n + ' first-screen pictures');
