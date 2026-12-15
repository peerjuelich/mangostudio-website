// RSS feed of the Wissen articles.
import { getArticles } from '../../lib/articles.js';
const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export function GET() {
  const base = 'https://mangostudio.ai';
  const items = getArticles().map((a) => `<item><title>${esc(a.name)}</title><link>${base}/wissen/${a.slug}</link><guid>${base}/wissen/${a.slug}</guid><description>${esc(a.answer || a.description)}</description><category>${esc(a.category)}</category>${a.date ? `<pubDate>${new Date(a.date + 'T08:00:00Z').toUTCString()}</pubDate>` : ''}</item>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>Mango Studio Wissen</title><link>${base}/wissen</link><description>Antworten auf die Fragen, die Unternehmen zu Google und ChatGPT stellen.</description><language>de</language>\n${items}\n</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
