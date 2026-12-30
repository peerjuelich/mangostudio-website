import dark from './scripts/dark.mjs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import { updated } from './src/data/updated.js';

// Articles carry the date of their content, so the sitemap can tell search engines when each one last changed.
const articleDates = Object.fromEntries(fs.readdirSync('content/wissen').filter((f) => f.endsWith('.md')).map((f) => {
  const t = fs.readFileSync(`content/wissen/${f}`, 'utf8');
  const slug = (t.match(/^slug:\s*(.+)$/m) || [])[1], d = (t.match(/^updated_on:\s*(\d{2})\.(\d{2})\.(\d{4})/m) || t.match(/^written_on:\s*(\d{2})\.(\d{2})\.(\d{4})/m) || []);
  return [slug && slug.trim(), d[3] ? `${d[3]}-${d[2]}-${d[1]}` : null];
}).filter(([s, d]) => s && d));

const termDates = Object.fromEntries(fs.readdirSync('content/glossar').map((f) => JSON.parse(fs.readFileSync(`content/glossar/${f}`, 'utf8'))).map((t) => [t.slug, t.updated.split('.').reverse().join('-')]));

// The English pages are written by scripts/en.mjs after the build, so the sitemap gets them here.
const enPages = ['', '/leistungen', '/branchen', '/preise', '/ueber-uns', '/kontakt', '/kostenloser-check', '/website-plan', '/ergebnisse', '/demos', '/wissen', ...JSON.parse(fs.readFileSync('content/en-pages.json', 'utf8')).map((p) => '/' + p)].map((p) => 'https://mangostudio.ai/en' + p);

export default defineConfig({
  site: 'https://mangostudio.ai',
  trailingSlash: 'never',
  build: { format: 'file' },
  redirects: {
    '/leistungen/ki-einfuehrung': '/leistungen/ki-beratung', '/leistungen/ki-schulung': '/ki-schulung', '/leistungen/unternehmenssoftware': '/leistungen/ki-software', '/leistungen/software-verbinden': '/leistungen/backoffice-automatisierung', '/leistungen/vertrieb-und-marketing': '/leistungen/google-ads', '/leistungen/laufende-betreuung': '/preise',
    '/ergebnisse/new-habits-new-hope': '/ergebnisse', '/ergebnisse/oddies-marine': '/ergebnisse',
    '/individuelle-projekte': '/leistungen/ki-software', '/contact': '/kontakt', '/seo-agentur': '/lokale-seo', '/ki-telefonassistent': '/leistungen/ki-rezeption', '/webdesign': '/leistungen/websites', '/social-media': '/leistungen/google-ads', '/linkedin': '/leistungen',
    '/websites': '/leistungen/websites', '/google-ads': '/leistungen/google-ads', '/ki-automatisierung': '/leistungen/backoffice-automatisierung',
    '/sichtbarkeits-analyse': '/leistungen/sichtbarkeit-google-ki', '/umsetzung': '/leistungen/sichtbarkeit-google-ki', '/monatliche-betreuung': '/preise',
    '/so-arbeiten-wir': '/#so-arbeiten-wir', '/studien/ki-empfehlungsstudie-2026': '/wissen', '/fakten': '/ueber-uns', '/daten-und-ki': '/ueber-uns', '/was-die-ki-ueber-uns-sagt': '/ueber-uns',
    '/wissen/geo-marketing-immobilienmakler-anbieter': '/immobilienmakler',
    '/kategorie/ki-sichtbarkeit': '/kategorie/sichtbarkeit', '/kategorie/google-seo': '/kategorie/sichtbarkeit', '/kategorie/preise-agenturwahl': '/kategorie/websites-und-werbung',
    '/kategorie/website-anfragen': '/kategorie/websites-und-werbung', '/kategorie/google-ads': '/kategorie/websites-und-werbung', '/kategorie/automatisierung': '/kategorie/software-und-automatisierung',
  },
  integrations: [sitemap({ filter: (p) => !/\/danke$/.test(p), customPages: enPages, serialize(item) { const m = item.url.match(/\/wissen\/([^/]+)$/); if (m && articleDates[m[1]]) item.lastmod = articleDates[m[1]]; else if (/^\/($|leistungen|preise$|branchen$|ergebnisse|[a-z-]+$)/.test(new URL(item.url).pathname) && !/impressum|datenschutz|agb|bildnachweise/.test(item.url)) item.lastmod = updated; if (/\/glossar\//.test(item.url)) item.lastmod = termDates[item.url.split('/').pop()]; return item; } })],
  vite: { css: { postcss: { plugins: [dark()] } }, build: { rollupOptions: { output: { assetFileNames: '_astro/[name][extname]' } } } },
});
