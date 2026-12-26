// English version: takes the finished German pages in dist and writes them again under /en with the texts from content/en.json.
// Since 24 December 2026 the English pages are public: language selector in the menu, hreflang on both versions, own sitemap entries (astro.config.mjs).
import fs from 'node:fs'; import path from 'node:path';
const D = 'dist', { text, js, data } = JSON.parse(fs.readFileSync('content/en.json', 'utf8')), miss = {};
const pages = ['index', 'wissen', 'leistungen', 'branchen', 'preise', 'ueber-uns', 'kontakt', 'kostenloser-check', 'ergebnisse', 'demos', ...(process.env.EN_ALL ? [] : [])];
const more = fs.existsSync('content/en-pages.json') ? JSON.parse(fs.readFileSync('content/en-pages.json', 'utf8')) : []; const all = [...pages, ...more].filter((p) => fs.existsSync(`${D}/${p}.html`));
const dec = (s) => s.replace(/&#39;|&apos;/g, "'").replace(/&quot;|&#34;/g, '"').replace(/&nbsp;/g, '\u00a0').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)), enc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'), att = (s) => enc(s).replace(/"/g, '&quot;');
const word = { Hamburg: 'Hamburg', 'München': 'Munich', Bielefeld: 'Bielefeld', Wien: 'Vienna', 'Köln': 'Cologne', Berlin: 'Berlin', und: 'and', bringt: 'time', ihnen: 'will', Kontrolle: 'check-up', Beratung: 'consultation', Implantat: 'implant', 'Füllung': 'filling', Krone: 'crown', Zahnreinigung: 'cleaning', Bleaching: 'whitening', Mai: 'May', Okt: 'Oct', Dez: 'Dec', Vorlagen: 'Templates', Komfort: 'Comfort', Basis: 'Basic', Name: 'Name' };
const months = { Januar: 'January', Februar: 'February', 'März': 'March', Mai: 'May', Juni: 'June', Juli: 'July', Oktober: 'October', Dezember: 'December' };
const money = (s) => s.replace(/(\d{1,3}(?:\.\d{3})*)(?:,(\d{2}))?[\s\u00a0]€/g, (_, a, b) => '€' + a.replace(/\./g, ',') + (b ? '.' + b : ''));
const rule = (s) => { let m;
  if (word[s]) return word[s];
  if ((m = s.match(/^(\d\d:\d\d) Uhr, (.+?), (.+)\. Termin absagen$/))) return `${m[1]}, ${word[m[2]] || m[2]}, ${m[3]}. Cancel appointment`;
  if ((m = s.match(/^(\d\d:\d\d), (.+)$/)) && word[m[2]]) return `${m[1]}, ${word[m[2]]}`;
  if ((m = s.match(/^Gespräch mit (.+) lesen$/))) return `Read conversation with ${m[1]}`;
  if ((m = s.match(/^([A-Z]\S+) nach ([A-Z]\S+)$/)) && word[m[1]]) return `${word[m[1]]} to ${word[m[2]]}`;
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
  fs.writeFileSync(`${D}/js/en/${f}`, jsTr(s).replace(/„/g, '“').replace("f.f + '“'", "f.f + '”'").replace('Der Bühnenplan geht gleich an die Location. Beispielpreise.', 'The stage plan goes straight to the venue. Example prices.')); }
// "1.860 €" becomes "€1,860" in the programs
const euro = (s) => { const k = " + '\\u00a0€"; let i = 0; while ((i = s.indexOf(')' + k, i)) >= 0) { let d = 0, j = i; for (; j >= 0; j--) { if (s[j] === ')') d++; if (s[j] === '(' && !--d) break; } while (/[\w.]/.test(s[j - 1])) j--; const e = i + 1 + k.length; s = s.slice(0, j) + "'€' + " + s.slice(j, i + 1) + (s[e] === "'" ? s.slice(e + 1) : " + '" + s.slice(e)); i = j + 6; } return s; };
for (const f of ['demo.js', 'demo-more.js']) fs.writeFileSync(`${D}/js/en/${f}`, euro(fs.readFileSync(`${D}/js/en/${f}`, 'utf8')));
// English articles recommend one another, never a German article
const acs = {}; for (const f of fs.existsSync(`${D}/wissen`) ? fs.readdirSync(`${D}/wissen`) : []) if (f.endsWith('.html')) for (const m of fs.readFileSync(`${D}/wissen/${f}`, 'utf8').matchAll(/<li><a class="ac" href="\/(wissen\/[a-z0-9-]+)">[\s\S]*?<\/a><\/li>/g)) if (all.includes(m[1])) acs[m[1]] ??= m[0];
const mods = {}; for (const f of fs.readdirSync(`${D}/_astro`)) if (/^(Radar|town).*\.js$/.test(f)) mods[f] = f.replace(/\.js$/, '.en.js');
for (const [a, b] of Object.entries(mods)) { let s = jsTr(fs.readFileSync(`${D}/_astro/${a}`, 'utf8')).replace(/Baujahr um /g, 'Built around ').replace(/\\u00a0Mio\.\\u00a0€|\u00a0Mio\.\u00a0€| Mio\. €/g, ' million euros').replace(/, geschätzt/g, ', estimated').replace(/ m² Dachfläche/g, ' m² roof area').replace(/ m² Wohnfläche/g, ' m² living space').replace(/Rund (\$\{)/g, 'About $1').replace(/Platz für (\$\{[^`]*?\}) Module/g, 'Room for $1 panels').replace(/Etwa (\$\{[^`]*?\}) Fenster/g, 'About $1 windows').replace(/Häuser wie Ihres sind rund (\$\{[^`]*?\}) Jahre alt\. Wir schauen uns das Dach kostenlos an und sagen Ihnen, wie lange es noch hält\./g, 'Houses like yours are about $1 years old. We will look at the roof free of charge and tell you how long it will last.').replace(/Auf Ihr Dach passen etwa (\$\{[^`]*?\}) Solarmodule, und es liegt genau richtig zur Sonne\. Wir zeigen Ihnen, was die Anlage kostet und bringt\./g, 'About $1 solar panels fit on your roof, and it faces the sun just right. We will show you what the system costs and what it brings in.').replace(/(\w+\(\w+(?:\.money)?\))\+(["'`])(?:\\xA0|\\u00a0|\u00a0| )€\2/g, '"€"+$1').replace(/`\$\{(\w+\(\w+(?:\.money)?\))\}(?:\\xA0|\\u00a0|\u00a0)€`/g, '"€"+$1'); for (const [x, y] of Object.entries(mods)) s = s.split(x).join(y); fs.writeFileSync(`${D}/_astro/${b}`, s); }
const de = (p) => p === 'index' ? '/' : '/' + p, en = (p) => p === 'index' ? '/en' : '/en/' + p, S = 'https://mangostudio.ai';
const alt = (p) => `<link rel="alternate" hreflang="de" href="${S}${de(p)}"><link rel="alternate" hreflang="en" href="${S}${en(p)}"><link rel="alternate" hreflang="x-default" href="${S}${de(p)}">`;
const lng = (d, e, isEn) => `<p class="lng" data-lng><a href="${d}" lang="de" hreflang="de" aria-label="Deutsch"${isEn ? '' : ' aria-current="true"'}>DE</a><a href="${e}" lang="en" hreflang="en" aria-label="English"${isEn ? ' aria-current="true"' : ''}>EN</a></p>`, LNG = /<p class="lng"[\s\S]*?<\/p>/g;
// Structured data goes over only when every sentence in it has an English version
const ld = (j) => { let ok = true; const url = (v) => { const u = v.replace(S, ''); return urls.has(u || '/') ? S + (u === '' || u === '/' ? '/en' : '/en' + u) : v; };
  const go = (v, k) => typeof v === 'string' ? (v.startsWith(S) && !v.includes('#') ? url(v) : k === 'inLanguage' ? 'en' : v in text ? text[v] : (/[äöüßÄÖÜ]|\b(und|der|die|das|für|mit|Ihre?|Sie|nicht)\b/.test(v) && !/^(name|sameAs|@.*|streetAddress|addressLocality|areaServed)$/.test(k) ? ((ok = false), v) : v)) : Array.isArray(v) ? v.map((x) => go(x, k)) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([a, b]) => [a, go(b, a)])) : v;
  const o = go(JSON.parse(j), ''); return ok ? `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>` : ''; };
const urls = new Set(all.map((p) => p === 'index' ? '/' : '/' + p));
for (const p of all) { cur = p; let h = fs.readFileSync(`${D}/${p}.html`, 'utf8');
  // The English overview holds only the English articles
  if (p === 'wissen') { const L = Object.entries(acs).filter(([k]) => k !== 'wissen/studie-wen-chatgpt-empfiehlt');
    h = h.replace(/<nav class="pl is-c"[\s\S]*?<\/nav>/, '').replace(/<a class="ins-v glw"[\s\S]*?<\/a>/, '').replace(/<div class="ins-l">[\s\S]*?<\/section>\s*<\/div>/, '')
      .replace(/(<ul class="ins-g">)[\s\S]*?(<\/ul>)/, (_, a, b) => a + L.map(([k, v]) => `<li><a href="/${k}"><img src="${v.match(/src="([^"]+)"/)[1]}" alt="" loading="lazy" width="1400" height="933"><h3>${v.match(/<h3>([\s\S]*?)<\/h3>/)[1]}</h3><p>${v.match(/class="ac-k">([\s\S]*?)<\/p>/)[1]}</p></a></li>`).join('') + b + '<p class="ph-l is-de"><span data-t>We have more than 50 further articles in German. </span><a class="tl-a" href="/wissen" hreflang="de"><span data-t>Read them in German</span></a></p>'); }
  // In an English article: glossary words without a link, German articles marked, buttons to the English service pages
  if (p.startsWith('wissen/')) h = h.replace(/<main[\s\S]*?<\/main>/, (m) => m.replace(/<a [^>]*href="\/glossar\/[^"]*"[^>]*>([\s\S]*?)<\/a>/g, '<span>$1</span>').replace(/href="\/kategorie\/[^"]*"/g, 'href="/wissen"')
      .replace(/href="\/geo-agentur"/g, 'href="/leistungen/sichtbarkeit-google-ki"').replace(/href="\/ki-agentur-kleine-unternehmen"/g, 'href="/leistungen"').replace(/href="\/seo-immobilienmakler"/g, 'href="/immobilienmakler"')
      .replace(/(<a [^>]*href="\/((?:wissen\/)?[a-z0-9-]+)"[^>]*>[^<]*)(<\/a>)/g, (x, a, u, b) => all.includes(u) || u === 'vorlagen' || a.includes('class=') ? x : a + '<span data-t> (in German)</span>' + b));
  if (p.startsWith('wissen/')) h = h.replace(/(<ul class="in is-grid">)[\s\S]*?(<\/ul>)/, (_, a, b) => a + Object.entries(acs).filter(([k]) => k !== p).slice(0, 3).map(([, v]) => v).join('') + b);
  // On the English page Peer's Instagram is the English one
  // Entries that lead to an article we only have in German say so
  h = h.replace(/(<a [^>]*href="(?:\/en)?\/(wissen\/[a-z0-9-]+)"[^>]*>(?:(?!<\/a>)[\s\S])*?)(Artikel lesen|Read the article)/g, (x, a, u, t) => all.includes(u) ? x : `${a}<span>${t}</span><span data-t> (in German)</span>`);
  if (p === 'team/peer-juelich') h = h.replace('href="https://www.instagram.com/juelichai/"', 'href="https://www.instagram.com/peerjuelich/"').replace('>@juelichai<', '>@peerjuelich<');
  if (p === 'index') h = h.replace(/(<h1 id="h1"[^>]*>)[\s\S]*?(<\/h1>)/, (_, a, b) => a + '<span style=\"--i:0\" data-t>' + 'The AI agency that brings you customers and takes work off your hands' + '</span>' + b);
  h = h.replace(/ihre-domain\.de\/sitemap/g, 'your-domain.com/sitemap').replace(/<th>Rechnung<\/th>/g, '<th><span data-t>Calculation</span></th>'); let skip = null; h = h.split(/(<script(?![^>]*\ssrc=)[^>]*>[\s\S]*?<\/script>|<[^>]+>)/).map((x) => {
    if (x[0] === '<') { if (/^<script[\s\S]*<\/script>$/.test(x)) return x;
      const t = (x.match(/^<\/?([a-z0-9]+)/i) || [])[1]; if (skip) { if (x === `</${skip}>`) skip = null; return x; } if ((t === 'script' || t === 'style' || t === 'pre') && !/^<\//.test(x)) skip = t;
      if (/\sdata-t>/.test(x)) { skip = 'span'; return x.replace(' data-t', ''); }
      x = x.replace(/\s(alt|aria-label|placeholder|data-why|data-w|data-l)="([^"]+)"/g, (_, a, v) => ` ${a}="${att(tr(dec(v)))}"`).replace(/\s(data-(?:jobs|calls|firms|sc|b|c|alt))="([^"]*)"/g, (_, a, v) => { try { return ` ${a}="${att(JSON.stringify(deep(JSON.parse(dec(v)))))}"`; } catch { return _; } });
      if (t === 'meta' && /(name="description"|property="og:(title|description)")/.test(x)) x = x.replace(/content="([^"]*)"/, (_, v) => `content="${att(tr(dec(v)))}"`);
      x = x.replace(/\shref="(\/[^"#?]*)([#?][^"]*)?"/, (m, u, r = '') => { const c = u.length > 1 ? u.replace(/\/$/, '') : u; return urls.has(c) ? ` href="/en${c === '/' ? '' : c}${r}"` : m; }).replace(/\saction="\/kostenloser-check"/, ' action="/en/kostenloser-check"').replace(/src="\/js\/(demo|demo-more|book)\.js/, 'src="/js/en/$1.js').replace(/src="\/_astro\/([^"?]+)/, (m, f) => mods[f] ? `src="/_astro/${mods[f]}` : m);
      x = x.replace(/\sdata-src-b="([^"]*)"/, (m, v) => ` data-src-b="${att({ 'Ihre Website': 'Your website', 'Google-Bewertungen': 'Google reviews', Verzeichnisse: 'Directories', Fachartikel: 'Articles' }[v] || v)}"`); return x; }
    if (skip) return x; const o = tr(dec(x)); return o === dec(x) ? x : enc(o); }).join('');
  h = h.replace(/<b data-out>([\d.]+)<\/b> €/g, (_, n) => `<b data-out>€${n.replace(/\./g, ',')}</b>`).replace(/(<output[^>]*>)([\d.]+) €/g, (_, a, n) => `${a}€${n.replace(/\./g, ',')}`).replace(/(<output[^>]*>\d+) Std\./g, '$1 hrs').replace(/<td>(\d)\.(\d{3})</g, '<td>$1,$2<');
  h = h.replace(/anruf-makler\.mp3" data-at="[^"]*" data-kal="[^"]*"/g, 'anruf-makler-en.mp3" data-at="0,4.7,13,20.1,23.5,27.1,29.2,33.7,36,38.5" data-kal="29.2"');
  h = h.replace(/value="Kostenlos prüfen lassen" data-wait="[^"]*"/g, 'value="Get my free check" data-wait="One moment please"');
  h = h.replace(/(<img[^>]*src="\/m\/shot-)([a-z]+)\.webp/g, (m, a, k) => fs.existsSync(`${D}/m/shot-${k}-en.webp`) ? `${a}${k}-en.webp` : m);
  h = h.replace(/\/m\/ki-(dach|makler|praxis)\.webp/g, '/m/ki-$1-en.webp'); h = h.replaceAll('/og.png', '/og-en.png').replace('<html lang="de"', '<html lang="en"').replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (_, j) => ld(j)).replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="https://mangostudio.ai/en${p === 'index' ? '' : '/' + p}">${alt(p)}`).replace('content="de_DE"', 'content="en_GB"');
  h = h.replace(/(<\/em>)\s+([.,?!])/g, '$1$2').replace(/([a-z]) <em>([A-Z])([a-z]+)(<\/em>)/g, (_, a, b, c, d) => `${a} <em>${b.toLowerCase()}${c}${d}`); h = h.replace(/>privacy notice<\/a><\/(li|p|span|div)>/g, '>Privacy</a></$1>'); h = h.replace(LNG, lng(de(p), en(p), true)); const o = p === 'index' ? `${D}/en.html` : `${D}/en/${p}.html`; fs.mkdirSync(path.dirname(o), { recursive: true }); fs.writeFileSync(o, h); }
// German pages: the selector leads to the same page in English, or to the English homepage where there is none yet
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? (d === D && /^(en|m|js|img|fonts|_astro|legacy)$/.test(e.name) ? [] : walk(path.join(d, e.name))) : e.name.endsWith('.html') && e.name !== 'en.html' ? [path.join(d, e.name)] : []), has = new Set(all);
for (const f of walk(D)) { const p = path.relative(D, f).replace(/\.html$/, ''); let h = fs.readFileSync(f, 'utf8'); if (!LNG.test(h)) continue; LNG.lastIndex = 0; h = h.replace(LNG, lng(de(p), has.has(p) ? en(p) : '/en', false)); if (has.has(p)) h = h.replace(/(<link rel="canonical"[^>]*>)/, `$1${alt(p)}`); fs.writeFileSync(f, h); }
fs.writeFileSync('/tmp/en-miss.json', JSON.stringify(miss, null, 0)); console.log(`english: ${all.length} pages, ${Object.keys(miss).length} texts without a translation`);
