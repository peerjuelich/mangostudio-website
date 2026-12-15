// Copies the pages that still live only on the Webflow staging site into this repository,
// so they are served from here and no longer depend on Webflow. Run by the "Import staging
// pages" workflow. Pages that already exist natively in src/pages are skipped.
import { mkdir, writeFile, readdir, rm } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';

const ORIGIN = 'https://jesuss-spectacular-site-4352b5.webflow.io';
const OUT = 'content/legacy';
const ASSETS = 'public/legacy';
const nativeIndustry = (await readdir('content/branchen')).filter((f) => f.endsWith('.json')).map((f) => '/' + f.replace(/\.json$/, ''));
// /social-media and /linkedin are no longer offered as separate services.
const SKIP_EXACT = new Set(['/', '/branchen', '/hero-test', '/wissen', '/ergebnisse', '/ueber-uns', '/fragen', '/so-arbeiten-wir', '/leistungen', '/preise', '/individuelle-projekte', '/websites', '/ki-automatisierung', '/sichtbarkeits-analyse', '/umsetzung', '/monatliche-betreuung', '/google-ads', '/kontakt', '/kostenloser-check', '/glossar', '/fakten', '/impressum', '/datenschutz', '/404', '/401', '/search', '/social-media', '/linkedin', ...nativeIndustry]);
const SKIP_PREFIX = ['/glossar', '/team', '/wissen', '/ergebnisse', '/en', '/kategorie'];

const nativeArticles = new Set((await readdir('content/wissen')).map((f) => '/wissen/' + f.replace(/\.md$/, '')));
const get = async (url) => { const r = await fetch(url, { headers: { 'user-agent': 'mangostudio-import' } }); if (!r.ok) throw new Error(`${r.status} ${url}`); return r; };
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

const sitemap = await (await get(ORIGIN + '/sitemap.xml')).text();
const paths = [...new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1].trim()).pathname.replace(/\/$/, '') || '/'))]
  .filter((p) => !SKIP_EXACT.has(p) && !SKIP_PREFIX.some((x) => p === x || p.startsWith(x + '/')) && !nativeArticles.has(p))
  .sort();

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });
await mkdir(ASSETS, { recursive: true });

const saved = new Map();
async function localCss(href) {
  const url = new URL(decode(href), ORIGIN).href;
  if (saved.has(url)) return saved.get(url);
  const css = await (await get(url)).text();
  const name = createHash('sha1').update(url).digest('hex').slice(0, 10) + '-' + path.basename(new URL(url).pathname).replace(/[^a-zA-Z0-9._-]/g, '');
  await writeFile(path.join(ASSETS, name), css);
  saved.set(url, '/legacy/' + name);
  return '/legacy/' + name;
}

const report = [];
for (const p of paths) {
  try {
    const html = await (await get(ORIGIN + p)).text();
    const main = /<main\b[^>]*>([\s\S]*)<\/main>/i.exec(html);
    if (!main) { report.push(`${p}: no <main>, skipped`); continue; }
    const title = decode((/<title>([^<]*)<\/title>/i.exec(html) || [, ''])[1]);
    const description = decode((/<meta[^>]+name="description"[^>]+content="([^"]*)"/i.exec(html) || /<meta[^>]+content="([^"]*)"[^>]+name="description"/i.exec(html) || [, ''])[1]);
    // Stylesheets and style blocks that come before the page content: the document head and the
    // style embeds Webflow placed in the old header.
    const head = html.slice(0, main.index);
    const css = [];
    for (const m of head.matchAll(/<link[^>]+rel="stylesheet"[^>]*>/gi)) { const h = /href="([^"]+)"/.exec(m[0]); if (h) css.push(await localCss(h[1])); }
    const inlineCss = [...head.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join('\n');
    const schemas = [...html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1].trim());
    // Scripts after </main> that are ours (animation helpers). Webflow's own runtime is left out.
    const tail = html.slice(html.lastIndexOf('</main>'));
    const js = [...tail.matchAll(/<script[^>]+src="([^"]+)"[^>]*>/gi)].map((m) => decode(m[1])).filter((s) => !/webflow|jquery|d3e54v103j8qbb/i.test(s));
    const file = path.join(OUT, p.slice(1) + '.json');
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, JSON.stringify({ path: p, title, description, css, inlineCss, js, schemas, html: main[1] }, null, 1));
    report.push(`${p}: ok (${Math.round(main[1].length / 1024)} KB)`);
  } catch (e) { report.push(`${p}: FAILED ${e.message}`); }
}
await writeFile(path.join(OUT, '_report.txt'), report.join('\n') + '\n');
console.log(report.join('\n'));
