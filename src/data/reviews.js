// Client reviews. LinkedIn: recommendations on Peer's profile. Google: the 14 reviews on the Mango Studio profile, read on 22 Dec 2026.
const g = 'Google-Rezension', e = 'Google-Rezension, aus dem Englischen übersetzt';
export const reviews = [
  { q: 'Innerhalb von gerade einmal zwei Wochen hat er Themen umgesetzt und vorangetrieben, für die wir intern wahrscheinlich deutlich länger gebraucht hätten.', n: 'Timon Fischer', r: 'Geschäftsführer, Fischer & Geserich Real Estate', id: 'timon', home: 1 },
  { q: 'Das Team arbeitete strukturiert, transparent und auf Augenhöhe, ohne Fachjargon, dafür mit konkreten Handlungsempfehlungen, die wir direkt umsetzen konnten.', n: 'Andreas Klose', r: 'Inhaber, Immobilien Klose', id: 'klose', home: 1 },
  { q: 'Zu jedem Punkt gab es eine klare Erklärung, warum er wichtig ist, und konkrete Schritte zur Umsetzung, sortiert nach Priorität. So wussten wir sofort, wo wir anfangen müssen.', n: 'Ilyes Ben Yaala', r: 'KI-Projekte, Michaelshof Sammatz', id: 'ilyes', home: 1 },
  { q: 'Viele hilfreiche Einblicke, die unsere Marke vorangebracht und uns in unserer Region einen größeren Marktanteil gebracht haben.', n: 'Kim Rachk', r: e, id: 'kim', home: 1 },
  { q: 'Sein Feedback war klar und aufschlussreich. Ich verstehe jetzt viel besser, was ich angehen muss und worauf ich mich als Nächstes konzentriere.', n: 'Gary Linge', r: 'The Moto Mind, ' + e, id: 'gary', home: 1 },
  { q: 'Besonders beeindruckt hat uns die Tiefe der Analyse: strukturiert, verständlich aufbereitet und mit klaren Ansatzpunkten für die weitere Verbesserung.', n: 'Boris Griesshaber', r: 'Kunde, SEO- und GEO-Audit', id: 'boris', home: 1 },
  { q: 'Peer und sein Team haben meine komplette Kampagnenwebsite von Grund auf aufgebaut. Zwei Wochen nach dem Launch habe ich den Unterschied selbst gemerkt.', n: 'Daniel Schütz', r: 'Kampagnenwebsite, Samtgemeinde Elbtalaue', id: 'daniel' },
  { q: 'Danke für die ausführliche Bewertung meiner Webseite und Verbesserung der Sichtbarkeit!', n: 'Kirill Gorr', r: g, id: 'kirill' },
];
export const review = Object.fromEntries(reviews.map((r) => [r.id, r]));
