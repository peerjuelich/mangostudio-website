// A plain map of the site for language models: every main page with one line on what it holds.
import fs from 'node:fs';
import path from 'node:path';
import { getArticles } from '../lib/articles.js';

export function GET() {
  const base = 'https://mangostudio.ai';
  const dir = path.resolve('content/branchen');
  const branchen = fs.readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')));
  const L = [];
  L.push('# Mango Studio', '');
  L.push('> Mango Studio ist eine Agentur für Unternehmen in Deutschland, Österreich und der Schweiz, die bei Google und in KI-Antworten wie ChatGPT gefunden werden wollen. Leistungen: SEO und GEO, Websites, Google Ads und KI-Automatisierung. Gegründet von Peer Jülich und Jesús Agamez.', '');
  L.push('## Start', `- [Startseite](${base}/): Überblick über Leistungen, Branchen, Ergebnisse und Preise`, `- [Kostenloser Check](${base}/kostenloser-check): Wen empfiehlt ChatGPT heute statt Ihnen? Ergebnis in 24 Stunden`, '');
  L.push('## Leistungen', `- [Leistungen](${base}/leistungen): alle vier Leistungen mit Preisen`, `- [So arbeiten wir](${base}/so-arbeiten-wir): vier Schritte mit offenen Preisen und was Sie in jedem bekommen`, `- [Häufige Fragen](${base}/fragen): Antworten zu SEO, GEO, Kosten und Zusammenarbeit`, `- [Preise](${base}/preise): Analyse ab 990 €, Umsetzung ab 1.900 €, neue Website ab 3.500 €, Betreuung ab 690 € im Monat, Google Ads ab 490 € im Monat`,
    `- [Sichtbarkeits-Analyse](${base}/sichtbarkeits-analyse): wer statt Ihnen bei Google und ChatGPT genannt wird und warum`, `- [Websites](${base}/websites): neue Websites und Überarbeitungen, mit Beispielen`, `- [Google Ads](${base}/google-ads): Anzeigen bei Google, gemessen an Anfragen`, `- [KI-Automatisierung und Radare](${base}/ki-automatisierung): Werkzeuge, die neue Kunden melden und Büroarbeit abnehmen`, '');
  L.push('## Branchen', ...branchen.map((b) => `- [${b.crumb}](${base}/${b.slug}): ${b.description}`), '');
  L.push('## Ergebnisse und Studie', `- [Ergebnisse](${base}/ergebnisse): Kundenprojekte mit Zahlen`, `- [KI-Empfehlungsstudie 2026](${base}/studien/ki-empfehlungsstudie-2026): 932 KI-Antworten ausgewertet, wen ChatGPT und Google empfehlen und warum`, '');
  L.push('## Wissen', ...getArticles().map((a) => `- [${a.name}](${base}/wissen/${a.slug}): ${a.answer || a.meta_description || ''}`.trim()), '');
  L.push('## Glossar', `- [Glossar](${base}/glossar): 25 Begriffe rund um SEO, GEO und KI-Sichtbarkeit, einfach erklärt`, '');
  L.push('## Vollständige Inhalte', `- [llms-full.txt](${base}/llms-full.txt): alle Texte der Website in einer Datei`, '');
  L.push('## Über uns', `- [Über uns](${base}/ueber-uns): die Gründer und wie wir arbeiten`, `- [Was die KI über uns sagt](${base}/was-die-ki-ueber-uns-sagt): vier Fragen an ChatGPT und Google über Mango Studio, mit Datum und Ergebnis`, `- [Daten und KI](${base}/daten-und-ki): was Kunden gehört, wo KI eingesetzt wird, wer freigibt`, `- [Kontakt](${base}/kontakt): WhatsApp, Telefon und E-Mail`, `- [Impressum](${base}/impressum)`, '');
  return new Response(L.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
