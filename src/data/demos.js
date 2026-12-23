// Six working demos, one per trade. Each shows what companies in the USA already use. Everything in them is an example, nothing is a client's data.
// [key, trade page, label in the picker, visitor's own words, headline, text, service it belongs to]
export const demos = [
  ['makler', '/immobilienmakler', 'Immobilien', 'ein Maklerbüro', 'Aus der leeren Wohnung wird ein Zuhause', 'Ein Handyfoto genügt. Eine Minute später sehen Käufer im Exposé, wie es sich hier wohnt, und Sie haben keinen Möbelwagen bestellt.', 'Ziehen Sie den Regler durch den Raum'],
  ['dach', '/handwerk-und-werkstaetten', 'Handwerk', 'einen Handwerksbetrieb', 'Das Dach ist vermessen, bevor jemand auf die Leiter steigt', 'Der Kunde gibt seine Adresse ein. Das Programm misst das Dach im Luftbild, rechnet mit Ihren Preisen und legt Ihnen das fertige Angebot hin.', 'Tippen Sie auf ein Dach'],
  ['fracht', '/logistik-und-b2b-dienstleister', 'Logistik', 'ein Logistikunternehmen', 'Vierundzwanzig Telefonate gleichzeitig, eine freie Ladefläche', 'Ihre KI ruft alle Partner auf einmal an, fragt nach freien Fahrzeugen, verhandelt den Preis und legt Ihnen das beste Angebot zur Freigabe hin.', 'Wählen Sie eine Strecke'],
  ['kanzlei', '/steuerberater-und-kanzleien', 'Kanzlei', 'eine Kanzlei', 'Der Vertrag ist gelesen, bevor der Kaffee kalt wird', 'Die KI kennt Ihre Standards, findet jede Klausel, die davon abweicht, und schreibt den Gegenvorschlag gleich dazu. Sie entscheiden, was bleibt.', 'Tippen Sie auf eine markierte Stelle'],
  ['restaurant', '/gastronomie-und-hotels', 'Gastronomie', 'ein Restaurant', 'Samstagabend, das Haus ist voll, und jeder Anruf wird angenommen', 'Ihr Team bleibt bei den Gästen. Die KI nimmt jeden Anruf an, kennt Ihre Karte und Ihren Saal und schiebt für zwölf Leute die passenden Tische zusammen.', 'Lassen Sie jemanden anrufen'],
  ['praxis', '/aerzte-und-praxen', 'Praxis', 'eine Praxis', 'Ein Patient sagt ab, und der nächste sitzt schon im Kalender', 'Die KI schreibt sofort allen auf der Warteliste, wer zuerst zusagt, bekommt den Termin. Am Empfang hat dafür niemand zum Hörer gegriffen.', 'Tippen Sie auf einen Termin und sagen Sie ihn ab'],
];
export const demoOf = Object.fromEntries(demos.map((d) => [d[1], d]));

// Corners read from the aerial photo (1344 x 896): the two sides of each roof, clockwise from the top left.
export const roofs = [
  ['Haus 1', [[88, 102], [288, 41], [307, 98], [97, 160]], [[97, 160], [307, 98], [330, 186], [128, 250]]],
  ['Haus 2', [[489, 92], [700, 34], [725, 93], [510, 152]], [[510, 152], [725, 93], [741, 194], [533, 252]]],
  ['Haus 3', [[472, 323], [678, 349], [674, 413], [458, 388]], [[458, 388], [674, 413], [658, 502], [450, 478]]],
  ['Haus 4', [[117, 514], [293, 496], [299, 565], [120, 583]], [[120, 583], [299, 565], [309, 660], [134, 679]]],
  ['Haus 5', [[466, 619], [637, 598], [653, 671], [476, 694]], [[476, 694], [653, 671], [661, 769], [484, 793]]],
];

// Contract: [heading, text, finding, wording today, wording we propose]
export const contract = [
  ['§ 1 Leistung', 'Der Auftragnehmer übernimmt die laufende Wartung der Anlage am Standort des Auftraggebers.'],
  ['§ 2 Laufzeit', '', 'Ihr Mandant kommt drei Jahre lang nicht heraus', 'Der Vertrag verlängert sich um jeweils drei Jahre, wenn er nicht zwölf Monate vor Ablauf gekündigt wird.', 'Der Vertrag verlängert sich auf unbestimmte Zeit und kann mit einer Frist von drei Monaten gekündigt werden.', 'Ihr Standard sieht höchstens drei Monate Frist vor.', 'Der Vertrag verlängert sich um jeweils ein Jahr, wenn er nicht drei Monate vor Ablauf gekündigt wird.'],
  ['§ 3 Vergütung', '', 'Der Preis darf jedes Jahr ohne Grenze steigen', 'Der Auftragnehmer kann die Vergütung jährlich nach eigenem Ermessen anpassen.', 'Die Vergütung kann einmal im Jahr angepasst werden, höchstens um die Steigerung des Verbraucherpreisindex.', 'In Ihren letzten Verträgen stand an dieser Stelle immer eine Obergrenze.', 'Die Vergütung kann einmal im Jahr angepasst werden, höchstens um fünf Prozent und mit drei Monaten Ankündigung.'],
  ['§ 4 Zutritt', 'Der Auftraggeber gewährt zu den üblichen Geschäftszeiten Zutritt zur Anlage und nennt einen Ansprechpartner vor Ort.'],
  ['§ 5 Haftung', '', 'Bei einem Ausfall trägt Ihr Mandant den Schaden', 'Eine Haftung für Betriebsausfälle ist ausgeschlossen.', 'Für Betriebsausfälle haftet der Auftragnehmer je Schadensfall bis zur Höhe einer Jahresvergütung.', 'Diese Klausel fehlt in Ihrer Vorlage, der Vorschlag stammt aus einem ähnlichen Mandat.', 'Für Betriebsausfälle haftet der Auftragnehmer, wenn er sie grob fahrlässig verursacht hat, bis zur Höhe einer Jahresvergütung.'],
  ['§ 6 Schlussbestimmungen', 'Änderungen und Ergänzungen dieses Vertrags bedürfen der Textform.'],
];

