// The pictures in the menu: every service page as a complete screenshot in the shape of the card (640 x 768), German and English, light and dark.
// node tools/menu-bilder.mjs http://localhost:4322   (needs playwright and sharp)
import { createRequire } from 'node:module'; import { serviceGroups } from '../src/data/nav.js';
const need = createRequire('/home/claude/'), { chromium } = need('playwright'), sharp = createRequire(import.meta.url)('sharp'), U = process.argv[2], b = await chromium.launch();
for (const mode of ['light', 'dark']) { const p = await b.newPage({ viewport: { width: 460, height: 552 }, deviceScaleFactor: 2, colorScheme: mode });
  for (const lang of ['', '/en']) for (const [, , u] of serviceGroups.flatMap((g) => g.items)) {
    await p.goto(U + lang + u, { waitUntil: 'networkidle' });
    // Small card, so only what can be read in it: headline, first paragraph, button. The three phones of the visibility page stand side by side.
    await p.addStyleTag({ content: `*{animation:none!important;transition:none!important}.ph-w,.crumb,.kiq-h>p{display:none!important}
      .phx.phx.phx.is-voll{min-height:0!important;height:calc(100svh - 64px - 24px)!important;box-sizing:border-box}.phx h1{font-size:42px!important}.phx .ph-l{font-size:19px!important;margin-top:14px!important}
      .kiq.kiq{padding-top:20px!important}.kiq .kiq-h h1{font-size:42px!important}.kiq.kiq .kiq-p{display:flex!important;justify-content:center;gap:14px;height:auto!important;margin:24px 0 0!important;transform:none!important;overflow:visible}.kiq.kiq .kiq-f{position:static!important;margin:0!important;transform:none!important;translate:none!important;opacity:1!important;filter:none!important;zoom:.485}.kiq-f figcaption{display:none!important}.kiq-w{visibility:hidden}` });
    await p.waitForTimeout(400);
    const s = await p.screenshot(), n = `mv-${u.split('/').pop()}${lang ? '-en' : ''}${mode === 'dark' ? '-d' : ''}`;
    await sharp(s).resize(640, 768).webp({ quality: 84 }).toFile(`public/m/${n}.webp`); } }
await b.close();
