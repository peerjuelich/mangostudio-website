// The website plan for 39 euros (idea from the TikTok lives, review of 27 December 2026).
// PAY: Peer's Stripe payment link. If it is ever empty, the page takes the order and we send the link by WhatsApp.
// In Stripe: after payment redirect to https://mangostudio.ai/website-plan/danke (English buyers: the page itself offers English).
export const PAY = 'https://pay.mangostudio.ai/b/aFadR9cgF3h3bNo9CY1gs0z';
export const tools = ['Claude', 'ChatGPT', 'Lovable', 'Cursor', 'v0 oder Bolt', 'WordPress oder Baukasten', 'Weiß ich nicht'];
// Five typical mistakes, invented bakery. [tab, mistake, what it costs, name of the fix, minutes, prompt]
export const woche = [
  ['Google', 'Google kennt nur „Home“', 'Wer eine Bäckerei sucht, klickt deshalb auf die anderen.', 'Neuer Seitentitel', 2, 'Ändere den Seitentitel in „Bäckerei in Lüneburg, frisches Brot ab 6 Uhr“.'],
  ['ChatGPT', 'ChatGPT sieht eine leere Seite', 'Ihr Text lädt erst im Browser, und darauf wartet ChatGPT nicht.', 'Text zeigen', 20, 'Liefere jede Seite mit fertigem Text aus, auch ohne JavaScript. Das Design bleibt gleich.'],
  ['Produkte', 'Hochzeitstorten findet keiner', 'Sie haben dafür einen Satz, andere Bäckereien eine ganze Seite.', 'Eigene Seite', 10, 'Lege die Seite „Hochzeitstorten“ im Design der Startseite an. Der Text steht darunter.'],
  ['Handy', 'Ihr Foto lädt zu lange', 'Wer unterwegs sucht, wartet nicht und tippt auf Zurück.', 'Foto verkleinern', 2, 'Verkleinere das Foto auf der Startseite auf höchstens 200 KB. Der Ausschnitt bleibt gleich.'],
  ['Anfragen', 'Ihre Nummer steht ganz unten', 'Wer bestellen will, sucht sie und ruft vielleicht woanders an.', 'Nummer oben', 3, 'Setze auf jede Seite oben rechts den Button „Jetzt anrufen“ mit unserer Nummer.'],
];
