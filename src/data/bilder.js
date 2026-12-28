// Which photograph stands behind what (Peer, round 4). Files: /m/z-NAME.webp for the small scenes, /m/h-NAME.webp for whole sections.
// Rule: no photo twice on one page. The files are cut by tools/bilder/schneiden.py.
import { szenen } from './szenen.js';
// One name per sentence, in the order of szenen.js. '' = the scene already has its own picture or map.
const L = `buehne zettel karte | uebergabe abend empfang | klinke unterschrift code | designer schreiben stuehle | tippen schreibtisch muenzen | - werkstatt rechner |
brot telefonat offen | restaurant handschlag - hobel hof altstadt | tippen dach inhaber | laptop strasse cafe buecher server | leer altstadt sanduhr | gespraech - luftbild telefonat gabelung - |
rechner diagramm kalender | karte vase pakete | berlin schluessel wohnung | telefonat - handschlag | - luftbild tischler | haende leer tippen | empfang lichter platz | klinke cafe kalender | muenzen handschlag analyse | google designer cafe | kamera kalender tafel |
gabelung google muenzen designer | vase pakete bohnen kalender | schreibtisch buecher feld laden | gabelung leer klinke schreiben | tippen zettel sanduhr | tippen google schluessel gabelung | pakete sanduhr diagramm telefonat | abend analyse gabelung zweig | sofa zweig gabelung schreiben | tippen buehne code | tippen buero schulung | klinke abend google rezeption | rechner unterschrift feld | buecher sanduhr notizbuch | tippen sofa landschaft | code laden`.split(/[\s|]+/).filter(Boolean);
const keys = Object.keys(szenen); if (L.length !== keys.length) throw new Error(`bilder.js: ${L.length} photos for ${keys.length} scenes`);
export const zbild = Object.fromEntries(keys.map((k, i) => [k, L[i] === '-' ? '' : L[i]]));
// Trades: [calculator, closing section]
export const trade = {
  immobilienmakler: ['villa', 'fassade'], 'aerzte-und-praxen': ['stethoskop', 'rezeption'], 'handwerk-und-werkstaetten': ['werkstatt', 'dach'], 'steuerberater-und-kanzleien': ['rechner', 'buecher'], 'gastronomie-und-hotels': ['kueche', 'cafehaus'],
  'fitness-und-pilatesstudios': ['reformer', 'studio'], 'online-shops-und-marken': ['pakete', 'zweig'], 'logistik-und-b2b-dienstleister': ['lkw', 'hof'], 'versicherungs-und-finanzberater': ['unterschrift', 'handschlag'], 'bands-kuenstler-und-events': ['buehnenlicht', 'lichter'],
};
// Services: ["Wann sich das lohnt", calculator, closing section]
export const service = {
  'lead-radare': ['dorf', 'analyse', 'altstadtstrasse'], 'sichtbarkeit-google-ki': ['ladenabend', 'inhaber', 'offen'], websites: ['designer', 'google', 'atelier'], 'google-ads': ['platz', 'diagramm', 'laden'], 'ki-rezeption': ['rezeption', 'telefonat', 'fenster'],
  'ki-software': ['team', 'monitore', 'atelier'], crm: ['beratung', 'schreibtisch', 'inhaber'], 'backoffice-automatisierung': ['schreiben', 'fenster', 'sofa'], 'ki-beratung': ['buero', 'team', 'beratung'], 'ki-sicherheit': ['server', 'code', 'chip'],
};
// Services: the photograph behind "Was wir für Sie bauen" (Peer, round 7). Not shown anywhere else on that page.
export const bauBild = { 'lead-radare': 'stadt', 'sichtbarkeit-google-ki': 'cafehaus', websites: 'monitore', 'google-ads': 'ladenabend', 'ki-rezeption': 'buero', 'ki-software': 'server', crm: 'notizbuch', 'backoffice-automatisierung': 'buecher' };
// Clients: photographs behind the panels of the story, in order; the last one is the closing section. A phone gets a whole section (fon).
export const client = {
  'fischer-geserich': ['fassade', 'berlin', 'villa', 'wohnung', 'stadt'], 'juan-valdez-nz': ['brot', 'huegel', 'landschaft', 'tafel', 'strasse'], 'michaelshof-sammatz': ['huegel', 'notizbuch', 'waldsee', 'offen', 'landschaft'], 'immobilien-klose': ['backstein', 'villa', 'rezeption', 'bielefeld', 'altstadtstrasse'],
  'calla-ref': ['reformer', 'zweig', 'cafe', 'inhaber'], 'maak-immobilien': ['hamburg', 'fassade', 'villa', 'wohnung', 'speicher'], cargobolt: ['altstadtstrasse', 'autobahn', 'hof', 'palette', 'monitore'], 'the-jetset-society': ['lichter', 'buehnenlicht', 'tafel', 'altstadt', 'platz'], autorenexpress: ['schreiben', 'buecher', 'notizbuch', 'karte', 'cafe'],
  'daniel-schuetz': ['dorf', 'landschaft', 'huegel', 'feld'], 'your-web-team': ['kamera', 'live', 'atelier', 'team'], 'hanseherz-immobilien': ['villen', 'speicher', 'hamburg', 'fassade', 'altstadtstrasse'], 'sammatz-finanz-dashboard': ['waldsee', 'landschaft', 'huegel', 'notizbuch', 'dorf'], 'sammatz-buch-uebersetzer': ['schreiben', 'sofa', 'zweig', 'brief', 'cafe'],
  'sammatz-pr-dashboard': ['feld', 'waldsee', 'huegel', 'telefonat', 'dorf'], 'sammatz-pavone-shop': ['strasse', 'altstadt', 'pakete', 'offen', 'cafehaus'], 'new-habits-new-hope': ['waldsee', 'landschaft', 'zweig', 'feld'],
};
// Every other page: one of these, always the same for the same address
const rest = ['atelier', 'berlin', 'beratung', 'team', 'altstadtstrasse', 'speicher', 'buero', 'inhaber'];
export const closing = (p) => { const s = p.replace(/^\/en(?=\/|$)/, '').replace(/\.html$|\/$/g, ''), k = s.split('/').pop(); return trade[k]?.[1] || service[k]?.[2] || client[k]?.at(-1) || rest[[...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) % rest.length]; };