// Restaurant floor, 900 x 620: [id, x, y, seats, shape, guest]. t6 to t8 move together for the party of twelve.
export const tables = [
  ['a', 110, 110, 2, 'r', 'Brandt', [18, 21]], ['b', 250, 110, 2, 'r', 'Yilmaz', [18.5, 22.5]], ['c', 390, 110, 2, 'r', '', []],
  ['d', 130, 285, 4, 'q', 'Peters', [17.5, 20.5]], ['e', 330, 285, 4, 'q', 'Roth', [17.5, 20]], ['i', 130, 480, 4, 'q', 'Sommer', [18.5, 23]],
  ['f', 560, 150, 4, 'q', 'Vogel', [17, 19.5]], ['g', 770, 150, 4, 'q', 'Nowak', [17.5, 19.5]], ['h', 770, 330, 4, 'q', 'Ferrari', [17, 19.5]], ['j', 330, 480, 4, 'q', 'Lange', [18, 22.5]],
];
const hi = 'Guten Abend, hier ist die KI-Assistentin von {f}. Was kann ich für Sie tun?';
export const calls = [
  { k: 'four', b: 'Tisch für vier um 20 Uhr', who: 'Frau Albers', t: [['k', hi], ['g', 'Haben Sie heute um 20 Uhr noch einen Tisch für vier?'], ['k', 'Ja, um 20 Uhr wird ein ruhiger Vierertisch frei. Auf welchen Namen?'], ['g', 'Albers.'], ['k', 'Ist eingetragen, Frau Albers. Die Bestätigung kommt gleich per SMS.']], end: 'Tisch für 4 reserviert' },
  { k: 'twelve', b: 'Zwölf Leute, ein Geburtstag', who: 'Herr Kaya', t: [['k', hi], ['g', 'Wir sind zwölf und feiern heute Geburtstag. Geht um halb acht noch etwas?'], ['k', 'Ja, dann stelle ich drei Tische am Fenster zusammen. Auf welchen Namen?'], ['g', 'Kaya. Und eine Torte wäre toll.'], ['k', 'Beides ist notiert, Herr Kaya, die Küche weiß Bescheid. Bis um halb acht!']], end: 'Tafel für 12, Torte notiert' },
  { k: 'menu', b: 'Gibt es glutenfreie Pasta?', who: 'Frau Weber', t: [['k', hi], ['g', 'Meine Tochter verträgt kein Gluten. Haben Sie Pasta für sie?'], ['k', 'Ja, drei Pastagerichte kochen wir auch glutenfrei, in einem eigenen Topf.'], ['g', 'Dann bitte zwei Plätze um 19 Uhr, auf Weber.'], ['k', 'Gebucht, Frau Weber. Der Hinweis auf Gluten steht für den Service dabei.']], end: 'Tisch für 2, Hinweis an die Küche' },
];

// Practice day: columns are rooms, rows are half hours from 08:00.
export const day = [
  ['Zimmer 1', [['08:00', 2, 'Kontrolle', 'H. Wolter'], ['09:00', 1, 'Beratung', 'S. Demir'], ['09:30', 2, 'Implantat', 'K. Busch'], ['10:30', 2, 'Füllung', 'A. Novak']]],
  ['Zimmer 2', [['08:00', 1, 'Kontrolle', 'L. Franke'], ['08:30', 2, 'Krone', 'T. Reimers'], ['09:30', 1, 'Beratung', 'M. Costa'], ['10:00', 3, 'Implantat', 'E. Harms']]],
  ['Prophylaxe', [['08:00', 2, 'Zahnreinigung', 'P. Lorenz'], ['09:00', 2, 'Zahnreinigung', 'N. Engel'], ['10:00', 1, 'Bleaching', 'J. Pohl'], ['10:30', 2, 'Zahnreinigung', 'F. Berg']]],
];
// Waiting list: [name, note, fits a short or long slot, why the AI picks this person]
export const waiting = [['C. Vogt', 'hat Schmerzen seit gestern', 'short', 'Ja, sofort. Es tut weh.'], ['R. Aydin', 'wartet seit drei Wochen auf die Krone', 'long', 'Ja, endlich. Ich komme.'], ['B. Thiel', 'arbeitet nebenan', 'short', 'Ich bin in fünf Minuten da.'], ['O. Kern', 'braucht einen langen Termin', 'long', 'Passt, ich nehme mir frei.'], ['D. Sahin', 'kann nur vormittags', 'short', 'Vormittags passt mir gut.']];

// Load board: [partner, vehicle, distance to the loading point]. The names are invented.
export const partners = [['Brinkmann Transporte', 'Planensattel', 12], ['Nordfracht Lenz', 'Kühlkoffer', 26], ['Spedition Adler', 'Planensattel', 38], ['Kowalski Logistik', 'Koffer 12 t', 44], ['Hansen und Söhne', 'Planensattel', 51], ['Trans Vogt', 'Koffer 18 t', 63], ['Weserlinie', 'Planensattel', 70], ['Janke Fernverkehr', 'Megatrailer', 85], ['Rühl Transporte', 'Planensattel', 92]];
