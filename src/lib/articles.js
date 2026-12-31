import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve('content/wissen');

const desc = (t = '') => { const c = String(t).replace(/\s+/g, ' ').trim(); if (c.length <= 158) return c; const cut = c.slice(0, 158); const dot = cut.lastIndexOf('. '); return dot > 90 ? cut.slice(0, dot + 1) : cut.slice(0, cut.lastIndexOf(' ')) + '…'; };
export const slugify = (s) =>
  s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/&/g, ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// "15.12.2026" -> "2026-12-15"
const iso = (d) => { const m = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(String(d || '').trim()); return m ? `${m[3]}-${m[2]}-${m[1]}` : null; };

// The first time a text uses a technical word, the word leads to its explanation in the glossary. At most six per article, never in headings, tables or other links.
const words = [['301-weiterleitung', /301-Weiterleitung(?:en)?/], ['indexierung', /Indexierung/], ['search-console', /(?:Google )?Search Console/], ['e-e-a-t', /E-E-A-T/], ['robots-txt', /robots\.txt/], ['snippet', /Snippets?\b/], ['query-fan-out', /Query Fan-[oO]ut/], ['nap', /Name, Adresse und Telefon(?:nummer)?/], ['ki-uebersicht', /KI-Übersicht(?:en)?/], ['ki-modus', /KI-Modus/], ['google-ads', /Google Ads/], ['local-pack', /Local Pack/], ['bing-places', /Bing Places/], ['strukturierte-daten', /[Ss]trukturierten? Daten/], ['google-unternehmensprofil', /Google-Unternehmensprofil/], ['crawler', /OAI-SearchBot/], ['llms-txt', /llms\.txt/], ['utm-parameter', /UTM-Parameter[n]?/], ['alleinauftrag', /Alleinauftrag/], ['immobilienbewertung', /Immobilienbewertung/], ['ki-slop', /KI-Slop/], ['llm', /Sprachmodelle?\b/]];
const inEnglish = new Set(['bei-chatgpt-gefunden-werden', 'mehr-eigentuemeranfragen-makler', 'studie-wen-chatgpt-empfiehlt', 'studie-website-fehler', 'was-kostet-geo-optimierung', 'was-kostet-ki-telefonassistent']);
function explain(html, slug) {
  if (inEnglish.has(slug)) return html;
  let n = 0;
  for (const [term, re] of words) {
    if (n >= 6) break; if (html.includes(`/glossar/${term}"`)) continue;
    let done = false;
    html = html.replace(/<(p|li)>([\s\S]*?)<\/\1>/g, (all, tag, inner) => {
      if (done || /<a /.test(inner)) return all;
      const next = inner.replace(re, (w) => { done = true; return `<a href="/glossar/${term}">${w}</a>`; });
      return `<${tag}>${next}</${tag}>`;
    });
    if (done) n++;
  }
  return html;
}

function parse(file) {
  const raw = fs.readFileSync(path.join(dir, file), 'utf8');
  // The front matter is plain "key: value" lines. Values contain colons, so this is not parsed as YAML.
  const m = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(raw);
  if (!m) throw new Error(`No front matter in ${file}`);
  const data = {};
  for (const line of m[1].split('\n')) { const i = line.indexOf(':'); if (i > 0) data[line.slice(0, i).trim()] = line.slice(i + 1).trim(); }
  const content = m[2];
  const [bodyPart, rest = ''] = content.split('---SOURCES---');
  const [sources = '', faqPart = ''] = rest.split('---FAQ---');
  const faq = [];
  for (const m of faqPart.matchAll(/Q:\s*(.+?)\s*\nA:\s*([\s\S]+?)(?=\nQ:|$)/g)) faq.push({ q: m[1].trim(), a: m[2].trim() });
  // Many texts end with the same questions that open in the list below. Keep them once and keep any closing paragraph.
  const plain = (t) => t.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  const qs = new Set(faq.map((x) => plain(x.q)));
  const once = bodyPart.replace(/<h2>\s*Häufige Fragen[^<]*<\/h2>([\s\S]*?)(?=<h2|$)/, (all, sec) => {
    const parts = sec.split(/(?=<h3>)/); const lead = parts.shift(); const keep = [];
    for (const x of parts) { const m = /<h3>([\s\S]*?)<\/h3>([\s\S]*)/.exec(x); if (!qs.has(plain(m[1]))) return all; const ps = m[2].match(/<(p|ul|ol)>[\s\S]*?<\/\1>/g) || []; keep.push(...ps.slice(1).filter((t) => /Mango Studio|href="\/(leistungen|kostenloser-check|preise)/.test(t))); }
    return parts.length ? (keep.length ? `<h2>So helfen wir Ihnen</h2>${keep.join('')}` : '') : all;
  });
  // Tables scroll sideways on phones instead of breaking the page.
  const body = once.trim().replace(/<table>/g, '<div class="ar-tbl"><table>').replace(/<\/table>/g, '</table></div>');
  // On phones a table with three or more columns becomes a list; every cell knows the name of its column.
  const labelled = body.replace(/<div class="ar-tbl"><table>[\s\S]*?<\/table>/g, (t) => { const h = [...t.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map((m) => plain(m[1]).replace(/"/g, '&quot;')); return h.length < 3 || !/<thead/.test(t) ? t : t.replace('ar-tbl', 'ar-tbl is-3').replace(/<tbody>[\s\S]*<\/tbody>/, (b) => b.replace(/<tr>([\s\S]*?)<\/tr>/g, (_, r) => { let i = 0; return '<tr>' + r.replace(/<(td|th)([^>]*)>/g, (_, q, a) => `<${q}${a} data-l="${h[i++] || ''}">`) + '</tr>'; })); });
  return {
    slug: data.slug, name: data.name, category: data.category, categorySlug: (categories.find((c) => c.name === data.category) || {}).slug || slugify(data.category),
    seoTitle: data.seo_title, description: data.meta_description || desc(data.answer), answer: data.answer,
    readingTime: data.reading_time, offerPage: data.offer_page, writtenOn: String(data.written_on), date: iso(data.written_on), updatedOn: data.updated_on ? String(data.updated_on) : '', changed: iso(data.updated_on || data.written_on), cover: String(data.cover_words || '').split('|').map((x) => x.trim()),
    body: explain(labelled, data.slug), sources: sources.trim(), faq,
  };
}

export function getArticles() {
  const n = {};
  return fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map(parse)
    .sort((a, b) => (b.date || '').localeCompare(a.date || '') || a.name.localeCompare(b.name, 'de'))
    .map((a) => { n[a.categorySlug] = (n[a.categorySlug] ?? -1) + 1; return { ...a, coverIndex: n[a.categorySlug] }; });
}

export const categories = [
  { slug: 'ki-und-sicherheit', name: 'KI und Sicherheit' },
  { slug: 'software-und-automatisierung', name: 'Software und Automatisierung' },
  { slug: 'sichtbarkeit', name: 'Sichtbarkeit in Google und KI' },
  { slug: 'websites-und-werbung', name: 'Websites und Werbung' },
  { slug: 'branchen', name: 'Branchen' },
];
export function getCategories() { return categories; }
