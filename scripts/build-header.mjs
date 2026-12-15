// One-off: turns the saved staging header (content/staging-header) into the header of the coded site.
// Output: src/partials/header.html, src/styles/ms-header.css, public/js/ms-header.js
import fs from 'node:fs';
import postcss from 'postcss';

let html = fs.readFileSync('content/staging-header/header.html', 'utf8');
html = html.replace(/<link[^>]*>/g, '').replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style>\.mb\{[\s\S]*?<\/style>/, '');
html = html.replace(/<a hreflang="en"[\s\S]*?<\/a>/g, '').replace(/<div aria-hidden="true" class="r16-de">[\s\S]*?<\/div><\/div>/, '');
html = html.replace(/<div lang="de" aria-current="true" class="r16-mm-de">Deutsch<\/div>/, '');
html = html.replace(/ w--current/g, '').replace(/ aria-current="page"/g, '');
html = html.replaceAll('href="/individuelle-projekte"', 'href="/ki-automatisierung"');
html = html.replace('<div class="ms-mm-label">Erweiterungen</div><a href="/google-ads" class="ms-mm-link">Google Ads</a>', '<div class="ms-mm-label">Erweiterungen</div><a href="/websites" class="ms-mm-link">Websites</a><a href="/google-ads" class="ms-mm-link">Google Ads</a>').replace('<div class="ms-case-text">Platz 1 im KI-Modus von Google</div>', '<div class="ms-case-text">Im KI-Modus von Google zuerst genannt für Gewerbeimmobilien in Bielefeld, Stand 10.12.2026</div>');
html = html.replace('<a href="/google-ads" class="ms-mega-link w-inline-block">', '<a href="/websites" class="ms-mega-link w-inline-block"><div class="ms-mega-name">Websites</div><div class="ms-mega-desc">Neue Website oder Überarbeitung, gebaut für Anfragen</div></a><a href="/google-ads" class="ms-mega-link w-inline-block">');
// Categories that changed since the staging site was built.
html = html.replace(/(<a href=")\/kategorie\/immobilienmakler("[^>]*class="ms-cat-link[\s\S]*?<div>)Immobilienmakler/, '$1/kategorie/branchen$2Branchen')
  .replace('<a href="/kategorie/immobilienmakler" class="ms-mm-link">Immobilienmakler</a>', '<a href="/kategorie/branchen" class="ms-mm-link">Branchen</a>')
  .replaceAll('href="/kategorie/studien"', 'href="/studien/ki-empfehlungsstudie-2026"');
fs.writeFileSync('src/partials/header.html', html);

const keep = /\.(ms-(header|logo|nav|mega|menu-toggle|mm|mobile-menu|art|case|cat|chevron|icon|label|lang|promo|text-link|js)|r16-(de|dt|mcov|mm-de)|r24-(ab|mlogo)|w-inline-block)\b/;
const out = postcss.root();
for (const f of fs.readdirSync('public/legacy').filter((x) => x.endsWith('.css'))) {
  const root = postcss.parse(fs.readFileSync('public/legacy/' + f, 'utf8'));
  root.walkRules((rule) => {
    if (rule.parent.type === 'atrule' && /keyframes/.test(rule.parent.name)) return;
    if (rule.selector.trim() === ':root') {
      if (rule.parent.type === 'root') out.append(rule.clone());
      return;
    }
    const sels = rule.selectors.filter((s) => keep.test(s));
    if (!sels.length) return;
    const r = rule.clone({ selectors: sels });
    if (rule.parent.type === 'atrule') {
      // keep the full chain of @media / @supports wrappers
      let node = r, p = rule.parent;
      while (p && p.type === 'atrule') { const w = postcss.atRule({ name: p.name, params: p.params }); w.append(node); node = w; p = p.parent; }
      out.append(node);
    } else out.append(r);
  });
}
fs.writeFileSync('src/styles/ms-header.css', '/* Extracted from the Webflow staging site by scripts/build-header.mjs: the header and menu. */\n' + out.toString());
fs.mkdirSync('public/js', { recursive: true });
// Booking: Peer's current Calendly link, and the button labels the coded site uses.
const js = fs.readFileSync('content/staging-header/header.js', 'utf8')
  .replace('https://calendly.com/peer-mangostudio/kostenlose-erstberatung', 'https://calendly.com/peer-mangostudio/let-s-talk-about-your-business')
  .replace("var BOOK=['Gespräch mit Peer buchen',", "var BOOK=['Gespräch buchen','Website besprechen','Gespräch mit Peer buchen',");
fs.writeFileSync('public/js/ms-header.js', js);
console.log('html', html.length, 'css', out.toString().length);
