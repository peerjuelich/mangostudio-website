// A plain map of the site for language models: every main page with one line on what it holds.
import { getArticles } from '../lib/articles.js';
import services from '../../content/services.json';
import { stories } from '../data/stories.js';
import { industries } from '../data/nav.js';
import { landing } from '../data/landing.js';
import { demoPages } from '../data/demo-pages.js';

export function GET() {
  const base = 'https://mangostudio.ai';
  const L = [];
  L.push('# Mango Studio', '');
  L.push('> Mango Studio baut KI-Software, Automatisierungen, CRM-Systeme, Websites und Werbung für Unternehmen, die wachsen wollen. Kunden in Deutschland, Österreich, der Slowakei, den USA, Kolumbien, Neuseeland und Australien. Gegründet von Peer Jülich und Jesús Agamez.', '');
  L.push('## Start', `- [Startseite](${base}/): was wir bauen, für welche Branchen und für welche Kunden`, `- [Website-Plan für 39 €](${base}/website-plan): 10 bis 20 Punkte für eine selbst gebaute Website, jeder mit fertigem Prompt, dazu ein eigener Claude Skill, der jeden Tag weiterprüft`, `- [Kostenloser Check](${base}/kostenloser-check): Wen empfiehlt ChatGPT statt Ihnen? Ergebnis kostenlos per WhatsApp`, `- [Preise](${base}/preise): Einstiegspreise der häufigsten Leistungen`, `- [Häufige Fragen](${base}/fragen)`, '');
  L.push('## Leistungen', `- [Alle Leistungen](${base}/leistungen)`, ...services.map((s) => `- [${s.name}](${base}/leistungen/${s.slug}): ${s.lead}`), '');
  L.push('## Branchen', ...industries.map(([n, d, u]) => `- [${n}](${base}${u}): ${d}`), '');
  L.push('## Demos zum Ausprobieren', `- [Alle Demos](${base}/demos)`, ...demoPages.map((d) => `- [${d.n}](${base}/demos/${d.s}): ${d.a}`), '');
  L.push('## Einzelne Themen und Regionen', ...landing.map((l) => `- [${l.city ? 'Webdesign und SEO in ' + l.city : l.c}](${base}/${l.s}): ${l.d}`), '');
  L.push('## Kundenergebnisse', `- [Kundenergebnisse](${base}/ergebnisse)`, ...stories.map((s) => `- [${s.client}](${base}/ergebnisse/${s.slug}): ${s.h}`), '');
  L.push('## Insights', ...getArticles().map((a) => `- [${a.name}](${base}/wissen/${a.slug}): ${a.answer || ''}`.trim()), '');
  L.push('## Glossar', `- [Glossar](${base}/glossar): Begriffe rund um KI, Software und Sichtbarkeit, einfach erklärt`, '');
  L.push('## Vollständige Inhalte', `- [llms-full.txt](${base}/llms-full.txt): alle Texte der Website in einer Datei`, '');
  L.push('## Über uns', `- [Über uns](${base}/ueber-uns): die Gründer und wie wir arbeiten`, `- [Kontakt](${base}/kontakt): Gespräch buchen, WhatsApp, Telefon und E-Mail`, `- [Impressum](${base}/impressum)`, '');
  return new Response(L.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
