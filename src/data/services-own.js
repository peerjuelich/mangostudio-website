// What makes each service page its own: when it pays off, one section only this service has, its own steps, matching articles.
// own.type: 'flow' (one example from start to finish), 'table' (before and after), 'list' (what exactly is covered)
export const extra = {
  'ki-beratung': {
    who: ['Alle reden über KI, aber niemand hat Ihnen bisher gesagt, was sie in Ihrem Betrieb bringt.', 'Es gibt mehrere Ideen im Haus, und Sie wollen wissen, welche sich zuerst rechnet.', 'Sie haben schon Abos für KI-Werkzeuge bezahlt, die kaum jemand nutzt.'],
    own: { type: 'fragen', h: 'Lohnt sich KI für diese Aufgabe?', p: 'Fünf Fragen, die wir bei jeder Aufgabe mit Ihnen durchgehen.' },
    steps: [['Zuhören', 'Wir sprechen mit den Menschen, die die Arbeit machen, und sehen uns die Abläufe an.'], ['Rechnen', 'Für jede Aufgabe schätzen wir Aufwand, Kosten und gesparte Zeit.'], ['Ordnen', 'Sie bekommen die drei Projekte mit dem größten Nutzen in der richtigen Reihenfolge.'], ['Ausprobieren', 'Das erste Projekt bauen wir als kleine Version mit Ihren eigenen Daten.']],
    read: ['ki-einfuehren-plan', 'ki-automatisierung-kleine-unternehmen', 'firmendaten-chatgpt-sicher'],
  },
  'ki-rezeption': {
    who: ['Das Telefon klingelt, während Sie gerade einen Kunden bedienen.', 'Wer abends anfragt, bekommt erst am nächsten Tag eine Antwort und hat dann oft schon woanders gebucht.', 'Ihr Empfang beantwortet zwanzigmal am Tag dieselben Fragen zu Preisen, Zeiten und Anfahrt.'],
    own: { type: 'flow', h: 'Ein Anruf um 19:47 Uhr', p: 'Ihr Betrieb hat geschlossen. So läuft das Gespräch trotzdem ab.', rows: [
      ['19:47', 'Eine Kundin ruft an. Die Rezeption nimmt sofort ab und stellt sich als digitale Assistenz vor.'],
      ['19:48', 'Sie fragt nach einem Termin in dieser Woche. Die Rezeption sieht in Ihrem Kalender nach und nennt zwei freie Zeiten.'],
      ['19:49', 'Die Kundin nimmt Donnerstag, 10 Uhr. Der Termin steht im Kalender, die Bestätigung kommt per WhatsApp.'],
      ['19:50', 'Sie hat noch eine Frage, die ein Mensch klären soll. Die Rezeption schreibt sie auf und verspricht einen Rückruf.'],
      ['8:00', 'Ihr Team sieht am Morgen den neuen Termin und eine Notiz für den Rückruf, mit Name, Nummer und Anliegen.'],
    ] },
    steps: [['Fragen sammeln', 'Wir hören uns an, was Ihre Kunden am häufigsten wissen wollen.'], ['Regeln festlegen', 'Sie bestimmen, was die Rezeption sagen und buchen darf und wann sie an einen Menschen übergibt.'], ['Probe anrufen', 'Sie und Ihr Team rufen selbst an und stellen schwierige Fragen, bevor Kunden es tun.'], ['Einschalten', 'Zuerst nach Feierabend, dann so weit, wie Sie möchten.']],
    read: ['ki-rezeption', 'praxis-bei-google-und-chatgpt-gefunden-werden', 'restaurant-bei-google-und-chatgpt', 'in-meiner-stadt-bei-google-gefunden-werden'],
  },
  'ki-sicherheit': {
    who: ['Ihre Website, Ihre Konten und Ihre Software hat noch nie jemand von außen geprüft.', 'Ein Kunde, eine Bank oder eine Versicherung fragt, wie Sie Ihre Daten schützen.', 'Sie setzen einen Chatbot oder KI-Assistenten ein und wissen nicht, was man ihm alles entlocken kann.'],
    own: { type: 'sicher', h: 'Was wir prüfen', p: 'Mit Ihrer Erlaubnis und so geplant, dass Ihr Betrieb weiterläuft.' },
    steps: [['Umfang festlegen', 'Wir vereinbaren schriftlich, was geprüft wird und was nicht.'], ['Prüfen', 'Wir suchen die Lücken so, wie es ein Angreifer tun würde.'], ['Erklären', 'Sie bekommen eine Liste in einfachen Worten, sortiert nach Dringlichkeit.'], ['Schließen', 'Wir beheben die Lücken oder begleiten Ihren Dienstleister und prüfen danach noch einmal.']],
    read: ['angreifer-nutzen-ki', 'chatbot-ki-assistent-absichern', 'ki-verteidigung-claude-mythos'],
  },
  'ki-software': {
    who: ['Für Ihre Aufgabe gibt es kein fertiges Werkzeug, oder es kann nur die Hälfte.', 'Ihr Team liest, vergleicht oder überträgt stundenlang Dokumente von Hand.', 'Ein Mitarbeiter weiß alles, und wenn er im Urlaub ist, steht die Arbeit still.'],
    own: { type: 'finanz', h: 'Aus unserer Arbeit: jede Rechnung an ihrem Tag', p: 'Für den Michaelshof Sammatz haben wir ein Finanz-Dashboard gebaut. Es zeigt, was fällig ist, was ausläuft und was eine Entscheidung braucht.', link: ['/ergebnisse/sammatz-finanz-dashboard', 'Die ganze Geschichte'] },
    steps: [['Aufgabe verstehen', 'Sie zeigen uns die Arbeit an Beispielen aus Ihrem Alltag.'], ['Erste Version', 'Sie testen früh mit Ihren eigenen Unterlagen, bevor wir alles ausbauen.'], ['Fertig bauen', 'Wir verbinden das Werkzeug mit Ihrer Software und prüfen es auf Sicherheit.'], ['Übergeben', 'Ihr Team lernt es kennen, und alle Zugänge gehören Ihnen.']],
    read: ['individuelle-software-oder-standard', 'ki-automatisierung-kleine-unternehmen', 'firmendaten-chatgpt-sicher', 'software-verbinden'],
  },
  'crm': {
    who: ['Anfragen kommen über fünf Wege herein, und manche werden erst Tage später gesehen.', 'Sie schicken Angebote hinaus und haken selten nach, weil im Alltag die Zeit fehlt.', 'Ihr jetziges CRM kostet pro Nutzer, und die Hälfte des Teams schreibt trotzdem auf Zettel.'],
    own: { type: 'wege', h: 'Der Weg einer Anfrage', p: 'Fünf Schritte von der ersten Nachricht bis zum Auftrag.', rows: [
      ['Eingang', 'Jemand füllt Ihr Formular aus oder schreibt per WhatsApp. Der Kontakt steht sofort im CRM.'],
      ['Zuständig', 'Die Anfrage landet bei der richtigen Person, und sie bekommt eine Nachricht aufs Handy.'],
      ['Angebot', 'Preis, Datum und Dokument liegen beim Kontakt, sodass jeder im Team Bescheid weiß.'],
      ['Nachfassen', 'Meldet sich der Kunde nicht, erinnert Sie das CRM und schlägt einen Text vor.'],
      ['Auftrag', 'Sie sehen, welcher Kanal den Kunden gebracht hat und was er wert ist.'],
    ] },
    steps: [['Vertrieb verstehen', 'Wir schreiben auf, wie bei Ihnen aus einer Anfrage ein Auftrag wird.'], ['Kontakte aufräumen', 'Doppelte und alte Einträge fliegen raus, bevor sie umziehen.'], ['Kanäle anschließen', 'Website, E-Mail, Telefon und WhatsApp laufen an einem Ort zusammen.'], ['Gemeinsam starten', 'Ihr Team arbeitet eine Woche damit, und wir passen an, was stört.']],
    read: ['eigenes-crm-oder-abo', 'software-verbinden', 'automatisch-neue-kunden-finden', 'lead-radar'],
  },
  'backoffice-automatisierung': {
    who: ['Tagsüber arbeiten Sie für Ihre Kunden, abends für die Ablage.', 'Aufträge kommen als Foto, Sprachnachricht oder Zettel, und jemand muss sie abtippen.', 'Am Monatsende suchen Sie Belege zusammen, die in vier Postfächern liegen.'],
    own: { type: 'hand', h: 'Wer macht was?', p: 'Eine Minute Sprachnotiz wird zum fertigen Angebot. Der Assistent bereitet vor, Sie entscheiden.' },
    steps: [['Eine Woche mitlesen', 'Sie notieren, welche Büroarbeit immer wiederkommt.'], ['Eine Aufgabe auswählen', 'Wir beginnen mit der, die am meisten nervt und am leichtesten abzugeben ist.'], ['Nebeneinander laufen lassen', 'Der Assistent arbeitet mit, während Sie die Ergebnisse vergleichen.'], ['Abgeben', 'Stimmt die Qualität, übernimmt er, und die nächste Aufgabe kommt dran.']],
    read: ['ki-automatisierung-kleine-unternehmen', 'software-verbinden', 'handwerksbetrieb-mehr-anfragen-google', 'ki-einfuehren-plan'],
  },
  'lead-radare': {
    who: ['Sie verkaufen an Unternehmen, und der richtige Zeitpunkt entscheidet über den Auftrag.', 'Ihr Vertrieb sucht seine Kontakte von Hand zusammen, statt mit ihnen zu sprechen.', 'Von neuen Firmen in Ihrer Region erfahren Sie erst, wenn die Konkurrenz schon dort war.'],
    own: { type: 'list', h: 'Anlässe, auf die ein Radar achten kann', p: 'Jeder davon ist öffentlich sichtbar, bevor der neue Kunde selbst zu suchen beginnt.', rows: [
      ['Neueröffnung', 'Ein Restaurant sucht Personal, hat aber noch keine Öffnungszeiten.'],
      ['Neuer Inhaber', 'Im Handelsregister steht ein Wechsel in der Geschäftsführung.'],
      ['Neuer Standort', 'Bei Google Maps erscheint eine zweite Adresse.'],
      ['Wachstum', 'Ein Betrieb schreibt plötzlich fünf Stellen gleichzeitig aus.'],
      ['Bauvorhaben', 'Eine Ausschreibung oder Genehmigung kündigt Bedarf an.'],
      ['Schwacher Auftritt', 'Die Firma hat gute Bewertungen, aber eine Website von 2025, die auf dem Handy hakt.'],
    ] },
    steps: [['Wunschkunden beschreiben', 'Sie nennen uns Kunden, von denen Sie gern mehr hätten.'], ['Probelauf', 'Das Radar sucht einmal, und Sie sagen uns, welche Treffer passen.'], ['Schärfen', 'Wir stellen die Suche nach, bis die Liste zu Ihrem Vertrieb passt.'], ['Täglich liefern', 'Neue Treffer kommen auf Ihre Seite oder direkt ins CRM.']],
    read: ['lead-radar', 'automatisch-neue-kunden-finden', 'b2b-dienstleister-anfragen-google-chatgpt', 'eigenes-crm-oder-abo'],
  },
  'sichtbarkeit-google-ki': {
    cta: 'Sorgen wir dafür, dass Ihr Name *fällt*.',
    who: ['Sie fragen ChatGPT nach einem Anbieter in Ihrer Stadt, und Ihr Name fehlt.', 'Ein Wettbewerber mit schwächerer Arbeit steht bei Google vor Ihnen.', 'Neue Kunden kommen nur über Empfehlungen, und Sie wollen nicht davon abhängen.'],
    own: { type: 'list', h: 'Worauf Google und ChatGPT achten', p: 'An diesen Punkten arbeiten wir, in der Reihenfolge, die bei Ihnen am meisten bewegt.', rows: [
      ['Eine Seite pro Frage', 'Jede Leistung und jeder Ort bekommt eine eigene Seite mit einer klaren Antwort.', '/wissen/bei-chatgpt-gefunden-werden'],
      ['Überall dieselben Angaben', 'Name, Adresse und Leistungen stimmen auf der Website, bei Google und in Verzeichnissen überein.', '/wissen/google-unternehmensprofil-optimieren'],
      ['Bewertungen', 'Regelmäßig neue Stimmen von Kunden, auf die Sie antworten.', '/wissen/mehr-google-bewertungen'],
      ['Erwähnungen', 'Andere Seiten nennen Sie: Verzeichnisse, Fachportale, Presse und Partner.', '/wissen/welche-quellen-nutzt-chatgpt'],
      ['Lesbare Technik', 'Suchmaschinen und KI-Assistenten dürfen Ihre Seiten lesen und verstehen, worum es geht.', '/wissen/google-ki-uebersicht-erscheinen'],
    ] },
    steps: [['Fragen stellen', 'Wir fragen ChatGPT und Google, was Ihre Kunden fragen, und halten die Antworten fest.'], ['Vergleichen', 'Sie sehen, wer genannt wird und was diese Anbieter besser machen.'], ['Umsetzen', 'Wir ändern Seiten, Profile und Einträge, oder Ihr Team macht es und wir begleiten.'], ['Neu messen', 'Dieselben Fragen stellen wir jeden Monat wieder, damit Sie die Veränderung sehen.']],
    read: ['bei-chatgpt-gefunden-werden', 'seo-oder-geo', 'was-kostet-geo-optimierung'],
  },
  'websites': {
    who: ['Besucher sind da, aber das Formular bleibt leer.', 'Wer Ihre Website sieht, hält Ihr Unternehmen für kleiner oder älter, als es ist.', 'Jede kleine Änderung kostet Sie einen Anruf und zwei Wochen Wartezeit.'],
    own: { type: 'list', h: 'Was in jeder Website steckt', p: 'Darauf können Sie sich bei jeder Website von uns verlassen.', rows: [
      ['Texte von uns', 'Wir schreiben die Seiten nach einem Gespräch mit Ihnen, Sie lesen nur gegen.'],
      ['Ein klarer erster Bildschirm', 'Was Sie tun, für wen und wie man Sie erreicht, ohne zu scrollen.'],
      ['Eine Seite je Leistung', 'Damit Kunden und Google sofort beim richtigen Thema landen.'],
      ['Anfragen, die ankommen', 'Formular, WhatsApp und Terminbuchung, vor dem Start getestet.'],
      ['Umzug ohne Verluste', 'Alte Adressen leiten weiter, damit Ihre Plätze bei Google erhalten bleiben.'],
      ['Schnell auf dem Handy', 'Weil die meisten Ihrer Besucher dort zum ersten Mal landen.'],
    ] },
    steps: [['Ihre Kunden verstehen', 'Sie erzählen, wer anrufen soll und warum Kunden sich für Sie entscheiden.'], ['Texte und Entwurf', 'Sie sehen die Startseite mit fertigen Texten, bevor wir den Rest bauen.'], ['Bauen und prüfen', 'Wir bauen alle Seiten und testen sie auf Handy und Computer.'], ['Online gehen', 'Wir ziehen um, melden die Seiten bei Google und Bing an und zeigen Ihnen, wie Sie Inhalte ändern.']],
    read: ['was-kostet-eine-website', 'website-keine-anfragen', 'website-relaunch-seo', 'agentur-oder-freelancer'],
  },
  'google-ads': {
    who: ['Sie zahlen jeden Monat an Google und können nicht sagen, welcher Kunde daher kam.', 'Der Bericht Ihrer Agentur zeigt Klicks und Einblendungen, aber keine Anfragen.', 'Sie brauchen jetzt neue Aufträge und können nicht warten, bis Google Ihre Seiten nach oben bringt.'],
    own: { type: 'table', h: 'Nicht jede Suche ist einen Klick wert', p: 'Beispiel für einen Malerbetrieb. Diese Liste bauen wir zuerst.', a: 'Dafür zahlen wir nicht', b: 'Dafür zahlen wir', rows: [
      ['Will jemand einen Maler?', '„wand selber streichen“', '„maler für treppenhaus angebot“'],
      ['Ist er in Ihrer Nähe?', '„maler“ in ganz Deutschland', '„maler lüneburg“'],
      ['Sucht er Hilfe oder Farbe?', '„farbe günstig kaufen“', '„fassade streichen lassen kosten“'],
      ['Sucht er einen Job?', '„maler ausbildung gehalt“', '„malerbetrieb in der nähe“'],
    ] },
    steps: [['Konto ansehen', 'Läuft schon Werbung, prüfen wir zuerst, wo Geld verloren geht.'], ['Messung einrichten', 'Anrufe, Formulare und WhatsApp werden gezählt, bevor die erste Anzeige läuft.'], ['Klein starten', 'Wenige Suchbegriffe, eine passende Seite, ein klares Budget.'], ['Nachsteuern', 'Was Anfragen bringt, bekommt mehr Budget, der Rest wird abgeschaltet.']],
    read: ['lohnt-sich-google-ads', 'was-kostet-google-ads', 'google-ads-oder-seo', 'was-kostet-eine-marketing-agentur'],
  },
};

