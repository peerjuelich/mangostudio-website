import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://mangostudio.ai',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap()],
});
