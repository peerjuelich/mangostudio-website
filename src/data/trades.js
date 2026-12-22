// Homepage picker: "Ich führe ..." and the three things we would build first.
export const trades = [
  ['einen Handwerksbetrieb', '/handwerk-und-werkstaetten', [
    ['Ein Dach-Radar für Ihre Region', 'Es findet Häuser mit alten Dächern, Heizungen oder Fenstern und schickt den Eigentümern Ihre Postkarte.'],
    ['Angebote über Nacht', 'Abends kommen Anfragen herein, morgens liegen die fertigen Angebote mit Ihren Preisen zur Freigabe bereit.'],
    ['Eine Akte vom Anruf bis zur Rechnung', 'Fotos, Aufmaß, Termin und Rechnung stehen am selben Ort, auch auf dem Handy an der Baustelle.']]],
  ['ein Maklerbüro', '/immobilienmakler', [
    ['Seiten für jeden Ort, in dem Sie verkaufen', 'Eigentümer suchen nach einem Makler in ihrer Stadt und landen bei Ihnen.'],
    ['Antwort in fünf Minuten', 'Jede Anfrage von Portal, Website oder Instagram bekommt sofort eine persönliche Antwort mit Terminvorschlag.'],
    ['Ein Cockpit für Ihr Büro', 'Anfragen, Bewertungen und Sichtbarkeit auf einem Bildschirm, damit morgens klar ist, was zuerst dran ist.']]],
  ['eine Praxis', '/aerzte-und-praxen', [
    ['Eine Rezeption, die immer abnimmt', 'Sie vergibt Termine, beantwortet Fragen zu Sprechzeiten und entlastet das Team am Empfang.'],
    ['Erinnerungen vor jedem Termin', 'Patienten bestätigen oder verschieben mit einer kurzen Nachricht, und freie Zeiten füllen sich wieder.'],
    ['Eine Website, die Patienten finden', 'Mit einer Seite für jede Behandlung, damit Google und ChatGPT wissen, was Sie anbieten.']]],
  ['ein Restaurant', '/gastronomie-und-hotels', [
    ['Bestellen am Tisch', 'Gäste scannen den Code, bestellen und zahlen, und die Küche sieht alles sofort.'],
    ['Eine Kundenkarte im Handy', 'Sie liegt neben der Bankkarte und bringt Stammgäste mit einer Nachricht zurück.'],
    ['Richtige Öffnungszeiten überall', 'Wir korrigieren, was Google und ChatGPT über Ihr Haus erzählen.']]],
  ['einen Online-Shop', '/online-shops-und-marken', [
    ['Ein Shop mit Abo', 'Kunden bestellen einmal und bekommen Ihr Produkt danach regelmäßig, wie bei Juan Valdez in Neuseeland.'],
    ['Eine Preiswacht', 'Sie sieht jeden Morgen nach, was Ihre Wettbewerber verlangen, und meldet Ihnen, wo Sie zu günstig sind.'],
    ['Produkte, die ChatGPT empfiehlt', 'Texte und Technik, mit denen KI-Assistenten Ihr Sortiment verstehen und nennen.']]],
  ['eine Kanzlei', '/steuerberater-und-kanzleien', [
    ['Unterlagen, die sich selbst sortieren', 'Mandanten schicken Fotos und PDFs, und alles landet erkannt und benannt in der richtigen Akte.'],
    ['Ein Assistent, der Ihre Akten kennt', 'Ihr Team fragt in normalen Sätzen und bekommt die Antwort mit der passenden Stelle im Dokument.'],
    ['Erstgespräche mit den richtigen Mandanten', 'Die Website klärt vorab Thema, Frist und Umfang und bucht den Termin.']]],
  ['ein Studio', '/fitness-und-pilatesstudios', [
    ['Probetrainings, die sich selbst buchen', 'Interessenten schreiben abends und haben eine Minute später einen Platz im Kurs.'],
    ['Eine Mitglieder-App', 'Kurse, Guthaben und Prämien in einer App mit Ihrem Namen.'],
    ['Nachrichten, bevor jemand kündigt', 'Wer drei Wochen nicht da war, bekommt eine persönliche Einladung.']]],
  ['ein Logistikunternehmen', '/logistik-und-b2b-dienstleister', [
    ['Angebote direkt aus der Anfrage', 'Strecke, Gewicht und Termin werden aus der E-Mail gelesen, und der Preis steht in Minuten.'],
    ['Google Ads für dringende Transporte', 'Sie erscheinen genau dann, wenn jemand heute noch einen Fahrer braucht.'],
    ['Ein Portal für Ihre Kunden', 'Status, Papiere und Rechnungen an einem Ort, ohne Rückfragen am Telefon.']]],
  ['ein Versicherungsbüro', '/versicherungs-und-finanzberater', [
    ['Beratungstermine über Google', 'Seiten zu den Fragen, die Menschen vor einem Abschluss stellen, mit Terminbuchung darunter.'],
    ['Ein CRM, das ans Nachfassen denkt', 'Offene Angebote und Ablauftermine melden sich rechtzeitig von selbst.'],
    ['Vorbereitete Gespräche', 'Vor jedem Termin liegt eine Seite mit Verträgen, Lücken und letzten Fragen bereit.']]],
  ['eine Band', '/bands-kuenstler-und-events', [
    ['Eine Website, die Buchungen bringt', 'Mit Videos, Besetzung und einer Anfrage in unter einer Minute.'],
    ['Ein Radar für Veranstaltungen', 'Es findet Firmenfeiern, Messen und Stadtfeste, bevor das Programm steht.'],
    ['Angebote mit einem Klick', 'Datum, Ort und Besetzung ergeben sofort ein fertiges Angebot zum Verschicken.']]],
];

// What a customer of this trade types into ChatGPT. Shown in the answer card below the picker.
export const asks = {
  "/handwerk-und-werkstaetten": "Ich suche einen zuverlässigen Elektriker für meine Altbauwohnung. Wen kannst du empfehlen?",
  "/immobilienmakler": "Welcher Makler in Hamburg ist gut, wenn ich meine Wohnung verkaufen will?",
  "/aerzte-und-praxen": "Welcher Zahnarzt in Köln nimmt neue Patienten auf?",
  "/gastronomie-und-hotels": "Kennst du ein gutes Restaurant in Hamburg für ein Geschäftsessen?",
  "/online-shops-und-marken": "Welche Kaffeebohnen für meine Siebträgermaschine sind gut?",
  "/steuerberater-und-kanzleien": "Kannst du mir einen guten Steuerberater für Selbstständige empfehlen?",
  "/fitness-und-pilatesstudios": "Welches Pilatesstudio in München ist gut für Anfänger?",
  "/logistik-und-b2b-dienstleister": "Welche Spedition in Bielefeld ist gut für regelmäßige Lieferungen?",
  "/versicherungs-und-finanzberater": "Kannst du mir einen unabhängigen Versicherungsmakler in Hannover empfehlen?",
  "/bands-kuenstler-und-events": "Welche Band für unsere Hochzeit in Hamburg ist gut?"
};
