// The closing card at the end of a page: what the visitor tells us, and which free check fits the topic. Only the visibility pages speak of ChatGPT and Google.
// [Sie erzählen, …] [Wir … und schicken Ihnen das Ergebnis innerhalb von 24 Stunden] [button] [placeholder] [name of the topic]
const T = {
  'lead-radare': ['welche Kunden Ihnen fehlen und in welcher Region Sie sie suchen', 'Wir sehen uns kostenlos an, wem Sie etwas verkaufen und an welchen Anlässen ein Radar diese Firmen erkennt,', 'Radar-Check anfordern', 'Radar-Check für ihre-firma.de', 'Lead-Radar'],
  'sichtbarkeit-google-ki': ['wen Ihre Kunden heute finden, wenn sie nach Ihrem Angebot fragen', 'Wir prüfen kostenlos, was ChatGPT und Google über Ihre Firma sagen,', 'Sichtbarkeit prüfen', 'Sichtbarkeits-Check für ihre-firma.de', 'Sichtbarkeit'],
  websites: ['was Ihre Website heute nicht leistet', 'Wir prüfen kostenlos Ihre Website', 'Website prüfen lassen', 'Website-Check für ihre-firma.de', 'Website'],
  'google-ads': ['welche Aufträge Sie sich von Ihrer Werbung wünschen', 'Wir prüfen kostenlos, ob die Seite hinter Ihren Anzeigen Anfragen bringt,', 'Anzeigen-Check anfordern', 'Anzeigen-Check für ihre-firma.de', 'Google Ads'],
  'ki-rezeption': ['welche Anrufe bei Ihnen liegen bleiben', 'Wir sehen uns kostenlos an, welche Fragen Ihrer Anrufer eine KI-Rezeption beantworten kann,', 'Telefon-Check anfordern', 'Telefon-Check für ihre-firma.de', 'KI-Rezeption'],
  'ki-software': ['welche Arbeit heute in Listen und auf Zetteln steckt', 'Wir sehen uns kostenlos Ihre Idee und Ihren Betrieb an, schätzen den Aufwand ein', 'Software-Check anfordern', 'Software-Check für ihre-firma.de', 'Software'],
  crm: ['wie bei Ihnen aus einer Anfrage ein Auftrag wird', 'Wir prüfen kostenlos, über welche Wege Anfragen bei Ihnen ankommen und wo sie verloren gehen,', 'CRM-Check anfordern', 'CRM-Check für ihre-firma.de', 'CRM'],
  'backoffice-automatisierung': ['welche Büroarbeit jede Woche wiederkommt', 'Wir prüfen kostenlos, welche Ihrer Aufgaben sich zuerst automatisieren lässt,', 'Automatisierungs-Check anfordern', 'Büro-Check für ihre-firma.de', 'Automatisierung'],
  'ki-beratung': ['womit Ihr Team den Tag verbringt', 'Wir prüfen kostenlos, wo KI in Ihrem Betrieb zuerst Zeit spart,', 'KI-Check anfordern', 'KI-Check für ihre-firma.de', 'KI-Beratung'],
  'ki-sicherheit': ['was Sie schützen möchten und was schon passiert ist', 'Wir prüfen kostenlos, was von außen an Ihrer Website auffällt,', 'Sicherheits-Check anfordern', 'Sicherheits-Check für ihre-firma.de', 'Sicherheit'],

  immobilienmakler: ['in welchen Vierteln Sie mehr Eigentümer gewinnen möchten', 'Wir prüfen kostenlos, was Eigentümer auf Ihrer Website finden und was ihnen fehlt,', 'Makler-Check anfordern', 'Makler-Check für ihr-maklerbuero.de', 'Maklerbüro'],
  'aerzte-und-praxen': ['wo Ihr Empfang heute die meiste Zeit verliert', 'Wir prüfen kostenlos, wie leicht Patienten auf Ihrer Website zu einem Termin kommen,', 'Praxis-Check anfordern', 'Praxis-Check für ihre-praxis.de', 'Praxis'],
  'handwerk-und-werkstaetten': ['welche Aufträge Ihnen fehlen und was abends im Büro liegen bleibt', 'Wir prüfen kostenlos, ob Ihre Website die Aufträge zeigt, die Sie haben möchten,', 'Betriebs-Check anfordern', 'Betriebs-Check für ihr-betrieb.de', 'Handwerksbetrieb'],
  'steuerberater-und-kanzleien': ['auf welche Unterlagen Ihre Kanzlei immer wieder wartet', 'Wir prüfen kostenlos, was Mandanten und Bewerber auf Ihrer Website finden,', 'Kanzlei-Check anfordern', 'Kanzlei-Check für ihre-kanzlei.de', 'Kanzlei'],
  'gastronomie-und-hotels': ['wann bei Ihnen das Telefon klingelt und niemand Zeit hat', 'Wir prüfen kostenlos, wie schnell Gäste auf Ihrer Website reservieren oder buchen können,', 'Gäste-Check anfordern', 'Gäste-Check für ihr-haus.de', 'Gastronomie und Hotel'],
  'fitness-und-pilatesstudios': ['wie Mitglieder zu Ihnen kommen und warum sie wieder gehen', 'Wir prüfen kostenlos, wie leicht jemand auf Ihrer Website ein Probetraining bucht,', 'Studio-Check anfordern', 'Studio-Check für ihr-studio.de', 'Studio'],
  'online-shops-und-marken': ['warum Kunden auf dem Marktplatz bestellen und nicht bei Ihnen', 'Wir prüfen kostenlos, wo Ihr Shop Bestellungen verliert,', 'Shop-Check anfordern', 'Shop-Check für ihr-shop.de', 'Online-Shop'],
  'logistik-und-b2b-dienstleister': ['wie eine Anfrage bei Ihnen zum Auftrag wird', 'Wir prüfen kostenlos, ob Verlader und Einkäufer auf Ihrer Website finden, was sie suchen,', 'Logistik-Check anfordern', 'Logistik-Check für ihre-spedition.de', 'Logistik und B2B'],
  'versicherungs-und-finanzberater': ['wen Sie am liebsten beraten und in welcher Region', 'Wir prüfen kostenlos, ob Ihre Website neuen Kunden einen Grund gibt, einen Termin zu buchen,', 'Berater-Check anfordern', 'Berater-Check für ihr-buero.de', 'Beratungsbüro'],
  'bands-kuenstler-und-events': ['für welche Abende Sie gebucht werden möchten', 'Wir prüfen kostenlos, was Veranstalter auf Ihrer Website sehen und hören,', 'Bühnen-Check anfordern', 'Bühnen-Check für ihre-band.de', 'Band und Event'],
  'ki-schulung': ['womit Ihr Team arbeitet und was es lernen soll', 'Wir prüfen kostenlos, welche Aufgaben Ihres Teams sich für eine Schulung eignen,', 'Schulungs-Check anfordern', 'Schulungs-Check für ihre-firma.de', 'KI-Schulung'],
  hotel: ['warum Gäste über Portale buchen und nicht direkt bei Ihnen', 'Wir prüfen kostenlos, wie leicht Gäste auf Ihrer Website direkt buchen,', 'Hotel-Check anfordern', 'Hotel-Check für ihr-hotel.de', 'Hotel'],
  allgemein: ['was Sie Zeit oder Kunden kostet', 'Wir prüfen kostenlos Ihre Website', 'Website prüfen lassen', 'Website-Check für ihre-firma.de', 'Allgemein'],
};
const V = 'sichtbarkeit-google-ki';
const same = {
  'geo-agentur': V, 'geo-agentur-schweiz': V, 'lokale-seo': V, 'seo-immobilienmakler': V, 'seo-onlineshop': V, 'ki-sichtbarkeit-immobilienmakler': V, 'seo-agentur-kleine-unternehmen': V,
  'ki-telefonassistent-arztpraxis': 'ki-rezeption', 'ki-telefonassistent-handwerk': 'ki-rezeption', 'website-handwerker': 'handwerk-und-werkstaetten', 'website-immobilienmakler': 'immobilienmakler', 'website-onoffice': 'immobilienmakler', 'google-ads-immobilienmakler': 'google-ads',
  'ki-agentur-kleine-unternehmen': 'ki-beratung', 'b2b-leadgenerierung': 'lead-radare', 'shopify-agentur': 'online-shops-und-marken', 'zahnarzt-marketing': 'aerzte-und-praxen', kanzleimarketing: 'steuerberater-und-kanzleien', 'restaurant-marketing': 'gastronomie-und-hotels', hotelmarketing: 'hotel',
  // demos
  radar: 'lead-radare', gewerbe: 'lead-radare', angebot: 'backoffice-automatisierung', kanzlei: 'steuerberater-und-kanzleien', dach: 'handwerk-und-werkstaetten', makler: 'immobilienmakler', fracht: 'logistik-und-b2b-dienstleister', restaurant: 'ki-rezeption', praxis: 'aerzte-und-praxen', karte: 'gastronomie-und-hotels', studio: 'fitness-und-pilatesstudios', shop: 'online-shops-und-marken', band: 'bands-kuenstler-und-events',
  // client stories
  'fischer-geserich': 'immobilienmakler', 'immobilien-klose': 'immobilienmakler', 'maak-immobilien': 'immobilienmakler', 'hanseherz-immobilien': 'immobilienmakler', 'juan-valdez-nz': 'online-shops-und-marken', 'sammatz-pavone-shop': 'online-shops-und-marken', autorenexpress: 'websites', 'calla-ref': V, cargobolt: 'google-ads', 'the-jetset-society': V, 'your-web-team': 'websites', 'daniel-schuetz': 'websites', 'new-habits-new-hope': 'websites', 'michaelshof-sammatz': 'backoffice-automatisierung', 'sammatz-finanz-dashboard': 'ki-software', 'sammatz-pr-dashboard': 'ki-software', 'sammatz-buch-uebersetzer': 'backoffice-automatisierung',
  // article categories
  sichtbarkeit: V, sicherheit: 'ki-sicherheit',
};
export const schluss = (k) => { const z = T[k] ? k : same[k] ? same[k] : /^webdesign-/.test(k || '') ? 'websites' : 'allgemein'; return { k: z, t: T[z] }; };
export const checks = Object.fromEntries(Object.entries(T).filter(([k]) => k !== V && k !== 'allgemein').map(([k, t]) => [k, [t[4], t[1]]]));
