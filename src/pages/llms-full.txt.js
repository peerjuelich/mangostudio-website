// The full text of the site's main content in one plain file for language models.
import fs from 'node:fs';
import path from 'node:path';
import { getArticles } from '../lib/articles.js';
import services from '../../content/services.json';
import { cases } from '../data/cases.js';
import { landing } from '../data/landing.js';
import { demoPages } from '../data/demo-pages.js';
import { stories, storyOf } from '../data/stories.js';
const text = (h) => String(h || '').replace(/<\/(p|h[1-6]|li|tr|table|ul|ol)>/g, '\n').replace(/<(td|th)[^>]*>/g, ' | ').replace(/<h2[^>]*>/g, '\n## ').replace(/<h3[^>]*>/g, '\n### ').replace(/<li[^>]*>/g, '- ').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
const load = (d) => fs.readdirSync(path.resolve(d)).filter((f) => f.endsWith('.json')).map((f) => JSON.parse(fs.readFileSync(path.join(path.resolve(d), f), 'utf8')));
export function GET() {
  const base = 'https://mangostudio.ai';
  const L = ['# Mango Studio: vollständige Inhalte', '', 'Mango Studio baut KI-Software, Automatisierungen, CRM-Systeme, Websites und Werbung für Unternehmen, die wachsen wollen. Sitz in Neu Darchau, Niedersachsen, gegründet 2025 von Peer Jülich und Jesús Agamez. Sie bekommen vor dem Start einen Festpreis.', ''];
  const faq = JSON.parse(fs.readFileSync(path.resolve('src/data/faq.json'), 'utf8'));
  L.push('# Häufige Fragen', `Quelle: ${base}/fragen`, '');
  for (const g of faq) for (const q of g.q) L.push(`Frage: ${q[0]}`, `Antwort: ${q[1]}`, '');
  L.push('# Leistungen', '');
  for (const s of services) L.push(`## ${s.name}`, `Quelle: ${base}/leistungen/${s.slug}`, s.lead, '', ...s.build.map(([t, d, g]) => `- ${t}: ${d} ${g}`), '', ...s.faq.flatMap(([q, a]) => [`Frage: ${q}`, `Antwort: ${a}`]), '');
  L.push('# Branchen', '');
  for (const b of JSON.parse(fs.readFileSync(path.resolve('content/industries.json'), 'utf8'))) L.push(`## ${text(b.h1)}`, `Quelle: ${base}/${b.slug}`, b.lead || b.intro || '', '', ...(b.build || []).map(([t, d, g]) => `- ${t}: ${d} ${g || ''}`), '', ...(b.faq || []).flatMap(([q, a]) => [`Frage: ${q}`, `Antwort: ${a}`]), '');
  L.push('# Einzelne Themen und Regionen', '');
  for (const l of landing) L.push(`## ${l.h}`, `Quelle: ${base}/${l.s}`, l.l, '', `Frage: ${l.q}`, `Antwort: ${l.a}`, '', ...l.inc.map(([t, d]) => `- ${t}: ${d}`), '', ...l.pr.map(([n, v]) => `- ${n}: ${v}`), '', ...l.f.flatMap(([q, a]) => [`Frage: ${q}`, `Antwort: ${a}`]), '');
  L.push('# Kundenergebnisse', '');
  for (const s of stories) L.push(`## ${s.client}: ${s.h}`, `Quelle: ${base}/ergebnisse/${s.slug}`, s.lead, '', s.who, s.why, '', ...s.parts.map(([t, d]) => `- ${t}: ${d}`), '');
  L.push('## Weitere Kunden', ...cases.filter((c) => !storyOf[c.slug]).map((c) => `- ${c.client}, ${c.country}: ${c.built}`), '');
  L.push('# Demos', ''); for (const d of demoPages) L.push(`## ${d.h}`, `Quelle: ${base}/demos/${d.s}`, d.l, '', `Frage: ${d.q}`, `Antwort: ${d.a}`, ...d.st.map(([h, p]) => `- ${h}: ${p}`), ...d.pr.map(([n, p, w]) => `- Preis ${n}: ${p}. ${w}`), ...d.f.flatMap(([q, a]) => [`Frage: ${q}`, `Antwort: ${a}`]), '');
  L.push('# Glossar', '');
  for (const t of load('content/glossar')) L.push(`## ${t.name}`, `Quelle: ${base}/glossar/${t.slug}`, t.def, text(t.body), '');
  L.push('# Insights', '');
  for (const a of getArticles()) L.push(`## ${a.name}`, `Quelle: ${base}/wissen/${a.slug}`, `Kurze Antwort: ${a.answer}`, '', text(a.body), '', ...a.faq.flatMap((f) => [`Frage: ${f.q}`, `Antwort: ${text(f.a)}`]), '');
  return new Response(L.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
