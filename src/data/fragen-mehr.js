// More questions per topic, so that the questions stand as tall as the contact card beside them (Peer, 27 December, point 2). Every answer repeats what the page itself says.
const L = {
 "lead-radare": [
  [ "Was kostet ein Lead-Radar?", "Der Aufbau hat einen einmaligen Festpreis, danach zahlen Sie einen festen Betrag im Monat. Beides kennen Sie vor dem Start." ],
  [ "Wie aktuell sind die Daten?", "Der Radar durchsucht seine Quellen in dem Rhythmus, den Sie brauchen, auf Wunsch jeden Tag." ],
  [ "Kann ich den Radar vorher testen?", "Ja. Vor dem Start läuft er einmal zur Probe, und Sie sagen uns, welche Treffer passen." ],
  [ "Wem gehören die gefundenen Kontakte?", "Ihnen. Sie laden die Liste als Excel herunter oder bekommen sie direkt in Ihr CRM." ]
 ],
 "ki-rezeption": [
  [ "Kann ich die Rezeption vorher ausprobieren?", "Ja. Sie und Ihr Team rufen selbst an und stellen schwierige Fragen, bevor Kunden es tun." ],
  [ "Wann nimmt die Rezeption Anrufe an?", "Wann Sie möchten. Wir schalten sie zuerst für die Zeit nach Feierabend ein und erweitern danach." ]
 ],
 "ki-software": [
  [ "Müssen wir vorher genau wissen, was wir brauchen?", "Nein. Sie zeigen uns die Arbeit an Beispielen aus Ihrem Alltag, und wir machen daraus einen Vorschlag." ]
 ],
 "crm": [
  [ "Was kostet ein eigenes CRM?", "Es beginnt bei 1.900 €, je nach Umfang. Den Festpreis kennen Sie, bevor wir anfangen." ],
  [ "Wie lange dauert es bis zum Start?", "Sie probieren früh eine erste Version aus. Danach arbeitet Ihr Team eine Woche damit, und wir passen an, was stört." ],
  [ "Landen Anfragen von selbst im CRM?", "Ja. Website, E-Mail, Telefon und WhatsApp schreiben direkt hinein." ]
 ],
 "backoffice-automatisierung": [
  [ "Womit fangen wir an?", "Mit der Aufgabe, die am meisten nervt und am leichtesten abzugeben ist. Die finden wir in der ersten Woche." ]
 ],
 "sichtbarkeit-google-ki": [
  [ "Was ändern Sie als Erstes?", "Das, was bei Ihnen am meisten bewegt. Vorher vergleichen wir Sie mit den Anbietern, die heute genannt werden." ],
  [ "Kann unser Team selbst mitarbeiten?", "Ja. Ihr Team setzt um und wir begleiten, oder wir übernehmen alles." ],
  [ "Woran sehen wir, ob es wirkt?", "Wir stellen jeden Monat dieselben Fragen und zeigen Ihnen, was sich verändert hat." ]
 ],
 "websites": [
  [ "Schreiben Sie auch die Texte?", "Ja. Sie sehen die Startseite mit fertigen Texten, bevor wir den Rest bauen." ],
  [ "Verlieren wir beim Umzug Plätze bei Google?", "Wir leiten alte Adressen auf die neuen weiter und melden die Seiten bei Google an, damit Ihre Plätze erhalten bleiben." ],
  [ "Gehört uns die Website am Ende?", "Ja. Website, Domain und Texte gehören Ihnen." ],
  [ "Können Sie unsere alte Website überarbeiten?", "Ja, eine Überarbeitung gibt es ab 1.900 €. Was gut ist, bleibt." ]
 ],
 "google-ads": [
  [ "Wie lange bin ich gebunden?", "Nach den ersten drei Monaten können Sie jeden Monat kündigen." ],
  [ "Woher weiß ich, was die Anzeigen bringen?", "Wir zählen Anrufe, Formulare und WhatsApp-Nachrichten und zeigen sie Ihnen jeden Monat." ],
  [ "Es läuft schon Werbung. Übernehmen Sie das Konto?", "Ja. Zuerst prüfen wir, wo heute Geld verloren geht." ]
 ],
 "ki-sicherheit": [
  [ "Was kostet eine Sicherheitsprüfung?", "Das hängt vom Umfang ab. Sie bekommen vorab einen Festpreis und den Termin." ],
  [ "Beheben Sie die Lücken auch?", "Ja, oder wir begleiten Ihren Dienstleister. Danach prüfen wir noch einmal." ],
  [ "Was bekommen wir am Ende?", "Einen Bericht in einfachen Worten, sortiert nach Dringlichkeit, und alle Änderungen." ]
 ],
 "immobilienmakler": [
  [ "Schreiben Sie die Seiten für unsere Stadtteile?", "Ja. Jede Seite zeigt Preise, Lage und Ihre verkauften Objekte in diesem Stadtteil." ],
  [ "Wer beantwortet Anrufe während einer Besichtigung?", "Die KI-Rezeption. Sie nimmt Anrufe und WhatsApp an und vereinbart Bewertungstermine." ],
  [ "Womit fangen wir in einem Maklerbüro an?", "Mit der Website und den Seiten für die eigenen Stadtteile, weil Eigentümer dort zuerst nachsehen." ]
 ],
 "aerzte-und-praxen": [
  [ "Was passiert bei einem dringenden Anruf?", "Die Rezeption leitet Dringendes sofort an Ihr Team weiter. Die Regeln dafür legen Sie fest." ],
  [ "Können Patienten Rezepte online anfragen?", "Ja. Ihr Team bekommt die Anfrage fertig vorbereitet und entscheidet." ],
  [ "Wie lernt unser Team den Umgang mit KI?", "In einer Schulung für das Praxisteam, mit klaren Regeln, damit keine Patientendaten nach außen gehen." ]
 ],
 "handwerk-und-werkstaetten": [
  [ "Kommen Anfragen mit Fotos und Adresse?", "Ja. Formular und WhatsApp fragen Adresse, Fotos und Wunschtermin gleich ab." ],
  [ "Finden wir damit auch neue Mitarbeiter?", "Dafür bauen wir eine eigene Seite für Bewerber, die zeigt, warum man bei Ihnen arbeiten will." ],
  [ "Wie schnell läuft die erste Lösung?", "Meist nach wenigen Wochen. Wir beginnen mit einer Aufgabe und bauen dann aus." ]
 ],
 "steuerberater-und-kanzleien": [
  [ "Wie kommen wir an fehlende Belege?", "Der Ablauf erkennt, was fehlt, und fragt beim Mandanten automatisch nach." ],
  [ "Behalten wir den Überblick über Fristen?", "Ja. Ein Dashboard zeigt alle Fristen und offenen Punkte der Kanzlei auf einen Blick." ],
  [ "Hilft das auch bei der Suche nach Personal?", "Ja. Eine Karriereseite zeigt Bewerbern, warum Ihre Kanzlei ein guter Arbeitsplatz ist." ]
 ],
 "gastronomie-und-hotels": [
  [ "Was passiert, wenn das Lokal voll ist?", "Die Rezeption bietet dem Gast eine andere Zeit an oder gibt die Anfrage an Ihr Team weiter." ],
  [ "Wie bekommen wir mehr Bewertungen?", "Nach dem Besuch geht eine freundliche Bitte um eine Bewertung raus." ],
  [ "Wie schnell nimmt die Rezeption Anrufe an?", "Oft schon nach wenigen Wochen. Vorher rufen Sie selbst zur Probe an." ]
 ],
 "fitness-und-pilatesstudios": [
  [ "Was passiert nach einem Probetraining?", "Der Gast bekommt eine Erinnerung und zur richtigen Zeit ein Angebot, ohne dass jemand daran denken muss." ],
  [ "Findet Google unseren Kursplan?", "Ja, wenn Kurse, Zeiten und Preise als lesbare Seiten neben Ihrer Buchung stehen. Die bauen wir." ],
  [ "Sehen wir, wie viele Mitglieder kommen und gehen?", "Ja. Das Dashboard zeigt neue Mitglieder, Kündigungen und woher Ihre Mitglieder kommen." ]
 ],
 "online-shops-und-marken": [
  [ "Beantwortet die KI auch Fragen zu Rückgaben?", "Ja. Sie beantwortet Fragen zu Lieferung, Rückgabe und Produkten, im Shop und per WhatsApp." ],
  [ "Können Kunden bei uns ein Abo abschließen?", "Ja. Wir bauen Abos, Erinnerungen und Newsletter, die Kunden zurück in Ihren Shop holen." ],
  [ "Gehört der Shop uns?", "Ja. Shop, Domain, Texte und Kundendaten gehören Ihnen." ]
 ],
 "logistik-und-b2b-dienstleister": [
  [ "Fragt das Formular alle Angaben ab?", "Ja. Maße, Gewicht, Strecke und Termin stehen in der Anfrage, bevor Ihr Team sie sieht." ],
  [ "Kann das System selbst einen Preis nennen?", "Ein Rechner macht aus den Angaben einen Vorschlag. Was der Kunde bekommt, entscheiden Sie." ],
  [ "Wie schnell läuft der erste Teil?", "Meist nach wenigen Wochen. Den Zeitplan kennen Sie vor dem Start." ]
 ],
 "versicherungs-und-finanzberater": [
  [ "Können Kunden Termine selbst buchen?", "Ja, direkt auf Ihrer Website, mit einer Liste der Unterlagen vorab." ],
  [ "Denkt das System an Jahresgespräche?", "Ja. Jeder Kunde bekommt zur richtigen Zeit seine Einladung." ],
  [ "Wir haben schon eine Seite vom Baukasten. Bleibt sie?", "Sie bekommen eine eigene Website mit Ihrer Person und Ihren Schwerpunkten. Ihre Domain bleibt." ]
 ],
 "bands-kuenstler-und-events": [
  [ "Bekommen Veranstalter sofort eine Antwort?", "Ja, mit Verfügbarkeit und Paketen. Das letzte Wort haben Sie." ],
  [ "Welche Angaben enthält eine Anfrage?", "Datum, Ort, Anlass, Gästezahl und Budget. So wissen Sie sofort, ob der Abend passt." ],
  [ "Findet man uns auch über ChatGPT?", "Dafür bauen wir Seiten zu Ihren Anlässen und Ihrer Region, damit Google und ChatGPT Sie einordnen können." ]
 ],
 "ki-beratung-mehr": [
  [ "Was bekommen wir am Ende in die Hand?", "Einen Fahrplan mit den drei Projekten, die am meisten Nutzen bringen, und alle Vorlagen." ],
  [ "Können wir erst ein Projekt ausprobieren?", "Ja. Das erste Projekt bauen wir als kleine Version mit Ihren eigenen Daten." ]
 ],
 "demo": [
  [ "Sind die Daten in der Demo erfunden?", "Ja. Alle Namen, Preise und Nachrichten sind Beispiele. Bei Ihnen läuft es mit Ihren Daten." ],
  [ "Können wir es vor dem Start testen?", "Ja. Sie bekommen früh eine erste Version und probieren sie mit Ihren eigenen Daten aus." ],
  [ "Müssen wir dafür Programme wechseln?", "Nein. Wir verbinden, was Sie heute nutzen, und bauen dazu, was fehlt." ],
  [ "Wem gehört das Werkzeug am Ende?", "Ihnen, mit allen Zugängen und Daten." ],
  [ "Wie schnell läuft es bei uns?", "Meist nach wenigen Wochen. Den Termin kennen Sie vor dem Start." ]
 ]
};
const V = 'sichtbarkeit-google-ki', W = 'websites';
const same = { 'seo-relaunch': W, 'geo-agentur': V, 'geo-agentur-schweiz': V, 'geo-agentur-oesterreich': V, 'ki-agentur-oesterreich': 'ki-beratung-mehr', 'ki-agentur-schweiz': 'ki-beratung-mehr', 'marketing-immobilienmakler-oesterreich': V, 'marketing-immobilienmakler-schweiz': V, 'crm-programmieren-lassen': 'ki-beratung-mehr', 'lokale-seo': V, 'seo-immobilienmakler': V, 'seo-onlineshop': V, 'ki-sichtbarkeit-immobilienmakler': V, 'seo-agentur-kleine-unternehmen': V, 'ki-telefonassistent-arztpraxis': 'ki-rezeption', 'ki-telefonassistent-handwerk': 'ki-rezeption', 'website-handwerker': W, 'website-immobilienmakler': W, 'website-onoffice': W, 'google-ads-immobilienmakler': 'google-ads', 'ki-agentur-kleine-unternehmen': 'ki-beratung-mehr', 'ki-schulung': 'ki-beratung-mehr', 'b2b-leadgenerierung': 'lead-radare', 'shopify-agentur': W, 'zahnarzt-marketing': 'aerzte-und-praxen', kanzleimarketing: 'steuerberater-und-kanzleien', 'restaurant-marketing': 'gastronomie-und-hotels', hotelmarketing: 'gastronomie-und-hotels' };
const about = (q) => (/kostet|Preis/.test(q) ? 'preis' : /gehör/i.test(q) ? 'besitz' : /Google verl|verlieren|Plätze/i.test(q) ? 'umzug' : /lange|schnell/i.test(q) ? 'zeit' : /Text/.test(q) ? 'texte' : /ausprobier|testen/.test(q) ? 'test' : /selbst (ändern|pflegen)/.test(q) ? 'pflege' : /Bewertungen/.test(q) ? 'bew' : /ChatGPT/.test(q) ? 'gpt' : /Programm|software/i.test(q) ? 'software' : /garantier/.test(q) ? 'gar' : /bestehende|überarbeiten/.test(q) ? 'alt' : /Personal|Mitarbeiter/.test(q) ? 'team' : q);
// Fills up to seven questions and never asks the same thing twice.
export const mehr = (k, faq, n = 7) => { const have = new Set(faq.map(([q]) => about(q))), out = [...faq]; for (const x of [...(L[k] || L[same[k]] || L[/^webdesign-/.test(k) ? W : 'demo']), ...L.demo.slice(1)]) { if (out.length >= n) break; if (have.has(about(x[0]))) continue; have.add(about(x[0])); out.push(x); } if (out.length < n) throw new Error('fragen-mehr.js: only ' + out.length + ' questions for ' + k); return out; };
