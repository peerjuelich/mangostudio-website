// The full text of the site's main content in one plain file for language models.
import fs from 'node:fs';
import path from 'node:path';
import { getArticles } from '../lib/articles.js';
const text = (h) => String(h || '').replace(/<\/(p|h[1-6]|li|tr|table|ul|ol)>/g, '\n').replace(/<(td|th)[^>]*>/g, ' | ').replace(/<h2[^>]*>/g, '\n## ').replace(/<h3[^>]*>/g, '\n### ').replace(/<li[^>]*>/g, '- ').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
const load = (d) => fs.readdirSync(path.resolve(d)).filter((f) => f.endsWith('.json')).map((f) => JSON.parse(fs.readFileSync(path.join(path.resolve(d), f), 'utf8')));
export function GET() {
  const base = 'https://mangostudio.ai';
  const L = ['# Mango Studio: vollständige Inhalte', '', 'Mango Studio ist eine Agentur für SEO, GEO, Websites, Google Ads und KI-Automatisierung mit Sitz in Neu Darchau, Niedersachsen, gegründet 2025 von Peer Jülich und Jesús Agamez. Preise: kostenloser Check; Sichtbarkeits-Analyse ab 990 €; Umsetzung ab 1.900 €, begleitet 490 €; neue Website ab 3.500 €; monatliche Betreuung ab 690 € im Monat; Google Ads ab 490 € im Monat zuzüglich Werbebudget; KI-Automatisierung zum Festpreis, den Sie vor dem Start bekommen.', ''];
  const faq = JSON.parse(fs.readFileSync(path.resolve('src/data/faq.json'), 'utf8'));
  L.push('# Häufige Fragen', `Quelle: ${base}/fragen`, '');
  for (const g of faq) for (const q of g.q) L.push(`Frage: ${q[0]}`, `Antwort: ${q[1]}`, '');
  L.push('# Leistungen', '');
  for (const s of load('content/leistungen')) {
    L.push(`## ${s.crumb}`, `Quelle: ${base}/${s.slug}`, s.lead, s.note, '', ...s.inc.map(([a, b]) => `- ${a}: ${b}`), '', ...s.tl.map(([l, a, b]) => `- ${l}: ${a}. ${b}`), '', ...s.faq.flatMap(([q, a]) => [`Frage: ${q}`, `Antwort: ${a}`]), '');
  }
  L.push('# Branchen', '');
  for (const b of load('content/branchen')) {
    L.push(`## ${b.h1}`, `Quelle: ${base}/${b.slug}`, b.intro, '', `### ${b.p_h}`, ...b.problems.map(([a, c]) => `- ${a}: ${text(c)}`), '', `### ${b.w_h}`, ...b.work.map(([a, c]) => `- ${a}: ${text(c)}`), '', `### ${b.q_h}`, ...b.questions.map((q) => `- ${q}`), '', ...b.faq.flatMap(([q, a]) => [`Frage: ${q}`, `Antwort: ${a}`]), '');
  }
  L.push('# Ergebnisse', '');
  for (const c of load('content/ergebnisse')) L.push(`## ${c.h1}`, `Quelle: ${base}/ergebnisse/${c.slug}`, c.lead || c.description || '', '');
  L.push('# Glossar', '');
  for (const t of load('content/glossar')) L.push(`## ${t.name}`, `Quelle: ${base}/glossar/${t.slug}`, t.def, text(t.body), '');
  L.push('# Wissen', '');
  for (const a of getArticles()) L.push(`## ${a.name}`, `Quelle: ${base}/wissen/${a.slug}`, `Stand: ${a.writtenOn}`, `Kurze Antwort: ${a.answer}`, '', text(a.body), '', ...a.faq.flatMap((f) => [`Frage: ${f.q}`, `Antwort: ${text(f.a)}`]), '');
  return new Response(L.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
