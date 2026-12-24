// Every client result on the site comes from this list: homepage, results page, case studies, industry and service pages.
import { storyOf } from './stories.js';
const M = '/m/';
const S = (slug) => `/leistungen/${slug}`;
const chip = {
  'Website': S('websites'), 'Sichtbarkeit in Google und KI': S('sichtbarkeit-google-ki'), 'Google und KI': S('sichtbarkeit-google-ki'),
  'Google Ads': S('google-ads'), 'Google-Profil': S('sichtbarkeit-google-ki'), 'KI-Übersetzer': S('ki-software'), 'PR-Dashboard': S('unternehmenssoftware'),
  'Kassensystem': S('unternehmenssoftware'), 'Online-Shop': S('websites'), 'Shopify-Ausbau': S('websites'), 'Abo': S('vertrieb-und-marketing'),
  'Newsletter': S('vertrieb-und-marketing'), 'Content-System': S('vertrieb-und-marketing'), 'Kurzvideos': S('vertrieb-und-marketing'), 'Social Media': S('vertrieb-und-marketing'),
};
export const chipUrl = (n) => chip[n];

export const cases = [
  { photo: M + 'sammatz-waldsee.webp', slug: 'michaelshof-sammatz', client: 'Michaelshof Sammatz', country: 'Deutschland', logo: M + '6af625a4dd3f802be2147292-logo-michaelshof-sammatz-ink-9fcbb1.svg', panel: 'sun', built: 'Vier Lösungen für einen Hof mit über 300 Mitarbeitern', chips: [], gain: '', gainText: 'Finanz-Dashboard, Übersetzer für Bücher, PR-Dashboard und ein Shop für den Notfall.', tags: ['KI und Software'] },
  { photo: M + 'sammatz-waldsee.webp', slug: 'sammatz-finanz-dashboard', client: 'Michaelshof Sammatz', country: 'Deutschland', logo: M + '6af625a4dd3f802be2147292-logo-michaelshof-sammatz-ink-9fcbb1.svg', panel: 'sun', built: 'Finanz-Dashboard für alle Verträge und Zahlungen', chips: [], gain: '', gainText: 'Was fällig ist, was ausläuft und was eine Entscheidung braucht, auf einem Bildschirm.', tags: ['KI und Software'] },
  { photo: M + 'sammatz-waldsee.webp', slug: 'sammatz-buch-uebersetzer', client: 'Michaelshof Sammatz', country: 'Deutschland', logo: M + '6af625a4dd3f802be2147292-logo-michaelshof-sammatz-ink-9fcbb1.svg', panel: 'sun', built: 'KI-Übersetzer für ganze Bücher', chips: [], gain: '15-mal schneller', gainText: 'Ein Buch ist jetzt in rund einer Stunde übersetzt statt in 15 Stunden.', tags: ['KI und Software'] },
  { photo: M + 'sammatz-waldsee.webp', slug: 'sammatz-pr-dashboard', client: 'Michaelshof Sammatz', country: 'Deutschland', logo: M + '6af625a4dd3f802be2147292-logo-michaelshof-sammatz-ink-9fcbb1.svg', panel: 'sun', built: 'PR-Dashboard mit Empfehlungen für jede Woche', chips: [], gain: '', gainText: 'Bewertungen, Kommentare und Presse auf einen Blick.', tags: ['KI und Software'] },
  { photo: M + 'foto-landschaft.webp', slug: 'sammatz-pavone-shop', client: 'Pavone', country: 'Deutschland', logo: M + '6af625a4dd3f802be2147292-logo-michaelshof-sammatz-ink-9fcbb1.svg', panel: 'sun', built: 'Notfall-Shop auf Shopify', chips: [], gain: '', gainText: 'Schnell eingerichtet, damit der Laden weiter verkaufen konnte.', tags: ['KI und Software'] },
  {
    photo: M + 'foto-kaffeebohnen.webp', slug: 'juan-valdez-nz', client: 'Juan Valdez', country: 'Neuseeland', logo: M + '6af8714cd998f1596d857b42-r19-logo-juan-valdez-nz-ink-7d8b4f.svg', sq: true,
    panel: 'red', ui: { t: 'Kaffee-Abo', b: 'AKTIV', rows: [['Alle 4 Wochen', 'Medium Roast'], ['Nächste Lieferung', 'geplant', 2]] },
    built: 'Neuer Online-Shop und Kaffee-Abo in Neuseeland', chips: ['Shopify-Ausbau', 'Abo', 'Newsletter', 'Google und KI'],
    gain: 'Laufend betreut', gainText: 'Wir bauen den Shop Monat für Monat weiter aus, mit Abo, Newsletter und neuen Seiten.', tags: ['Sichtbarkeit', 'Marketing'],
  },
  {
    photo: M + 'foto-kamera.webp', slug: 'your-web-team', client: 'Your Web Team', country: 'Neuseeland', logo: M + '6af8714cbbd12af8ea23d092-r19-logo-your-web-team-ink-7d506d.svg',
    panel: 'ink', ui: { t: 'Videoplan', b: 'DIESE WOCHE', rows: [['Mo · Kurzvideo', 'live', 2], ['Mi · Kurzvideo', 'live', 2], ['Fr · Kurzvideo', 'geplant']] },
    built: 'Ein Videosystem, das jede Woche Inhalte liefert', chips: ['Content-System', 'Kurzvideos', 'Social Media'],
    gain: 'Jede Woche neue Videos', gainText: 'Wir haben die Kurzvideos geplant, geschnitten und veröffentlicht.', tags: ['Marketing'],
  },
  {
    slug: 'fischer-geserich', client: 'Fischer & Geserich', country: 'Deutschland', logo: M + '6af8714b03f075364cdab88f-r19-logo-fischer-geserich-ink-2870ad.svg',
    panel: 'sun', ui: { t: 'Website', b: 'ONLINE', rows: [['Seiten für jeden Berliner Bezirk', '', 1], ['Antworten auf häufige Fragen', '', 1]] },
    built: 'Neue Website für ein Berliner Maklerbüro, mit 30 Gebietsseiten', chips: ['Website', 'Sichtbarkeit in Google und KI'], tags: ['Websites', 'Sichtbarkeit'],
  },
  {
    slug: 'autorenexpress', client: 'Autorenexpress', country: 'Deutschland', logo: M + '6af8714c4191fdadf3cd693b-r19-logo-autorenexpress-ink-6e7f58.svg',
    panel: 'ember', ui: { t: 'Anlässe', b: 'NEU', rows: [['Geburtstag', '', 1], ['Hochzeit', '', 1], ['Ruhestand', '', 1], ['Brief-Abo', '', 1]] },
    built: 'Seiten für jeden Geschenkanlass und ein Brief-Abo', chips: ['Sichtbarkeit in Google und KI', 'Website'],
    gain: 'Neun neue Seiten', gainText: 'auf denen Kunden direkt für ihren Anlass bestellen.', tags: ['Sichtbarkeit', 'Websites'],
  },
  {
    photo: M + 'foto-hamburg-rathaus.webp', slug: 'hanseherz-immobilien', client: 'HanseHerz Immobilien', country: 'Deutschland', logo: M + '6af625a42c245e5df22c52df-logo-hanseherz-immobilien-ink-9883ad.svg',
    panel: 'ink', ui: { t: 'Stadtteile', b: 'ONLINE', rows: [['Eimsbüttel', '', 1], ['Winterhude', '', 1], ['Barmbek', '', 1], ['+ 27 weitere', '']] },
    built: 'Website und Google-Profil für eine Hamburger Maklerin', chips: ['Website', 'Sichtbarkeit in Google und KI', 'Google-Profil'], tags: ['Websites', 'Sichtbarkeit'],
  },
  {
    photo: M + 'bielefeld.webp',    slug: 'immobilien-klose', client: 'Immobilien Klose', country: 'Deutschland', logo: M + '6af625a4e08c56639d89bd46-logo-immobilien-klose-ink-fa98a9.svg',
    panel: 'sun', ui: { t: 'Gewerbeobjekte', b: 'NEU', rows: [['Standortanalyse', '', 1], ['Referenzen', '', 1], ['Objektseiten', '', 1]] },
    built: 'Eigene Seiten für Praxisimmobilien in Bielefeld', chips: ['Website', 'Sichtbarkeit in Google und KI'], tags: ['Websites', 'Sichtbarkeit'],
  },
  {
    slug: 'daniel-schuetz', client: 'Daniel Schütz', country: 'Deutschland', logo: M + '6af625a48cad0e7196044189-logo-daniel-schuetz-ink-68cf7d.svg',
    panel: 'ink', ui: { t: 'Kampagne', b: 'ONLINE', rows: [['7 Seiten', '', 1], ['Programm', '', 1], ['Termine', '', 1]] },
    built: 'Kampagnen-Website für eine Bürgermeisterwahl', chips: ['Website', 'Sichtbarkeit in Google und KI'], tags: ['Websites'],
  },
  {
    slug: 'new-habits-new-hope', client: 'New Habits, New Hope', country: 'USA', word: 'New Habits, New Hope',
    panel: 'sun', ui: { t: 'Website', b: 'ONLINE', rows: [['Programm', '', 1], ['Über uns', '', 1], ['Kontakt', '', 1]] },
    built: 'Website für New Habits, New Hope von Yasmín Goetz', chips: ['Website'], tags: ['Websites'],
  },
  {
    slug: 'cargobolt', client: 'Cargobolt', country: 'Slowakei', logo: M + '6af8714b1618a4be890bc4d1-r19-logo-cargobolt-ink-240e8d.svg',
    panel: 'ember', ui: { t: 'Google Ads', b: 'AKTIV', rows: [['Expressfracht', '', 1], ['B2B', '', 1], ['Deutschland und Österreich', '', 1]] },
    built: 'Neustart der Google-Ads-Kampagnen für einen Expresskurier im B2B-Transport', chips: ['Google Ads'], tags: ['Marketing'],
  },
  {
    slug: 'maak-immobilien', client: 'Maak Immobilien', country: 'Deutschland', logo: M + '6af625a4c3e3eda5fd90c668-logo-maak-immobilien-ink-ce6d0d.svg', sq: true,
    panel: 'ember', ui: { t: 'Texte', b: 'IN ARBEIT', rows: [['Elbvororte', '', 1], ['Verkauf', '', 1], ['Bewertung', '', 1]] },
    built: 'Neue Texte und Google-Profil für ein Maklerbüro in den Hamburger Elbvororten', chips: ['Sichtbarkeit in Google und KI', 'Google-Profil'], tags: ['Sichtbarkeit'],
  },
  {
    slug: 'calla-ref', client: 'Calla REF', country: 'Österreich', logo: M + '6b1af2130d4aaec6ff0ccc38-r24-logo-calla-ref-ink-f0e257.svg',
    panel: 'sun', ui: { t: 'Antworten', b: '3 SPRACHEN', rows: [['Deutsch', '', 1], ['Englisch', '', 1], ['Rumänisch', '', 1]] },
    built: 'Sichtbarkeit in drei Sprachen für eine Pilates-App aus Wien', chips: ['Sichtbarkeit in Google und KI'], tags: ['Sichtbarkeit'],
  },
  {
    slug: 'the-jetset-society', client: 'The Jetset Society', country: 'Österreich', logo: M + '6b1af214455f1735ee4cf07d-r24-logo-jetset-society-ink-3fc843.svg',
    panel: 'ember', ui: { t: 'Anfragen', b: 'NEU', rows: [['Hochzeit', '', 1], ['Firmenfeier', '', 1], ['Gala', '', 1]] },
    built: 'Sichtbarkeit für eine Liveband im Raum Wien', chips: ['Sichtbarkeit in Google und KI'], tags: ['Sichtbarkeit'],
  },
].map((c) => ({ ...c, href: storyOf[c.slug] ? `/ergebnisse/${c.slug}` : undefined }));

for (const c of cases) if (!c.photo) c.photo = M + 'case-' + c.slug + '.webp';
export const byslug = Object.fromEntries(cases.map((c) => [c.slug, c]));

// Cards about what Mango runs itself, for services without a client example.
export const own = (text, t = 'Wir nutzen selbst, was wir bauen') => ({ own: true, client: 'Mango Studio', country: 'Eigener Einsatz', word: 'Mango Studio', panel: 'ink', ui: { t: 'Im eigenen Einsatz', b: 'TÄGLICH', rows: [['Lead-Radar', '', 1], ['CRM', '', 1], ['KI-Assistenten', '', 1]] }, built: t, chips: [], gainText: text });
