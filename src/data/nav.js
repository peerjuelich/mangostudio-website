// One list for the header menus, the phone menu, the footer and the homepage, so they cannot drift apart.
export const serviceGroups = [
  { h: 'KI für Ihr Unternehmen', items: [
    ['KI-Beratung', 'Wo KI Ihnen Zeit und Geld spart', '/leistungen/ki-beratung'],
    ['KI-Einführung', 'Von der Idee bis zum laufenden System', '/leistungen/ki-einfuehrung'],
    ['KI-Schulung für Mitarbeiter', 'Ihr Team arbeitet sicher mit KI', '/leistungen/ki-schulung'],
    ['KI-Rezeption', 'Anfragen und Termine rund um die Uhr', '/leistungen/ki-rezeption'],
    ['KI-Sicherheit', 'Schutz vor Angriffen mit und auf KI', '/leistungen/ki-sicherheit'],
  ] },
  { h: 'Software, die zu Ihnen passt', items: [
    ['Individuelle KI-Software', 'Gebaut für Ihre Abläufe', '/leistungen/ki-software'],
    ['Unternehmenssoftware nach Maß', 'Dashboards, Portale, interne Werkzeuge', '/leistungen/unternehmenssoftware'],
    ['CRM nach Maß', 'Kunden und Anfragen an einem Ort', '/leistungen/crm'],
    ['Software verbinden', 'Ihre Programme tauschen Daten aus', '/leistungen/software-verbinden'],
    ['Backoffice-Automatisierung', 'Rechnungen, Listen, Berichte', '/leistungen/backoffice-automatisierung'],
    ['Lead-Radare', 'Neue Kunden finden, bevor es andere tun', '/leistungen/lead-radare'],
  ] },
  { h: 'Wachstum', items: [
    ['Vertrieb und Marketing', 'Mehr Anfragen, besser nachgefasst', '/leistungen/vertrieb-und-marketing'],
    ['Sichtbarkeit in Google und KI', 'Empfohlen in Google und ChatGPT', '/leistungen/sichtbarkeit-google-ki'],
    ['Websites', 'Websites, die Anfragen bringen', '/leistungen/websites'],
    ['Google Ads', 'Anzeigen, die sich rechnen', '/leistungen/google-ads'],
    ['Laufende Betreuung', 'Wir bleiben an Ihrer Seite', '/leistungen/laufende-betreuung'],
  ] },
];

export const industries = [
  ['Immobilienmakler', 'Mehr Eigentümer, weniger Portalkosten', '/immobilienmakler'],
  ['Ärzte und Praxen', 'Termine und Anfragen ohne Telefonstau', '/aerzte-und-praxen'],
  ['Handwerk und Werkstätten', 'Aufträge statt Papierkram', '/handwerk-und-werkstaetten'],
  ['Steuerberater und Kanzleien', 'Mandanten, Belege, Fristen', '/steuerberater-und-kanzleien'],
  ['Gastronomie und Hotels', 'Reservierungen und Gäste', '/gastronomie-und-hotels'],
  ['Fitness und Studios', 'Probetrainings und Mitglieder', '/fitness-und-pilatesstudios'],
  ['Online-Shops und Marken', 'Mehr Bestellungen im eigenen Shop', '/online-shops-und-marken'],
  ['Logistik und B2B', 'Anfragen, Angebote, Aufträge', '/logistik-und-b2b-dienstleister'],
  ['Versicherung und Finanzen', 'Beratungstermine und Vertrauen', '/versicherungs-und-finanzberater'],
  ['Bands, Künstler und Events', 'Buchungen und Anfragen', '/bands-kuenstler-und-events'],
];

export const insightLinks = [
  ['Alle Artikel', '/wissen'],
  ['KI und Sicherheit', '/kategorie/ki-und-sicherheit'],
  ['Sichtbarkeit in Google und KI', '/kategorie/sichtbarkeit'],
  ['Glossar', '/glossar'],
];

// Short names of services, used for chips.
export const svc = Object.fromEntries(serviceGroups.flatMap((g) => g.items).map(([n, , u]) => [u.split('/').pop(), u]));
