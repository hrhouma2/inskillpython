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
assert(pages.size >= 46, 'Les pages françaises et arabes doivent être générées');

for (const [url, $] of pages) {
  const locale = url.startsWith('/ar/') ? 'ar' : 'fr';
  const errorPage = /\/404(?:\.html|\/)$/u.test(url);
  assert.equal($('html').attr('lang'), locale, `${url} langue manquante`);
  assert.equal($('html').attr('dir'), locale === 'ar' ? 'rtl' : 'ltr', `${url} sens de lecture incorrect`);
  assert.equal($('main h1').length, 1, `${url} doit avoir un seul H1 principal`);
  assert.equal($('main').length, 1, `${url} contenu principal manquant`);
  const title = $('title').text().trim();
  const description = $('meta[name="description"]').attr('content');
  assert(title && !titles.has(title), `${url} titre absent ou dupliqué`);
  assert(description && !descriptions.has(description), `${url} description absente ou dupliquée`);
  titles.add(title);
  descriptions.add(description);
  const canonicalPath = url.replace(/404\.html$/, '404/');
  assert.equal($('link[rel="canonical"]').attr('href'), `${origin}${canonicalPath}`, `${url} canonique incorrecte`);
  assert.equal($('meta[property="og:url"]').attr('content'), `${origin}${canonicalPath}`);
  const robots = $('meta[name="robots"]').attr('content');
  assert(errorPage ? robots?.includes('noindex') : !robots?.includes('noindex'), `${url} indexation incorrecte`);
  if (!errorPage) {
    const frenchPath = url.replace(/^\/ar(?=\/)/, '') || '/';
    for (const [language, target] of [['fr', frenchPath], ['ar', `/ar${frenchPath}`], ['x-default', frenchPath]]) {
      assert.equal($(`link[rel="alternate"][hreflang="${language}"]`).attr('href'), `${origin}${target}`, `${url} hreflang ${language} incorrect`);
      assert(pages.has(target), `${url} traduction manquante ${target}`);
    }
    const otherPath = locale === 'ar' ? frenchPath : `/ar${frenchPath}`;
    assert.equal($('a.language-switch').attr('href'), otherPath, `${url} sélecteur de langue incorrect`);
    if (locale === 'ar') {
      const original = pages.get(frenchPath);
      assert.deepEqual($('.prose pre code').toArray().map((node) => $(node).text()), original('.prose pre code').toArray().map((node) => original(node).text()), `${url} exemples différents entre langues`);
      assert.equal($('.prose h2').length, original('.prose h2').length, `${url} sections de traduction manquantes`);
      const narrative = $('main').clone();
      narrative.find('pre, code, .logo').remove();
      assert((narrative.text().match(/[\u0600-\u06ff]/g) ?? []).length > 100, `${url} contenu arabe insuffisant`);
    }
  }
  for (const element of $('script[type="application/ld+json"]').toArray()) {
    const data = JSON.parse($(element).text());
    const article = data['@graph']?.find((item) => item['@type'] === 'Article');
    if (article) {
      assert(Date.parse(article.datePublished) <= Date.parse(article.dateModified), `${url} dates incohérentes`);
      assert.equal(article.mainEntityOfPage, `${origin}${url}`);
      assert.equal(article.inLanguage, locale);
      assert(article.author?.url && article.author?.name, `${url} attribution manquante`);
    }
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
  if (!/\/404(?:\.html|\/)$/u.test(url)) assert(sitemap.includes(`${origin}${url}</loc>`), `${url} absente du sitemap`);
}
assert(!sitemap.includes('/404'));
assert(!sitemap.includes('.zip'), 'Les archives doivent rester hors du sitemap');
assert(!sitemap.includes('/version.json'), 'La version technique doit rester hors du sitemap');
console.log(`${pages.size} pages contrôlées. Traductions, RTL, hreflang, métadonnées, liens, ancres, JSON-LD et sitemap valides.`);
