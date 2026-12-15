// Preview builds live under a sub-path (for example /mangostudio-website on GitHub Pages).
// The site itself is written for the domain root, so this rewrites root-relative
// addresses in the built files when SITE_BASE is set. Production builds leave it unset.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const base = (process.env.SITE_BASE || '').replace(/\/$/, '');
if (base) {
  const walk = async (dir) => {
    for (const e of await readdir(dir, { withFileTypes: true })) {
      const p = join(dir, e.name);
      if (e.isDirectory()) await walk(p);
      else if (/\.(html|css)$/.test(e.name)) {
        let s = await readFile(p, 'utf8');
        s = s.replace(/(href|src|action)=(["'])\/(?!\/)/g, `$1=$2${base}/`).replace(/url\(\/(?!\/)/g, `url(${base}/`).replace(/;url=\/(?!\/)/g, `;url=${base}/`);
        s = s.replace(/srcset="([^"]*)"/g, (m, v) => `srcset="${v.replace(/(^|,\s*)\/(?!\/)/g, `$1${base}/`)}"`);
        await writeFile(p, s);
      }
    }
  };
  await walk('dist');
  console.log('prefixed with', base);
}
