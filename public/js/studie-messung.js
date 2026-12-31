// Measuring script of our website study. It reads one homepage, robots.txt and sitemap.xml the way a visitor's browser can.
// "raw" is the page as the server sends it, before any JavaScript runs. That is what a crawler without JavaScript gets.
const get = async (u) => { try { const r = await fetch(u); return [r.status, await r.text()]; } catch (e) { return [0, '']; } };
const [[status, html], [rs, robots], [ss, sitemap]] = await Promise.all([location.href, '/robots.txt', '/sitemap.xml'].map(get));
const raw = new DOMParser().parseFromString(html, 'text/html'), all = (d, s) => [...d.querySelectorAll(s)], page = document;
// Text for browsers without JavaScript (noscript) counts for the raw page only.
const words = (d) => { const b = d.body.cloneNode(true); all(b, 'script,style,svg,template' + (d === page ? ',noscript' : '')).forEach((x) => x.remove()); return b.textContent.split(/\s+/).filter(Boolean).length; };
const meta = (d, n) => (all(d, `meta[name="${n}"],meta[property="${n}"]`)[0] || {}).content || '';
let group = [], last = '', shut = [], sm = '';
for (const l of robots.split('\n')) { const [k, v] = l.replace(/#.*/, '').split(/:(.*)/).map((x) => (x || '').trim()); if (/^user-agent$/i.test(k)) { if (last !== 'u') group = []; group.push(v); last = 'u'; } else if (k) { if (/^disallow$/i.test(k) && v === '/') shut.push(...group); if (/^sitemap$/i.test(k)) sm = sm || v; last = 'r'; } }
let locs = (sitemap.match(/<loc>/g) || []).length; if (!locs && sm) { const [, t] = await get(sm.replace(/^https?:\/\/[^/]+/, '')); locs = (t.match(/<loc>/g) || []).length; }
const ld = (d) => all(d, 'script[type="application/ld+json"]').map((x) => x.textContent).join(), types = [...new Set((ld(page) + ld(raw)).match(/"@type":\s*"\w+/g) || [])].map((x) => x.split('"').pop());
const text = page.body.innerText, bots = shut.filter((x) => /^(\*|gptbot|oai-searchbot|chatgpt-user|googlebot|bingbot|claude-searchbot|perplexitybot)$/i.test(x));
return JSON.stringify({ h: location.host, p: location.pathname.slice(0, 20), s: status, w: [words(raw), words(page)], t: raw.title.slice(0, 90), T: page.title === raw.title ? '' : page.title.slice(0, 60), d: [meta(raw, 'description').length, meta(page, 'description').length],
  h1: [all(raw, 'h1').length, all(page, 'h1').length, (all(raw, 'h1')[0] || all(page, 'h1')[0] || { textContent: '' }).textContent.trim().replace(/\s+/g, ' ').slice(0, 70)], ld: [ld(raw) ? 1 : 0, types.slice(0, 8).join().slice(0, 100)], r: [rs, /user-agent/i.test(robots) ? 1 : 0, bots.join()], m: [ss, locs],
  n: /noindex/i.test(meta(page, 'robots') + meta(raw, 'robots')) ? 1 : 0, c: (all(raw, 'link[rel=canonical]')[0] || {}).href || '', og: meta(page, 'og:image') ? 1 : 0, i: [all(page, 'img').filter((x) => !(x.getAttribute('alt') || '').trim()).length, all(page, 'img').length],
  k: [all(page, '[href^="tel:"]').length, all(page, '[href*="wa.me"],[href*="whatsapp"]').length, all(page, '[href^="mailto:"]').length, all(page, 'form').length, /\+?\d[\d ()/-]{8,}\d/.test(text) ? 1 : 0], v: /★|review|bewertung|testimonial|recens|opini|omdöme|anmeld|atsiliep/i.test(text) ? 1 : 0, y: (text.match(/(?:©|copyright)[^\n]{0,20}(20\d\d)/i) || [])[1] || '', lo: /lorem ipsum/i.test(text) ? 1 : 0,
  g: [...new Set((html.match(/lovable|wixstatic|cdn\.shopify|wp-content|framerusercontent|squarespace|webflow|_next|base44|hostinger|godaddy|webador|jimdo/gi) || []).map((x) => x.toLowerCase()))].join().slice(0, 40), l: raw.documentElement.lang });
