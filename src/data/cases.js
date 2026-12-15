// Every client result on the site comes from this list: homepage, results page, case studies, industry and service pages.
const M = '/m/';
const S = (slug) => `/leistungen/${slug}`;
const chip = {
  'Website': S('websites'), 'Sichtbarkeit in Google und KI': S('sichtbarkeit-google-ki'), 'Google und KI': S('sichtbarkeit-google-ki'),
  'Google Ads': S('google-ads'), 'Google-Profil': S('sichtbarkeit-google-ki'), 'KI-Übersetzer': S('ki-software'), 'PR-Dashboard': S('unternehmenssoftware'),
  'Kassensystem': S('unternehmenssoftware'), 'Online-Shop': S('websites'), 'Shopify-Ausbau': S('websites'), 'Abo': S('vertrieb-und-marketing'),
  'Newsletter': S('vertrieb-und-marketing'), 'Content-System': S('vertrieb-und-marketing'), 'Kurzvideos': S('vertrieb-und-marketing'), 'Social Media': S('vertrieb-und-marketing'),
};
export const chipUrl = (n) => chip[n];

const steps4 = [
  ['Gespräch', 'Wir haben uns angesehen, was das Unternehmen bremst und was es erreichen will.'],
  ['Plan und Festpreis', 'Es gab einen klaren Plan, was wir bauen und zu welchem Preis.'],
  ['Bauen und einführen', 'Wir haben gebaut, getestet und das Team eingewiesen.'],
  ['Betreuen und verbessern', 'Wir sind geblieben und haben weiter verbessert.'],
];