// One sentence under the intro of every service: how we solve it. Taken from the steps of the same page.
export const loesung = {
 "lead-radare": "Sie beschreiben Ihren Wunschkunden, der Radar sucht zur Probe, und wir schärfen nach, bis jeden Tag passende Firmen bei Ihnen ankommen.",
 "ki-rezeption": "Wir sammeln die häufigsten Fragen Ihrer Anrufer, Sie legen die Regeln fest und rufen zur Probe an, bevor die Rezeption den ersten Kunden begrüßt.",
 "ki-software": "Wir sehen uns die Arbeit an Ihren Beispielen an, geben Ihnen früh eine erste Version zum Testen und verbinden sie dann mit Ihrer Software.",
 "crm": "Wir schreiben auf, wie bei Ihnen aus einer Anfrage ein Auftrag wird, räumen Ihre Kontakte auf und schließen alle Kanäle an.",
 "backoffice-automatisierung": "Wir beginnen mit der Aufgabe, die am meisten nervt, lassen den Assistenten neben Ihnen mitlaufen und geben sie erst ab, wenn die Qualität stimmt.",
 "websites": "Wir klären, wer bei Ihnen anrufen soll, zeigen Ihnen die Startseite mit fertigen Texten und bauen dann alle Seiten für Handy und Computer.",
 "google-ads": "Wir zählen zuerst jeden Anruf und jedes Formular, starten klein und geben nur dort mehr aus, wo Anfragen kommen.",
 "ki-beratung": "Wir sprechen mit den Menschen, die die Arbeit machen, rechnen jede Aufgabe durch und probieren die beste mit Ihren eigenen Daten aus.",
 "ki-sicherheit": "Wir suchen die Lücken wie ein Angreifer, erklären sie in einfachen Worten und beheben sie nach Dringlichkeit.",
 "sichtbarkeit-google-ki": "Wir fragen ChatGPT und Google, was Ihre Kunden fragen, vergleichen die Antworten und ändern zuerst, was am meisten bewegt."
};
