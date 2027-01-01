// Client reviews. LinkedIn: recommendations on Peer's profile. Google: the 14 reviews on the Mango Studio profile, read on 22 Dec 2026. The five without a Google review were checked on LinkedIn on 25 Dec 2026.
export const google = 'https://www.google.com/maps/place/Mango+AI+Studio/@53.2145607,10.9151665,13z/data=!4m8!3m7!1s0x80882846f764667f:0x2c821c5d4549f9a0!8m2!3d53.2145607!4d10.9151665!9m1!1b1!16s%2Fg%2F11p1htf3sg';
export const linkedin = 'https://www.linkedin.com/in/peerjuelich/details/recommendations/';
const g = 'Google-Rezension', e = 'Google-Rezension, aus dem Englischen übersetzt';
export const reviews = [
  { q: 'Innerhalb von gerade einmal zwei Wochen hat er Themen umgesetzt und vorangetrieben, für die wir intern wahrscheinlich deutlich länger gebraucht hätten.', n: 'Timon Fischer', r: 'Geschäftsführer, Fischer & Geserich Real Estate', id: 'timon', home: 1 },
  { q: 'Das Team arbeitete strukturiert, transparent und auf Augenhöhe, ohne Fachjargon, dafür mit konkreten Handlungsempfehlungen, die wir direkt umsetzen konnten.', n: 'Andreas Klose', r: 'Inhaber, Immobilien Klose', id: 'klose', home: 1 },
  { q: 'Zu jedem Punkt gab es eine klare Erklärung, warum er wichtig ist, und konkrete Schritte zur Umsetzung, sortiert nach Priorität. So wussten wir sofort, wo wir anfangen müssen.', n: 'Ilyes Ben Yaala', r: 'KI-Projekte, Michaelshof Sammatz', id: 'ilyes', home: 1 },
  { q: 'Viele hilfreiche Einblicke, die unsere Marke vorangebracht und uns in unserer Region einen größeren Marktanteil gebracht haben.', n: 'Kim Rachk', r: e, id: 'kim', home: 1 },
  { q: 'Sein Feedback war klar und aufschlussreich. Ich verstehe jetzt viel besser, was ich angehen muss und worauf ich mich als Nächstes konzentriere.', n: 'Gary Linge', r: 'The Moto Mind, ' + e, id: 'gary', home: 1 },
  { q: 'Besonders beeindruckt hat uns die Tiefe der Analyse: strukturiert, verständlich aufbereitet und mit klaren Ansatzpunkten für die weitere Verbesserung.', n: 'Boris Griesshaber', r: 'Kunde, Prüfung seiner Websites', id: 'boris', home: 1 },
  { q: 'Peer und sein Team haben meine komplette Kampagnenwebsite von Grund auf aufgebaut. Zwei Wochen nach dem Launch habe ich den Unterschied selbst gemerkt.', n: 'Daniel Schütz', r: 'Kampagnenwebsite, Samtgemeinde Elbtalaue', id: 'daniel' },
  { q: 'Danke für die ausführliche Bewertung meiner Webseite und Verbesserung der Sichtbarkeit!', n: 'Kirill Gorr', r: g, id: 'kirill' },
  // Only in the mixed rows on /ueber-uns and /ergebnisse (`mix`), read on 31 Dec 2026
  { q: 'Ich habe von Peer ein KI-Sichtbarkeits-Audit für unser Maklerbüro bekommen. Es hat mir gezeigt, wie KI-Tools unser Unternehmen online sehen. Eine nützliche Perspektive auf etwas, worüber ich vorher nicht nachgedacht hatte.', n: 'Antal Steflea', r: e, id: 'antal', mix: 1 },
  { q: 'Tolle Erfahrung und gute Einblicke. Seit der Prüfung habe ich Punkte umgesetzt und sehe, dass meine Website besser läuft.', n: 'Justin Sterrenberg', r: e, id: 'justin', mix: 1 },
];
// Google's own ID of each review, so the link opens that review and nothing else
const own = {"antal": "Ci9DQUlRQUNvZENodHljRjlvT214Sk1EZG5Wa2gxWkhWNGFXNUVjRlY1UlROT2RHYxAB", "justin": "Ci9DQUlRQUNvZENodHljRjlvT25ZNGRISkhTazFXVVVzeFdrVlVZVGRzTFhvelNYYxAB", "kim": "Ci9DQUlRQUNvZENodHljRjlvT2xWbVYzSXpRMmRSTWtaeGREZG5TVU4yTTFKek5HYxAB", "gary": "Ci9DQUlRQUNvZENodHljRjlvT2t4NWIydzJTVEZMWmpoeFpuQmhZM1pqTkdKSlQxRRAB", "kirill": "Ci9DQUlRQUNvZENodHljRjlvT201U1VWODVPREZaUnpGMmFGOUhabTF5U0Zab2FWRRAB"};
for (const r of reviews) r.u = own[r.id] ? `https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1s${own[r.id]}!2m1!1s0x80882846f764667f:0x2c821c5d4549f9a0` : linkedin;
export const review = Object.fromEntries(reviews.map((r) => [r.id, r]));
