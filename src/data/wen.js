// The picture above each of the three points "Was entscheidet, wen ChatGPT nennt", per trade, in the order of industries.json > named.
// s review · l the same entry in several places · o one page per subject · p page with the sentence that gets quoted · w ware with price · f question and answer · k contact card · r ranking. All businesses and figures are invented.
export const wen = {
  immobilienmakler: { f: 'Linde Immobilien', v: [
    ['s', { who: 'Frau Berger', q: 'Abends um acht bekam ich noch einen Termin, und am Donnerstag stand Herr Linde vor der Tür.', m: 'Abends um acht bekam ich noch einen Termin', n: '4,9' }],
    ['r', { t: 'Makler in Hamburg', d: 'Bestenliste', r: ['Linde Immobilien', 'Haus & Hof', 'Altona Wohnen'] }],
    ['o', { t: ['Wohnung verkaufen in Ottensen', 'Eppendorf', 'Winterhude'], img: 'case-fischer-geserich', a: 'Was kostet der Quadratmeter?', b: 'Wie lange dauert ein Verkauf?' }]] },
  'online-shops-und-marken': { f: 'Töpferei Sund', v: [
    ['p', { url: 'toepferei-sund.de/vase-nordlicht', img: 'demo-vase-wohnen', h: 'Vase Nordlicht', q: 'Für hohe Zweige und schwere Sträuße. Sie steht sicher und ist innen glasiert.' }],
    ['w', { img: 'demo-vase-studio', t: 'Vase Nordlicht', p: '89 €', a: 'Auf Lager', b: 'In 3 Tagen bei Ihnen', q: 'Die Vase kostet 89 € und ist lieferbar.' }],
    ['r', { t: 'Vasen für hohe Zweige', d: 'Bestenliste', r: ['Töpferei Sund', 'Studio Lehm', 'Glaswerk Nord'] }]] },
  'aerzte-und-praxen': { f: 'Zahnarztpraxis am Park', v: [
    ['p', { url: 'zahnarztpraxis-am-park.de', img: 'bild-praxis', h: 'Willkommen in unserer Praxis', q: 'Ja, wir nehmen neue Patienten auf, gesetzlich und privat.' }],
    ['o', { t: ['Zahnreinigung', 'Implantate', 'Angst vor dem Zahnarzt'], img: 'bild-praxis', a: 'Zahlt das meine Kasse?', b: 'Wann ist ein Termin frei?' }],
    ['l', { t: 'Dienstag bis 18 Uhr', r: [['Ihre Website'], ['jameda', 'jameda'], ['Doctolib', 'doctolib'], ['Google', 'google']] }]] },
  'handwerk-und-werkstaetten': { f: 'Dachdeckerei Brandt', v: [
    ['o', { t: ['Altbaudach sanieren', 'Schiefer', 'Dachfenster'], img: 'demo-luftbild', a: 'Was kostet ein neues Dach?', b: 'Gibt es dafür Förderung?' }],
    ['s', { who: 'M. Seidel', q: 'Am nächsten Morgen um acht war jemand da, und der Preis hat am Ende gestimmt.', m: 'Am nächsten Morgen um acht war jemand da', n: '4,9' }],
    ['l', { t: 'Hauptstraße 12, 040 555 01 12', r: [['Ihre Website'], ['Deutschlands Experten'], ['Handwerksratgeber'], ['Google', 'google']] }]] },
  'steuerberater-und-kanzleien': { f: 'Kanzlei Hartwig', v: [
    ['o', { t: ['Steuern für Selbstständige', 'Ärzte', 'GmbH'], img: 'bild-kanzlei', a: 'Welche Fristen gelten für mich?', b: 'Was kostet die Buchhaltung?' }],
    ['p', { url: 'kanzlei-hartwig.de/mandat', img: 'bild-kanzlei', h: 'So beginnt ein Mandat', q: 'Wir nehmen neue Mandanten an. Das Erstgespräch dauert 30 Minuten.' }],
    ['l', { t: 'Ringstraße 4, Schwerpunkt Handwerk', r: [['Ihre Website'], ['Steuerberaterkammer'], ['Trustlocal'], ['Google', 'google']] }]] },
  'gastronomie-und-hotels': { f: 'Gasthaus Lindenhof', v: [
    ['l', { t: 'Neue Karte, zwölf Bilder', r: [['Falstaff'], ['Michelin'], ['OpenTable', 'opentable'], ['Tripadvisor']] }],
    ['o', { t: ['Geburtstag im alten Saal', 'Geschäftsessen', 'Hochzeit'], img: 'bild-restaurant', a: 'Wie viele Gäste passen hinein?', b: 'Was kostet ein Menü?' }],
    ['k', { img: 'bild-restaurant', c: 'Restaurant mit Zimmern', a: 'Bis 22 Uhr geöffnet', b: 'Hauptgerichte 18 bis 29 €', x: ['Anrufen', 'Tisch buchen'] }]] },
  'fitness-und-pilatesstudios': { f: 'Studio Morgenlicht', v: [
    ['l', { t: 'Alle 24 Kurse mit Zeiten', r: [['ClassPass', 'classpass'], ['Studiomaps'], ['Eversports', 'eversports'], ['Ihre Website']] }],
    ['f', { q: 'Ich war noch nie auf einem Reformer. Wo fange ich an?', a: 'Studio Morgenlicht hat einen eigenen Kurs für Einsteiger, mit acht Plätzen.', m: 'einen eigenen Kurs für Einsteiger' }],
    ['s', { who: 'Nina Adam', q: 'Jule kannte meinen Namen. Nach vier Wochen merke ich den Unterschied im Rücken.', m: 'Nach vier Wochen merke ich den Unterschied', n: '4,9' }]] },
  'logistik-und-b2b-dienstleister': { f: 'Spedition Nordweg', v: [
    ['o', { t: ['Bremen nach Kassel', 'Hamburg nach Wien', 'Kühltransporte'], img: 'bild-spedition', a: 'Was kostet eine Palette?', b: 'Wann kann der Wagen laden?' }],
    ['p', { url: 'spedition-nordweg.de', img: 'bild-spedition', h: 'Transporte für Geschäftskunden', q: 'Wir fahren feste Touren für Firmen, jeden Werktag, mit einem festen Ansprechpartner.' }],
    ['k', { img: 'bild-spedition', c: 'Spedition', a: '0421 555 01 40', b: 'Hafenstraße 8, Bremen', x: ['Anrufen', 'Anfrage senden'] }]] },
  'versicherungs-und-finanzberater': { f: 'Finanzbüro Albrecht', v: [
    ['p', { url: 'finanzbuero-albrecht.de', img: 'bild-versicherung', h: 'Wie wir arbeiten', q: 'Wir sind unabhängige Makler und vergleichen die Angebote vieler Versicherer.' }],
    ['s', { who: 'Jan Wendt', q: 'Herr Albrecht hat uns die Rate so erklärt, dass wir danach ruhig schlafen konnten.', m: 'dass wir danach ruhig schlafen konnten', n: '4,9' }],
    ['l', { t: 'Marktplatz 3, 040 555 01 63', r: [['Ihre Website'], ['Vermittlerregister'], ['Das Örtliche'], ['Google', 'google']] }]] },
  'bands-kuenstler-und-events': { f: 'Die Hafenkapelle', v: [
    ['l', { t: 'Drei Videos, fünf Musiker', r: [['Eventpeppers'], ['Eventzone'], ['Ihre Website'], ['Google', 'google']] }],
    ['w', { img: 'bild-band', t: 'Trio für die Trauung', p: 'ab 950 €', a: '14. August frei', b: 'Technik inklusive', q: 'Das Trio spielt ab 950 €, die Technik ist dabei.' }],
    ['o', { t: ['Hochzeitsband in Hamburg', 'Sommerfest', 'Firmenfeier'], img: 'bild-band', a: 'Wie viele Musiker brauchen wir?', b: 'Spielt ihr auch draußen?' }]] },
};
