// Client pages: the photo behind the headline, and what the client owns in detail ([what, what that means]).
export const ort = {
  'fischer-geserich': ['ort-berlin', 'Berlin mit Spree und Fernsehturm im Abendlicht', '50% 40%'], 'juan-valdez-nz': ['ort-kolumbien', 'Berge im Hochland von Kolumbien', '50% 50%'],
  'michaelshof-sammatz': ['h-waldsee', 'Teich mit Holzboot im Garten vom Michaelshof Sammatz', '50% 40%'], 'sammatz-finanz-dashboard': ['h-feld', 'Getreidefeld am Abend', '50% 60%'], 'sammatz-buch-uebersetzer': ['h-buecher', 'Regale einer Bibliothek', '50% 50%'], 'sammatz-pr-dashboard': ['h-landschaft', 'Weg durch Wiesen bei Sonnenaufgang', '50% 50%'], 'sammatz-pavone-shop': ['h-strasse', 'Straße mit Läden', '50% 50%'],
  'immobilien-klose': ['h-bielefeld', 'Blick über Bielefeld', '50% 50%'], 'calla-ref': ['h-reformer', 'Studio mit Reformer-Geräten', '50% 50%'], 'maak-immobilien': ['h-villen', 'Häuser am Wasser in Hamburg', '50% 40%'], cargobolt: ['h-lkw', 'Lastwagen auf einer nassen Autobahn', '50% 50%'], 'the-jetset-society': ['h-buehnenlicht', 'Konzert mit Bühnenlicht', '50% 40%'],
  autorenexpress: ['case-autorenexpress', 'Briefe und Papier auf einem Tisch', '50% 50%'], 'daniel-schuetz': ['ort-elbtalaue', 'Daniel Schütz auf einer Bank am Deich, Bild aus seinem Film', '50% 80%'], 'your-web-team': ['h-kamera', 'Kamera bei einer Aufnahme', '50% 50%'], 'hanseherz-immobilien': ['h-speicher', 'Speicherstadt in Hamburg am Abend', '50% 55%'],
};
export const eigen = {
  'fischer-geserich': ['Auch die 30 Gebietsseiten und jeder Fachartikel gehören dem Büro.', 'Timon Fischer und Lennart Geserich entscheiden, wer darin arbeiten darf.', 'Jede Anfrage und jede Bewertung bleibt beim Büro.'],
  'juan-valdez-nz': ['Produkte, Bestellungen und Abos laufen auf dem eigenen Konto der Marke.', 'Wer bestellt oder den Newsletter liest, ist Kunde von Juan Valdez.', 'Von den Geschmacksnoten bis zur Anleitung für French Press.'],
  'michaelshof-sammatz': ['Finanzen, Übersetzer, PR und Shop, jeweils mit allem, was darin steht.', 'Als Dokumente, die das Team weiter bearbeiten und drucken kann.', 'Der Laden verkauft über sein eigenes Konto.'],
  'immobilien-klose': ['Das Büro kann jede Seite selbst ändern, ohne uns zu fragen.', 'Alles zu Praxisräumen, vom Mieten bis zur Bewertung.', 'Andreas Klose sieht selbst, wie seine Seiten gefunden werden.'],
  'calla-ref': ['Alle 260 Fragen und die Antworten der vier KI-Assistenten.', 'Für Studios, Hotels, Fitnessclubs und den Vergleich der Anbieter.', 'Das Team veröffentlicht, wann es möchte.'],
  'maak-immobilien': ['Vom Immobilienmarkt der Elbvororte bis zur Bewertung.', 'Mit derselben Beschreibung wie überall sonst im Netz.', 'Was Eigentümer in den Elbvororten vor einem Verkauf wissen wollen.'],
  cargobolt: ['Kampagnen, Suchbegriffe und Ergebnisse vom ersten Tag an.', 'Mit Formular und Telefonnummer für eilige Sendungen.', 'Geprüft und sortiert, direkt dort, wo das Team arbeitet.'],
  'the-jetset-society': ['Alle 250 Fragen und die Anlässe, bei denen die Band genannt wird.', 'Für Hochzeit, Ball, Firmenfeier und Dinner.', 'Von den Hochzeitsportalen bis zum Branchenbuch.'],
  autorenexpress: ['Der Shop läuft weiter auf der eigenen Adresse.', 'Jeder Text ist von Nessa Altura freigegeben.', 'So sieht sie, bei welchen Geschenkfragen ihr Name fällt.'],
  'daniel-schuetz': ['Sieben Seiten auf seinem eigenen Namen.', 'Er kann sie auch nach der Wahl weiter nutzen.'],
  'your-web-team': ['Über 70 Kurzvideos, auch die Testfassungen.', 'Abonnenten und Auswertungen bleiben beim Team.'],
  'hanseherz-immobilien': ['Unter dem eigenen Namen, ohne Spuren der alten Firma.', 'Neu aufgebaut, mit Hamburg als Einzugsgebiet.', 'Zu Verkauf im Alter, Erbe, Bewertung und Ablauf.'],
  'sammatz-buch-uebersetzer': ['Das Team lädt jedes neue Buch selbst hoch.', 'Als Dokumente, zum Bearbeiten, Drucken und Weitergeben.'],
  'sammatz-pr-dashboard': ['Mit jedem Wochenbericht, den es bisher gab.', 'Das Team entscheidet, was es davon umsetzt.'],
  'sammatz-pavone-shop': ['Der Laden meldet sich selbst an und verwaltet alles dort.', 'Übernommen aus dem alten System, bereit für jedes neue.'],
  'sammatz-finanz-dashboard': ['Verträge, Rechnungen und Fristen aus jedem Bereich.', 'Der Hof entscheidet, wer welche Zahlen sieht.'],
};
const zeichen = [[/Shop/, 'shop'], [/Google-Ads/, 'mega'], [/Google-Profil/, 'pin'], [/Zugänge/, 'key'], [/Kundendaten/, 'people'], [/Bücher/, 'book'], [/Video/, 'camera'], [/Mess|Auswertung|Daten/, 'chart'], [/Anfragen/, 'inbox'], [/Programme|Dashboard/, 'chart'], [/Übersetzer/, 'swap'], [/Website|Domain/, 'web'], [/Text|Seite/, 'doc'], [/Profil/, 'person']];
export const zeichenFuer = (t) => zeichen.find(([r]) => r.test(t))[1];
