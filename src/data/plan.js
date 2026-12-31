// The website plan for 39 euros (idea from the TikTok lives, review of 27 December 2026).
// PAY: Peer's Stripe payment link. If it is ever empty, the page takes the order and we send the link by WhatsApp.
// In Stripe: after payment redirect to https://mangostudio.ai/website-plan/danke (English buyers: the page itself offers English).
export const PAY = 'https://pay.mangostudio.ai/b/aFadR9cgF3h3bNo9CY1gs0z';
export const tools = ['Claude', 'ChatGPT', 'Lovable', 'Cursor', 'v0 oder Bolt', 'WordPress oder Baukasten', 'Weiß ich nicht'];
// Five typical mistakes, invented bakery. [tab, mistake, what it costs, name of the fix, minutes, prompt]
export const woche = [
  ['Google', 'Google kennt nur „Home“', 'So heißt Ihre Startseite in der Suche. Dass Sie backen, sieht niemand.', 'Neuer Seitentitel', 2, 'Ändere den Seitentitel der Startseite in „Bäckerei in Lüneburg, frisches Brot ab 6 Uhr“. Alles andere bleibt.'],
  ['ChatGPT', 'ChatGPT sieht eine leere Seite', 'Ihr Text entsteht erst im Browser. Manche KI-Suchen lesen deshalb fast nichts von Ihrer Website.', 'Text sichtbar machen', 10, 'Liefere jede Seite fertig mit Überschriften, Texten und Links aus, auch ohne JavaScript. Das Design bleibt gleich.'],
  ['Produkte', 'Hochzeitstorten findet keiner', 'Auf Ihrer Website steht dazu nur ein Satz. Zwei andere Bäckereien haben eine ganze Seite.', 'Eigene Seite anlegen', 10, 'Lege die Seite /hochzeitstorten im Design der Startseite an. Der fertige Text steht unter diesem Prompt.'],
  ['Handy', 'Ihr Foto lädt zu lange', 'Mit 6 MB ist es viel zu groß fürs Handy. Wer unterwegs sucht, tippt auf Zurück.', 'Foto verkleinern', 2, 'Verkleinere das Foto auf der Startseite auf höchstens 200 KB. Größe und Ausschnitt bleiben gleich.'],
  ['Anfragen', 'Ihre Nummer steht ganz unten', 'Wer bestellen will, sucht danach und ruft vielleicht woanders an.', 'Nummer nach oben', 3, 'Setze auf jede Seite oben rechts den Button „Jetzt anrufen“ mit unserer Nummer. Alles andere bleibt.'],
];
