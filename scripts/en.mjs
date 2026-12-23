// English version: takes the finished German pages in dist and writes them again under /en with the texts from content/en.json.
// Pages stay out of Google until the English version is approved (noindex, no sitemap, no links from the German site).
import fs from 'node:fs'; import path from 'node:path';
const D = 'dist', { text, js, data } = JSON.parse(fs.readFileSync('content/en.json', 'utf8')), miss = {};
const pages = ['index', 'leistungen', 'branchen', 'preise', 'ueber-uns', 'kontakt', 'kostenloser-check', 'ergebnisse', 'demos', ...(process.env.EN_ALL ? [] : [])];
const more = fs.existsSync('content/en-pages.json') ? JSON.parse(fs.readFileSync('content/en-pages.json', 'utf8')) : []; const all = [...pages, ...more].filter((p) => fs.existsSync(`${D}/${p}.html`));
const dec = (s) => s.replace(/&#39;|&apos;/g, "'").replace(/&quot;|&#34;/g, '"').replace(/&nbsp;/g, '\u00a0').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)), enc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'), att = (s) => enc(s).replace(/"/g, '&quot;');
const word = { und: 'and', bringt: 'time', ihnen: 'will', Kontrolle: 'check-up', Beratung: 'consultation', Implantat: 'implant', 'Füllung': 'filling', Krone: 'crown', Zahnreinigung: 'cleaning', Bleaching: 'whitening', Mai: 'May', Okt: 'Oct', Dez: 'Dec', Vorlagen: 'Templates', Komfort: 'Comfort', Basis: 'Basic', Name: 'Name' };
const months = { Januar: 'January', Februar: 'February', 'März': 'March', Mai: 'May', Juni: 'June', Juli: 'July', Oktober: 'October', Dezember: 'December' };
const money = (s) => s.replace(/(\d{1,3}(?:\.\d{3})*)(?:,(\d{2}))?[\s\u00a0]€/g, (_, a, b) => '€' + a.replace(/\./g, ',') + (b ? '.' + b : ''));
const rule = (s) => { let m;
  if (word[s]) return word[s];
  if ((m = s.match(/^(\d\d:\d\d) Uhr, (.+?), (.+)\. Termin absagen$/))) return `${m[1]}, ${word[m[2]] || m[2]}, ${m[3]}. Cancel appointment`;
  if ((m = s.match(/^(\d\d:\d\d), (.+)$/)) && word[m[2]]) return `${m[1]}, ${word[m[2]]}`;
  if ((m = s.match(/^Gespräch mit (.+) lesen$/))) return `Read conversation with ${m[1]}`;
  if ((m = s.match(/^Tisch (\d+)$/))) return `Table ${m[1]}`;
  if ((m = s.match(/^vor (\d+) Wochen?$/))) return m[1] === '1' ? '1 week ago' : `${m[1]} weeks ago`;
  if ((m = s.match(/^Artikel, (\d+) Min\. Lesezeit$/))) return `Article, ${m[1]} min read`;
  if ((m = s.match(/^(\d+)\. Dez$/))) return `${m[1]} Dec`;
  if ((m = s.match(/^(\d+)\. (Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember) (\d{4})$/))) return `${m[1]} ${months[m[2]] || m[2]} ${m[3]}`;
  if (/^[\d.,\s\u00a0€]+$/.test(s)) return money(s); };
let cur; const tr = (raw) => { const k = raw.replace(/\s+/g, ' ').trim(); if (!k) return raw; const v = k in text ? text[k] : rule(k); if (v === undefined) { if (/[a-zäöüß]{3}/i.test(k)) (miss[k] ||= cur); return raw; } return (/^\s/.test(raw) ? ' ' : '') + v + (/\s$/.test(raw) ? ' ' : ''); };
const deep = (v) => typeof v === 'string' ? (v in data ? data[v] : v in text ? text[v] : v) : Array.isArray(v) ? v.map(deep) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([a, b]) => [a, deep(b)])) : v;
// Programs
const jsTr = (s) => s.replace(/(['"`])((?:(?!\1)[^\\\n]|\\.)*)\1/g, (m, q, t) => { const k = q === '`' ? t : t.replace(/\\"/g, '"'); return k in js ? q + js[k].replace(new RegExp(q, 'g'), '\\' + q) + q : m; }).replace(/de-DE/g, 'en-GB');
fs.mkdirSync(`${D}/js/en`, { recursive: true });
const cut = (s, a, b) => { if (!s.includes(a)) console.log('en: phrase not found', a.slice(0, 60)); return s.replaceAll(a, b); };
for (const f of ['demo.js', 'demo-more.js', 'book.js']) { let s = fs.readFileSync(`${D}/js/${f}`, 'utf8');
  if (f === 'demo.js') { s = cut(s, "'. Haben Sie heute um 14 Uhr zwölf Stellplätze ab '", "'. Do you have twelve pallet spaces free at 2 pm today from '"); s = cut(s, "'. Für '", "'. For '"); s = cut(s, "nf(f) + ' Euro geht es heute nicht.'", "nf(f) + ' euros is not possible today.'"); s = cut(s, ".replace(/^ein(en|e)?/, 'Ihr$1') + '. '", ".replace(/^ein(en|e)?/, 'Ihr$1') + '. '"); s = s.replace(/e\.textContent = 'Für '[^;]+;/g, "e.textContent = '';"); }
  if (f === 'book.js') s = cut(s, "'</b>' + t + '</span>'", "'</b>' + d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) + '</span>'");
  fs.writeFileSync(`${D}/js/en/${f}`, jsTr(s).replace('Der Bühnenplan geht gleich an die Location. Beispielpreise.', 'The stage plan goes straight to the venue. Example prices.')); }
const mods = {}; for (const f of fs.readdirSync(`${D}/_astro`)) if (/^(Radar|town).*\.js$/.test(f)) mods[f] = f.replace(/\.js$/, '.en.js');
for (const [a, b] of Object.entries(mods)) { let s = jsTr(fs.readFileSync(`${D}/_astro/${a}`, 'utf8')).replace(/Baujahr um /g, 'Built around ').replace(/, geschätzt/g, ', estimated').replace(/ m² Dachfläche/g, ' m² roof area').replace(/ m² Wohnfläche/g, ' m² living space'); for (const [x, y] of Object.entries(mods)) s = s.split(x).join(y); fs.writeFileSync(`${D}/_astro/${b}`, s); }
const urls = new Set(all.map((p) => p === 'index' ? '/' : '/' + p));
for (const p of all) { cur = p; let h = fs.readFileSync(`${D}/${p}.html`, 'utf8');
  if (p === 'index') h = h.replace(/(<h1 id="h1"[^>]*>)[\s\S]*?(<\/h1>)/, (_, a, b) => a + 'The AI agency that brings you customers and takes work off your hands'.split(' ').map((w, i) => `<span style="--i:${i}" data-t>${w}</span> `).join('') + b);
  let skip = null; h = h.split(/(<[^>]+>)/).map((x) => {
    if (x[0] === '<') {
      const t = (x.match(/^<\/?([a-z0-9]+)/i) || [])[1]; if (skip) { if (x === `</${skip}>`) skip = null; return x; } if ((t === 'script' || t === 'style') && !/^<\//.test(x)) skip = t;
      if (/\sdata-t>/.test(x)) { skip = 'span'; return x.replace(' data-t', ''); }
      x = x.replace(/\s(alt|aria-label|placeholder)="([^"]+)"/g, (_, a, v) => ` ${a}="${att(tr(dec(v)))}"`).replace(/\s(data-(?:jobs|calls|firms|sc|b|alt))="([^"]*)"/g, (_, a, v) => { try { return ` ${a}="${att(JSON.stringify(deep(JSON.parse(dec(v)))))}"`; } catch { return _; } });
      if (t === 'meta' && /(name="description"|property="og:(title|description)")/.test(x)) x = x.replace(/content="([^"]*)"/, (_, v) => `content="${att(tr(dec(v)))}"`);
      x = x.replace(/\shref="(\/[^"#?]*)([#?][^"]*)?"/, (m, u, r = '') => { const c = u.length > 1 ? u.replace(/\/$/, '') : u; return urls.has(c) ? ` href="/en${c === '/' ? '' : c}${r}"` : m; }).replace(/\saction="\/kostenloser-check"/, ' action="/en/kostenloser-check"').replace(/src="\/js\/(demo|demo-more|book)\.js/, 'src="/js/en/$1.js').replace(/src="\/_astro\/([^"?]+)/, (m, f) => mods[f] ? `src="/_astro/${mods[f]}` : m);
      x = x.replace(/\sdata-src-b="([^"]*)"/, (m, v) => ` data-src-b="${att({ 'Ihre Website': 'Your website', 'Google-Bewertungen': 'Google reviews', Verzeichnisse: 'Directories', Fachartikel: 'Articles' }[v] || v)}"`); return x; }
    if (skip) return x; const o = tr(dec(x)); return o === dec(x) ? x : enc(o); }).join('');
  h = h.replace('<html lang="de"', '<html lang="en"').replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '').replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="https://mangostudio.ai/en${p === 'index' ? '' : '/' + p}"><meta name="robots" content="noindex, nofollow">`).replace('content="de_DE"', 'content="en_GB"');
  h = h.replace(/(<\/em>)\s+([.,?!])/g, '$1$2').replace(/([a-z]) <em>([A-Z])([a-z]+)(<\/em>)/g, (_, a, b, c, d) => `${a} <em>${b.toLowerCase()}${c}${d}`); h = h.replace(/>privacy notice<\/a><\/(li|p|span|div)>/g, '>Privacy</a></$1>'); const o = p === 'index' ? `${D}/en.html` : `${D}/en/${p}.html`; fs.mkdirSync(path.dirname(o), { recursive: true }); fs.writeFileSync(o, h); }
fs.writeFileSync('/tmp/en-miss.json', JSON.stringify(miss, null, 0)); console.log(`english: ${all.length} pages, ${Object.keys(miss).length} texts without a translation`);
