import { copyFile, mkdir, rm, writeFile } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { transform } from 'sucrase';

registerHooks({
  load(url, context, nextLoad) {
    if (!url.endsWith('.jsx')) return nextLoad(url, context);
    const code = readFileSync(new URL(url), 'utf8');
    return { format: 'module', shortCircuit: true, source: transform(code, { transforms: ['jsx'], jsxRuntime: 'automatic', production: true }).code };
  },
});

const { Site, pages, domain } = await import('./site.jsx');
await rm('dist', { recursive: true, force: true });
await mkdir('dist/assets', { recursive: true });
await copyFile('favicon.svg', 'dist/favicon.svg');
for (const asset of ['transformer.webp', 'transformer-mobile.webp', 'equipment.webp', 'switchgear.webp', 'switchgear-mobile.webp', 'breaker.webp', 'breaker-mobile.webp', 'vancouver.webp', 'share.jpg', 'inter.woff2', 'inter-license.txt', 'fields.js', 'site.js', 'canada.svg']) {
  await copyFile(asset, `dist/assets/${asset}`);
}

for (const page of pages) {
  const destination = page.file ?? `${page.path}index.html`;
  const file = new URL(`./dist${destination}`, import.meta.url);
  await mkdir(new URL('./', file), { recursive: true });
  await writeFile(file, '<!doctype html>\n' + renderToStaticMarkup(createElement(Site, { page })));
}

const locations = pages.filter(page => !page.noindex).map(page => `  <url><loc>${domain}${page.path}</loc></url>`);
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${locations.join('\n')}\n</urlset>\n`);
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${domain}/sitemap.xml\n`);
console.log(`Built ${pages.length} pages, sitemap and robots.txt.`);
