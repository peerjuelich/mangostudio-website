import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve('content/wissen');

export const slugify = (s) =>
  s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/&/g, ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// "15.12.2026" -> "2026-12-15"
const iso = (d) => { const m = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(String(d || '').trim()); return m ? `${m[3]}-${m[2]}-${m[1]}` : null; };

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
  // Tables scroll sideways on phones instead of breaking the page.
  const body = bodyPart.trim().replace(/<table>/g, '<div class="ar-tbl"><table>').replace(/<\/table>/g, '</table></div>');
  return {
    slug: data.slug, name: data.name, category: data.category, categorySlug: slugify(data.category),
    seoTitle: data.seo_title, description: data.meta_description, answer: data.answer,
    readingTime: data.reading_time, offerPage: data.offer_page, writtenOn: String(data.written_on), date: iso(data.written_on),
    body, sources: sources.trim(), faq,
  };
}

export function getArticles() {
  return fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map(parse)
    .sort((a, b) => (b.date || '').localeCompare(a.date || '') || a.name.localeCompare(b.name, 'de'));
}

export function getCategories() {
  const map = new Map();
  for (const a of getArticles()) map.set(a.categorySlug, a.category);
  return [...map].map(([slug, name]) => ({ slug, name })).sort((a, b) => a.name.localeCompare(b.name, 'de'));
}
