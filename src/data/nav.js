// One list for the header menus, the phone menu, the footer and the homepage, so they cannot drift apart.
export const serviceGroups = [
  { h: 'Neue Kunden', items: [
    ['Lead-Radare', 'Aufträge finden, bevor es andere tun', '/leistungen/lead-radare'],
    ['Sichtbarkeit in Google und KI', 'Empfohlen in Google und ChatGPT', '/leistungen/sichtbarkeit-google-ki'],
    ['Websites', 'Websites, die Anfragen bringen', '/leistungen/websites'],
    ['Google Ads und Marketing', 'Anzeigen, Videos und Newsletter', '/leistungen/google-ads'],
  ] },
  { h: 'Weniger Handarbeit', items: [
    ['KI-Rezeption', 'Der Telefonassistent, der Termine vergibt', '/leistungen/ki-rezeption'],
    ['Software nach Maß', 'Ihr ganzer Betrieb in einem Programm', '/leistungen/ki-software'],
    ['CRM nach Maß', 'Kunden und Anfragen an einem Ort', '/leistungen/crm'],
    ['Automatisierung', 'Belege, Angebote und Daten laufen von selbst', '/leistungen/backoffice-automatisierung'],
  ] },
  { h: 'KI im Unternehmen', items: [
    ['KI-Beratung und Schulung', 'Wo sich KI bei Ihnen lohnt', '/leistungen/ki-beratung'],
    ['KI-Sicherheit', 'Schutz vor Angriffen mit und auf KI', '/leistungen/ki-sicherheit'],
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
  ['Kostenlose Vorlagen', '/vorlagen'],
  ['KI und Sicherheit', '/kategorie/ki-und-sicherheit'],
  ['Sichtbarkeit in Google und KI', '/kategorie/sichtbarkeit'],
  ['Glossar', '/glossar'],
];

// Short names of services, used for chips.
export const svc = Object.fromEntries(serviceGroups.flatMap((g) => g.items).map(([n, , u]) => [u.split('/').pop(), u]));
