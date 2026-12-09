import { readFile, readdir, access } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { load } from 'cheerio';

const root = path.resolve('dist');
const origin = 'https://inskillpython.com';
const pages = new Map();
const titles = new Set();
const descriptions = new Set();

async function readPages(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const filename = path.join(directory, entry.name);
    if (entry.isDirectory()) await readPages(filename);
    else if (entry.name.endsWith('.html')) {
      const relative = path.relative(root, filename).replaceAll('\\', '/');
      const url = relative === 'index.html' ? '/' : `/${relative.replace(/index\.html$/, '')}`;
      pages.set(url, load(await readFile(filename, 'utf8')));
    }
  }
}

await readPages(root);
assert(pages.size >= 15, 'Les pages principales doivent être générées');

for (const [url, $] of pages) {
  assert.equal($('html').attr('lang'), 'fr', `${url} langue manquante`);
  assert.equal($('main h1').length, 1, `${url} doit avoir un seul H1 principal`);
  assert.equal($('main').length, 1, `${url} contenu principal manquant`);
  const title = $('title').text().trim();
  const description = $('meta[name="description"]').attr('content');
  assert(title && !titles.has(title), `${url} titre absent ou dupliqué`);
  assert(description && !descriptions.has(description), `${url} description absente ou dupliquée`);
  titles.add(title);
  descriptions.add(description);
  const canonicalPath = url === '/404.html' ? '/404/' : url;
  assert.equal($('link[rel="canonical"]').attr('href'), `${origin}${canonicalPath}`, `${url} canonique incorrecte`);
  assert.equal($('meta[property="og:url"]').attr('content'), `${origin}${canonicalPath}`);
  const robots = $('meta[name="robots"]').attr('content');
  assert(url === '/404.html' ? robots?.includes('noindex') : !robots?.includes('noindex'), `${url} indexation incorrecte`);
  for (const element of $('script[type="application/ld+json"]').toArray()) {
    JSON.parse($(element).text());
  }
  for (const element of $('a[href], link[rel="icon"], meta[property="og:image"]').toArray()) {
    const href = $(element).attr('href') ?? $(element).attr('content');
    if (!href) continue;
    const target = new URL(href, `${origin}${url}`);
    if (target.origin !== origin) continue;
    if (pages.has(target.pathname)) {
      if (target.hash) {
        const id = decodeURIComponent(target.hash.slice(1));
        assert(pages.get(target.pathname)(`[id]`).toArray().some((node) => node.attribs.id === id), `${url} ancre cassée ${href}`);
      }
    } else {
      await access(path.join(root, decodeURIComponent(target.pathname)));
    }
  }
}

const sitemapIndex = await readFile(path.join(root, 'sitemap-index.xml'), 'utf8');
assert(sitemapIndex.includes(`${origin}/sitemap-0.xml`));
const sitemap = await readFile(path.join(root, 'sitemap-0.xml'), 'utf8');
for (const url of pages.keys()) {
  if (url !== '/404.html') assert(sitemap.includes(`${origin}${url}</loc>`), `${url} absente du sitemap`);
}
assert(!sitemap.includes('/404'));
console.log(`${pages.size} pages contrôlées. Métadonnées, liens, ancres, JSON-LD et sitemap valides.`);
