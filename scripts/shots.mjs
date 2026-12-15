// Takes screenshots of websites Mango Studio built, for the Websites page.
// Runs in GitHub Actions (see .github/workflows/shots.yml) and saves into public/img/sites.
import { chromium } from 'playwright';
import fs from 'node:fs';

const sites = [
  ['hanseherz', 'https://www.hanseherz-immobilien.de/'],
  ['fg-realestate', 'https://fg-realestate.de/'],
  ['lennartgeserich', 'https://lennartgeserich.de/'],
  ['zykluscoaching', 'https://zykluscoaching.com/'],
  ['danielschuetz', 'https://danielschuetz.online/'],
  ['autorenexpress', 'https://www.autorenexpress.de/'],
  ['juanvaldez-nz', 'https://nz.juanvaldez.com/'],
  ['immobilien-klose', 'https://immobilien-klose.de/'],
];
const out = 'public/img/sites';
fs.mkdirSync(out, { recursive: true });
const report = [];
const browser = await chromium.launch();
for (const [name, url] of sites) {
  for (const [kind, vp] of [['d', { width: 1440, height: 900 }], ['m', { width: 390, height: 844 }]]) {
    const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: kind === 'm' ? 2 : 1, locale: 'de-DE',
      isMobile: kind === 'm', hasTouch: kind === 'm' });
    const page = await ctx.newPage();
    try {
      await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 }).catch(() => page.goto(url, { waitUntil: 'load', timeout: 45000 }));
      await page.waitForTimeout(2500);
      // Close cookie notices the way a visitor would decline them.
      for (const label of ['Ablehnen', 'Alle ablehnen', 'Nur notwendige', 'Nur essenzielle', 'Decline', 'Reject all', 'Reject']) {
        const b = page.getByRole('button', { name: label, exact: false }).first();
        if (await b.isVisible().catch(() => false)) { await b.click().catch(() => {}); await page.waitForTimeout(800); break; }
      }
      await page.screenshot({ path: `${out}/${name}-${kind}.jpg`, type: 'jpeg', quality: 82 });
      report.push(`${name}-${kind} ok ${await page.title()}`);
    } catch (e) { report.push(`${name}-${kind} FAILED ${String(e).slice(0, 120)}`); }
    await ctx.close();
  }
}
await browser.close();
fs.writeFileSync(`${out}/_report.txt`, report.join('\n') + '\n');
console.log(report.join('\n'));