export const cases = [
  {
    photo: M + 'foto-getreidefeld.webp', slug: 'michaelshof-sammatz', client: 'Michaelshof Sammatz', country: 'Deutschland', logo: M + '6af625a4dd3f802be2147292-logo-michaelshof-sammatz-ink-9fcbb1.svg',
    panel: 'sun', ui: { t: 'KI-Übersetzer', b: 'FERTIG', rows: [['Buch, 214 Seiten', 'übersetzt', 1], ['Englisch → Deutsch', '59 Min.']] },
    built: 'Software, Shop und PR für einen Hof mit über 300 Mitarbeitern', chips: ['KI-Übersetzer', 'PR-Dashboard', 'Kassensystem', 'Online-Shop'],
    gain: '15-mal schneller', gainText: 'Ein Buch ist jetzt in rund einer Stunde übersetzt statt in 15 Stunden.', tags: ['KI und Software', 'Websites', 'Marketing'],
    h1: 'Software, Shop und PR für einen Hof mit über 300 <em>Mitarbeitern.</em>',
    lead: 'Der Michaelshof Sammatz im Wendland ist Biohof, Gemeinschaft und Betrieb zugleich. Wir haben einen KI-Übersetzer für Bücher gebaut, ein PR-Dashboard, ein Kassensystem für den Markt und den Online-Shop, und wir haben den Hof eng durch eine große PR-Krise begleitet.',
    task: 'Ein Hof mit über 300 Mitarbeitern hat viele Aufgaben, die Zeit kosten: Bücher übersetzen, den Ruf im Blick behalten, im Markt kassieren und online verkaufen. Der Hof brauchte Werkzeuge, die zu seinem Alltag passen.',
    items: [
      ['KI-Übersetzer für Bücher', 'Ein ganzes Buch ist jetzt in rund einer Stunde übersetzt statt in 15 Stunden.'],
      ['Begleitung durch eine PR-Krise', 'Als der Hof in der Öffentlichkeit unter großem Druck stand, waren wir an seiner Seite und haben das Team durch die Krise begleitet.'],
      ['PR-Dashboard', 'Bewertungen, Kommentare und Presse auf einen Blick, jede Woche mit klaren Empfehlungen.'],
      ['Kassensystem für den Markt', 'Eine Kasse, die zum Verkauf auf dem Hof passt.'],
      ['Online-Shop', 'Arbeit am Online-Shop des Hofs, damit Kunden einfach online bestellen.'],
    ],
    quote: ['Zu jedem Punkt gab es eine klare Erklärung, warum er wichtig ist, und konkrete Schritte zur Umsetzung, sortiert nach Priorität. So wussten wir sofort, wo wir anfangen müssen.', 'Ilyes Ben Yaala', 'KI-Projekte, Michaelshof Sammatz'],
  },
  {
    photo: M + 'foto-kaffeebohnen.webp', slug: 'juan-valdez-nz', client: 'Juan Valdez', country: 'Neuseeland', logo: M + '6af8714cd998f1596d857b42-r19-logo-juan-valdez-nz-ink-7d8b4f.svg', sq: true,
    panel: 'red', ui: { t: 'Kaffee-Abo', b: 'AKTIV', rows: [['Alle 4 Wochen', 'Medium Roast'], ['Nächste Lieferung', 'geplant', 2]] },
    built: 'Online-Shop, Kaffee-Abo und Newsletter für kolumbianischen Kaffee', chips: ['Shopify-Ausbau', 'Abo', 'Newsletter', 'Google und KI'],
    gain: 'Laufend betreut', gainText: 'Wir bauen den Shop Monat für Monat weiter aus, mit Abo, Newsletter und neuen Seiten.', tags: ['Sichtbarkeit', 'Marketing'],
    h1: 'Mehr Bestellungen im eigenen Shop für kolumbianischen Kaffee in <em>Neuseeland.</em>',
    lead: 'Juan Valdez verkauft in Neuseeland Premium-Kaffee online. Wir haben den Shop ausgebaut, ein Kaffee-Abo und Newsletter eingerichtet und den Shop in Google sichtbarer gemacht.',
    task: 'Der Shop brauchte Kampagnen über das ganze Jahr und eine saubere technische Grundlage, damit Google und KI-Assistenten die Produkte finden.',
    items: [
      ['Saisonale Kampagnen', 'Newsletter und Aktionen zu Muttertag, Vatertag, dem kolumbianischen Unabhängigkeitstag und weiteren Anlässen.'],
      ['Kaffee-Abo', 'Kunden bekommen ihren Kaffee regelmäßig geliefert, ohne neu zu bestellen.'],
      ['Google Ads', 'Anzeigen für die Suchen, hinter denen eine Bestellung steht.'],
      ['Technische Grundlage für Google', 'Titel, Beschreibungen und Sitemap der Produktseiten, dazu der Zugang für KI-Assistenten.'],
    ],
  },
  {
    photo: M + 'foto-kamera.webp', slug: 'your-web-team', client: 'Your Web Team', country: 'Neuseeland', logo: M + '6af8714cbbd12af8ea23d092-r19-logo-your-web-team-ink-7d506d.svg',
    panel: 'ink', ui: { t: 'Videoplan', b: 'DIESE WOCHE', rows: [['Mo · Kurzvideo', 'live', 2], ['Mi · Kurzvideo', 'live', 2], ['Fr · Kurzvideo', 'geplant']] },
    built: 'Ein Videosystem, das jede Woche Inhalte liefert', chips: ['Content-System', 'Kurzvideos', 'Social Media'],
    gain: 'Jede Woche neue Videos', gainText: 'Wir haben die Kurzvideos geplant, geschnitten und veröffentlicht.', tags: ['Marketing'],
    h1: 'Ein Videosystem, das einer Agentur jede Woche <em>Reichweite</em> bringt.',
    lead: 'Your Web Team baut in Neuseeland Websites für Unternehmen. Wir haben ein System aufgebaut, mit dem jede Woche Kurzvideos entstehen, getestet werden und online gehen.',
    task: 'Die Agentur wollte regelmäßig auf Social Media sichtbar sein, ohne dass das eigene Team dafür jede Woche Zeit freischaufeln muss.',
    items: [
      ['Videoplan für jede Woche', 'Themen, Skripte und Termine stehen fest, bevor die Woche beginnt.'],
      ['Testversionen vor der Veröffentlichung', 'Von jedem Video gab es drei Versionen. Die beste ging auf das Profil.'],
      ['Beratung für das Team', 'Wir haben das Team beraten, was es seinen eigenen Kunden für Website, Sichtbarkeit und Marketing empfiehlt.'],
    ],
  },
  {
    slug: 'fischer-geserich', client: 'Fischer & Geserich', country: 'Deutschland', logo: M + '6af8714b03f075364cdab88f-r19-logo-fischer-geserich-ink-2870ad.svg',
    panel: 'sun', ui: { t: 'Website', b: 'ONLINE', rows: [['Seiten für jeden Berliner Bezirk', '', 1], ['Antworten auf häufige Fragen', '', 1]] },
    built: 'Neue Website für ein Berliner Maklerbüro, mit Seiten für jeden Bezirk', chips: ['Website', 'Sichtbarkeit in Google und KI'], tags: ['Websites', 'Sichtbarkeit'],
    h1: 'Eine neue Website für ein Berliner Maklerbüro, mit einer Seite für jeden <em>Bezirk.</em>',
    lead: 'Fischer & Geserich verkauft und vermittelt Immobilien in Berlin und Brandenburg. Wir haben die Website neu gebaut, mit Seiten für jeden Bezirk und Antworten auf die häufigsten Fragen von Eigentümern und Käufern.',
    task: 'Das Büro hatte bereits Seiten für die Berliner Bezirke, aber Google fand sie nicht. Eigentümer, die online nach einem Makler in ihrem Bezirk suchten, landeten bei anderen.',
    items: [
      ['Seiten für jeden Bezirk', 'Jeder Bezirk hat eine eigene Seite, die von der Website aus erreichbar ist.'],
      ['Antworten auf häufige Fragen', 'Was Eigentümer und Käufer am häufigsten fragen, steht beantwortet auf der Website.'],
      ['Sichtbarkeit in Google und KI', 'Wir haben die technische Grundlage gelegt, damit Google und KI-Assistenten das Büro richtig einordnen.'],
      ['Laufende Betreuung', 'Wir bauen jeden Monat weiter.'],
    ],
    quote: ['Innerhalb von gerade einmal zwei Wochen hat er Themen umgesetzt und vorangetrieben, für die wir intern wahrscheinlich deutlich länger gebraucht hätten. Für uns war das nicht nur eine enorme Zeitersparnis, sondern letztendlich auch ein echter wirtschaftlicher Mehrwert.', 'Timon Fischer', 'Geschäftsführer, Fischer & Geserich Real Estate'],
  },
  {
    slug: 'autorenexpress', client: 'Autorenexpress', country: 'Deutschland', logo: M + '6af8714c4191fdadf3cd693b-r19-logo-autorenexpress-ink-6e7f58.svg',
    panel: 'ember', ui: { t: 'Anlässe', b: 'NEU', rows: [['Geburtstag', '', 1], ['Hochzeit', '', 1], ['Ruhestand', '', 1], ['Brief-Abo', '', 1]] },
    built: 'Seiten für jeden Geschenkanlass und ein Brief-Abo', chips: ['Sichtbarkeit in Google und KI', 'Website'],
    gain: 'Neun neue Seiten', gainText: 'auf denen Kunden direkt für ihren Anlass bestellen.', tags: ['Sichtbarkeit', 'Websites'],
    h1: 'Seiten für jeden Geschenkanlass und ein <em>Brief-Abo.</em>',
    lead: 'Autorenexpress verschickt persönliche Briefe als Geschenk. Wir haben für jeden wichtigen Anlass eine eigene Seite gebaut, dazu eine Seite für das Brief-Abo.',
    task: 'Wer online nach einem Geschenk für einen bestimmten Anlass suchte, fand Autorenexpress kaum. Es fehlten Seiten, die genau diese Fragen beantworten.',
    items: [
      ['Seiten für Geschenkanlässe', 'Für jeden wichtigen Anlass gibt es eine eigene Seite, auf der Kunden direkt bestellen.'],
      ['Seite für das Brief-Abo', 'Eine Seite erklärt, was ein Brief-Abo ist und wie es funktioniert.'],
      ['Neue Antworten auf häufige Fragen', 'Die Fragen der Kunden stehen beantwortet auf der Website.'],
      ['Aufräumen bei Google', 'Ein Plan, um leere Seiten aus den Suchergebnissen zu entfernen.'],
    ],
  },
  {
    photo: M + 'foto-hamburg-rathaus.webp', slug: 'hanseherz-immobilien', client: 'HanseHerz Immobilien', country: 'Deutschland', logo: M + '6af625a42c245e5df22c52df-logo-hanseherz-immobilien-ink-9883ad.svg',
    panel: 'ink', ui: { t: 'Stadtteile', b: 'ONLINE', rows: [['Eimsbüttel', '', 1], ['Winterhude', '', 1], ['Barmbek', '', 1], ['+ 27 weitere', '']] },
    built: 'Eine Website mit einer Seite für jeden Hamburger Stadtteil', chips: ['Website', 'Sichtbarkeit in Google und KI', 'Google-Profil'], tags: ['Websites', 'Sichtbarkeit'],
    h1: 'Eine Website mit einer Seite für jeden Hamburger <em>Stadtteil.</em>',
    lead: 'Henrike Hoppmanns hat HanseHerz Immobilien in Hamburg gegründet. Wir haben ihre Website überarbeitet, Seiten für die Stadtteile gebaut und ihr Google-Profil eingerichtet.',
    task: 'Telefonnummer und Adresse führten online noch zu früheren Unternehmen der Gründerin. Google und KI-Assistenten haben die Unternehmen verwechselt.',
    items: [
      ['Seiten für 30 Hamburger Stadtteile', 'Eigentümer finden eine Seite, die zu ihrem Stadtteil passt.'],
      ['Google-Profil', 'Das Profil ist als Unternehmen mit Einzugsgebiet neu aufgebaut.'],
      ['Ein klarer Auftritt im Netz', 'Die Angaben zum Unternehmen stimmen jetzt überall überein.'],
      ['Texte für die Website', 'Wir haben die Texte für alle Seiten geschrieben.'],
    ],
  },
  {
    slug: 'immobilien-klose', client: 'Immobilien Klose', country: 'Deutschland', logo: M + '6af625a4e08c56639d89bd46-logo-immobilien-klose-ink-fa98a9.svg',
    panel: 'sun', ui: { t: 'Gewerbeobjekte', b: 'NEU', rows: [['Standortanalyse', '', 1], ['Referenzen', '', 1], ['Objektseiten', '', 1]] },
    built: 'Neue Seiten für einen Gewerbemakler in Bielefeld', chips: ['Website', 'Sichtbarkeit in Google und KI'], tags: ['Websites', 'Sichtbarkeit'],
    h1: 'Neue Seiten für einen Gewerbemakler in <em>Bielefeld.</em>',
    lead: 'Andreas Klose vermittelt Gewerbeimmobilien in Bielefeld und Ostwestfalen. Wir haben seine Website geprüft, überarbeitet und Seiten für Standorte und Referenzen gebaut.',
    task: 'Die Website erklärte zu wenig, was das Büro macht und wo. Das Kontaktformular funktionierte nicht, und für die einzelnen Arten von Gewerbeimmobilien fehlten eigene Seiten.',
    items: [
      ['Prüfung der Website', 'Wir haben Technik und Inhalte geprüft und jeden Punkt mit einer klaren Empfehlung versehen.'],
      ['Seiten für jede Art von Gewerbeimmobilie', 'Jede Leistung hat eine eigene Seite.'],
      ['Seiten für Standorte und Referenzen', 'Interessenten sehen, wo das Büro arbeitet und was es vermittelt hat.'],
      ['Kontaktformular', 'Anfragen kommen wieder an.'],
    ],
    quote: ['Der Website-Audit hat uns vollständig überzeugt. Das Team arbeitete strukturiert, transparent und auf Augenhöhe – ohne Fachjargon, dafür mit konkreten Handlungsempfehlungen, die wir direkt umsetzen konnten.', 'Andreas Klose', 'Inhaber, Immobilien Klose'],
  },
  {
    slug: 'daniel-schuetz', client: 'Daniel Schütz', country: 'Deutschland', logo: M + '6af625a48cad0e7196044189-logo-daniel-schuetz-ink-68cf7d.svg',
    panel: 'ink', ui: { t: 'Kampagne', b: 'ONLINE', rows: [['7 Seiten', '', 1], ['Programm', '', 1], ['Termine', '', 1]] },
    built: 'Kampagnen-Website für eine Bürgermeisterwahl', chips: ['Website', 'Sichtbarkeit in Google und KI'], tags: ['Websites'],
    h1: 'Eine Kampagnen-Website für eine <em>Bürgermeisterwahl.</em>',
    lead: 'Daniel Schütz trat als unabhängiger Kandidat in der Samtgemeinde Elbtalaue an. Wir haben seine Kampagnen-Website gebaut, damit Wählerinnen und Wähler online finden, wofür er steht.',
    task: 'Wer online nach dem Kandidaten suchte, fand fast nichts. Die Website sollte zeigen, wer er ist und wofür er steht.',
    items: [
      ['Kampagnen-Website', 'Startseite, seine Geschichte, Themen, Termine und Kontakt.'],
      ['Antworten auf Fragen der Wähler', 'Geschrieben so, wie Wählerinnen und Wähler fragen.'],
      ['Grundlage für Google und KI', 'Damit Suchmaschinen und KI-Assistenten richtig über ihn Auskunft geben.'],
    ],
    quote: ['Zwei Wochen nach dem Launch habe ich den Unterschied selbst gemerkt. Vorher gab es online praktisch nichts über mich, und plötzlich bekamen Menschen echte und korrekte Antworten, wenn sie nach mir gefragt haben.', 'Daniel Schütz', 'Bürgermeisterkandidat, Samtgemeinde Elbtalaue'],
  },
  {
    slug: 'new-habits-new-hope', client: 'New Habits, New Hope', country: 'USA', word: 'New Habits, New Hope',
    panel: 'sun', ui: { t: 'Website', b: 'ONLINE', rows: [['Programm', '', 1], ['Über uns', '', 1], ['Kontakt', '', 1]] },
    built: 'Website für New Habits, New Hope von Yasmín Goetz', chips: ['Website'], tags: ['Websites'],
    h1: 'Eine Website für New Habits, New <em>Hope.</em>',
    lead: 'Für New Habits, New Hope von Yasmín Goetz in den USA haben wir die Website gebaut.',
    task: 'New Habits, New Hope brauchte eine Website, die das Programm vorstellt und den Kontakt einfach macht.',
    items: [['Website', 'Seiten für das Programm, die Gründerin und den Kontakt.']],
  },
  {
    slug: 'oddies-marine', client: 'Oddies Marine', country: 'Neuseeland', word: 'Oddies Marine',
    panel: 'ink', ui: { t: 'Videos', b: 'FERTIG', rows: [['Kurzvideo', '', 1], ['Social Media', '', 1]] },
    built: 'Videos für ein Bootsunternehmen in Neuseeland', chips: ['Kurzvideos', 'Social Media'], tags: ['Marketing'],
    h1: 'Videos für ein Bootsunternehmen in <em>Neuseeland.</em>',
    lead: 'Für Oddies Marine in Neuseeland haben wir Videos für Social Media produziert.',
    task: 'Das Unternehmen wollte seine Arbeit auf Social Media zeigen.',
    items: [['Videos für Social Media', 'Kurzvideos, die das Unternehmen und seine Arbeit zeigen.']],
  },
  {
    slug: 'cargobolt', client: 'Cargobolt', country: 'Deutschland', logo: M + '6af8714b1618a4be890bc4d1-r19-logo-cargobolt-ink-240e8d.svg',
    panel: 'ember', ui: { t: 'Google Ads', b: 'AKTIV', rows: [['Expressfracht', '', 1], ['B2B', '', 1], ['Deutschland und Österreich', '', 1]] },
    built: 'Neustart der Google-Ads-Kampagnen für einen Expresskurier im B2B-Transport', chips: ['Google Ads'], tags: ['Marketing'],
    h1: 'Google Ads für einen Expresskurier im <em>B2B-Transport.</em>',
    lead: 'Cargobolt bringt eilige Fracht für Unternehmen in Deutschland und Österreich ans Ziel. Wir haben die Google-Ads-Kampagnen neu aufgesetzt und betreuen sie laufend.',
    task: 'Die Anzeigen sollten wieder Anfragen von Unternehmen bringen, die eilige Fracht verschicken müssen.',
    items: [['Neue Kampagnen', 'Anzeigen für die Suchen, hinter denen ein Auftrag steht.'], ['Laufende Betreuung', 'Wir sehen uns die Kampagnen regelmäßig an und verbessern sie.']],
  },
  {
    slug: 'maak-immobilien', client: 'Maak Immobilien', country: 'Deutschland', logo: M + '6af625a4c3e3eda5fd90c668-logo-maak-immobilien-ink-ce6d0d.svg', sq: true,
    panel: 'ember', ui: { t: 'Texte', b: 'IN ARBEIT', rows: [['Elbvororte', '', 1], ['Verkauf', '', 1], ['Bewertung', '', 1]] },
    built: 'Neue Texte und Google-Profil für ein Maklerbüro in den Hamburger Elbvororten', chips: ['Sichtbarkeit in Google und KI', 'Google-Profil'], tags: ['Sichtbarkeit'],
    h1: 'Neue Texte und ein Google-Profil für ein Maklerbüro in den <em>Elbvororten.</em>',
    lead: 'Maak Immobilien vermittelt Immobilien in den Hamburger Elbvororten. Wir schreiben die Texte der Website neu und richten das Google-Profil ein.',
    task: 'Das Büro soll online von Eigentümern in den Elbvororten gefunden werden, bei Google und in KI-Antworten.',
    items: [['Neue Texte für die Website', 'Seiten, die erklären, was das Büro für Eigentümer in den Elbvororten tut.'], ['Google-Profil', 'Ein gepflegtes Profil mit den richtigen Angaben.']],
  },
  {
    slug: 'calla-ref', client: 'Calla REF', country: 'Österreich', logo: M + '6b1af2130d4aaec6ff0ccc38-r24-logo-calla-ref-ink-f0e257.svg',
    panel: 'sun', ui: { t: 'Antworten', b: '3 SPRACHEN', rows: [['Deutsch', '', 1], ['Englisch', '', 1], ['Rumänisch', '', 1]] },
    built: 'Sichtbarkeit in Google und KI für ein Reformer-Pilates-Studio in Wien', chips: ['Sichtbarkeit in Google und KI'], tags: ['Sichtbarkeit'],
    h1: 'Sichtbarkeit in Google und KI für ein Reformer-Pilates-Studio in <em>Wien.</em>',
    lead: 'Calla REF ist ein Studio für Reformer Pilates in Wien. Wir arbeiten daran, dass das Studio bei Google und in KI-Antworten gefunden wird, auf Deutsch, Englisch und Rumänisch.',
    task: 'Gäste suchen ein Studio in mehreren Sprachen. Das Studio soll in jeder davon mit den richtigen Angaben zu Kursen und Preisen gefunden werden.',
    items: [['Sichtbarkeit in drei Sprachen', 'Deutsch, Englisch und Rumänisch.'], ['Richtige Angaben zu Kursen und Preisen', 'Damit Google und KI-Assistenten das Angebot korrekt wiedergeben.']],
  },
  {
    slug: 'the-jetset-society', client: 'The Jetset Society', country: 'Österreich', logo: M + '6b1af214455f1735ee4cf07d-r24-logo-jetset-society-ink-3fc843.svg',
    panel: 'ember', ui: { t: 'Anfragen', b: 'NEU', rows: [['Hochzeit', '', 1], ['Firmenfeier', '', 1], ['Gala', '', 1]] },
    built: 'Sichtbarkeit für eine Liveband im Raum Wien', chips: ['Sichtbarkeit in Google und KI'], tags: ['Sichtbarkeit'],
    h1: 'Sichtbarkeit für eine Liveband im Raum <em>Wien.</em>',
    lead: 'The Jetset Society ist eine Liveband für Hochzeiten, Firmenfeiern und Galas im Raum Wien. Wir arbeiten an Website und Sichtbarkeit, damit Veranstalter die Band finden.',
    task: 'Wer eine Band für sein Fest sucht, fragt Google und immer öfter ChatGPT. Dort soll die Band mit ihrem Angebot auftauchen.',
    items: [['Website', 'Seiten für jede Art von Veranstaltung.'], ['Sichtbarkeit in Google und KI', 'Damit Veranstalter die Band bei ihrer Suche finden.']],
  },
].map((c) => ({ ...c, steps: steps4, href: `/ergebnisse/${c.slug}` }));

for (const c of cases) if (!c.photo) c.photo = M + 'case-' + c.slug + '.webp';
export const byslug = Object.fromEntries(cases.map((c) => [c.slug, c]));

// Cards about what Mango runs itself, for services without a client example.
export const own = (text, t = 'Wir nutzen selbst, was wir bauen') => ({ own: true, photo: M + 'foto-team.webp', client: 'Mango Studio', country: 'Eigener Einsatz', word: 'Mango Studio', panel: 'ink', ui: { t: 'Im eigenen Einsatz', b: 'TÄGLICH', rows: [['Lead-Radar', '', 1], ['CRM', '', 1], ['KI-Assistenten', '', 1]] }, built: t, chips: [], gainText: text });
