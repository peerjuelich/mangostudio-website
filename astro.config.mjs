import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';

// Articles carry the date of their content, so the sitemap can tell search engines when each one last changed.
const articleDates = Object.fromEntries(fs.readdirSync('content/wissen').filter((f) => f.endsWith('.md')).map((f) => {
  const t = fs.readFileSync(`content/wissen/${f}`, 'utf8');
  const slug = (t.match(/^slug:\s*(.+)$/m) || [])[1], d = (t.match(/^written_on:\s*(\d{2})\.(\d{2})\.(\d{4})/m) || []);
  return [slug && slug.trim(), d[3] ? `${d[3]}-${d[2]}-${d[1]}` : null];
}).filter(([s, d]) => s && d));

export default defineConfig({
  site: 'https://mangostudio.ai',
  trailingSlash: 'never',
  build: { format: 'file' },
  redirects: { '/individuelle-projekte': '/ki-automatisierung', '/contact': '/kontakt', '/social-media': '/leistungen', '/linkedin': '/leistungen' },
  integrations: [sitemap({ serialize(item) { const m = item.url.match(/\/wissen\/([^/]+)$/); if (m && articleDates[m[1]]) item.lastmod = articleDates[m[1]]; return item; } })],
  vite: { build: { rollupOptions: { output: { assetFileNames: '_astro/[name][extname]' } } } },
});
