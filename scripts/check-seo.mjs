import { readFile, readdir, access } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { load } from 'cheerio';
import { basePath, localeForPath, localeInfo } from '../src/lib/locales.mjs';

const root = path.resolve('dist');
const origin = 'https://inskillpython.com';
const pages = new Map();
const titles = new Set();
const descriptions = new Set();
const articleDates = new Map();
const internalLinks = new Map();
const chineseFonts = JSON.parse(await readFile(path.join(root, 'fonts/noto-sans-sc/coverage.json'), 'utf8'));
const chineseGlyphs = new Set(chineseFonts.flatMap(font => font.codepoints));
for (const font of chineseFonts) await access(path.join(root, 'fonts/noto-sans-sc', font.file));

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
assert.equal(pages.size, Object.keys(localeInfo).length * 40, 'Chaque langue doit proposer toutes les pages');

for (const {prefix} of Object.values(localeInfo)) {
  const home = pages.get(prefix + '/');
  for (const path of ['/tutoriels/dictionnaire-compter-votes-python/', '/tutoriels/liste-tuple-copie-panier-python/', '/exercices/jeu-python-indices-corrige/']) {
    assert(home(`a[href="${prefix}${path}"]`).length, `${prefix} atelier absent de l'accueil : ${path}`);
  }
  const labPath = prefix + '/exercices/chasse-aux-bugs-python/';
  assert(home(`a[href="${labPath}"]`).length, `${prefix} lien vers la chasse aux bugs absent`);
  const lab = pages.get(labPath);
  assert.equal(lab('#lab [data-mission]').length, 3);
  assert.equal(lab('#lab [data-slot]').length, 6);
  assert.equal(lab('#lab [data-save]').length, 1);
  const lesson = pages.get(prefix + '/tutoriels/dictionnaire-compter-votes-python/');
  const steps = lesson('[data-votes] [data-step]');
  assert.equal(steps.length, 6, 'Chaque bulletin doit avoir une étape');
  const expected = [[1], [1, 1], [2, 1], [2, 1], [2, 2], [3, 2]];
  steps.each((i, node) => {
    const panels = lesson(node).find('.board');
    assert.equal(panels.length, 2);
    const totals = index => panels.eq(index).find('.tally b').toArray().map(el => Number(lesson(el).text()));
    assert.deepEqual(totals(0), expected[i].map(() => 1));
    assert.deepEqual(totals(1), expected[i]);
  });
}

for (const [url, $] of pages) {
  const locale = localeForPath(url);
  const errorPage = /\/404(?:\.html|\/)$/u.test(url);
  assert.equal($('html').attr('lang'), locale, `${url} langue manquante`);
  assert.equal($('html').attr('dir'), locale === 'ar' ? 'rtl' : 'ltr', `${url} sens de lecture incorrect`);
  if (locale === 'zh-Hans') {
    const visible = $('body').clone();
    visible.find('script, style').remove();
    for (const character of visible.text()) {
      const value = character.codePointAt(0);
      if (value >= 0x3400 && value <= 0x9fff) assert(chineseGlyphs.has(value), `${url} caractère absent de la police : ${character}`);
    }
  }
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
    const frenchPath = basePath(url);
    const alternatePaths = Object.entries(localeInfo).map(([language, info]) => [language, `${info.prefix}${frenchPath}`]);
    for (const [language, target] of [...alternatePaths, ['x-default', frenchPath]]) {
      assert.equal($(`link[rel="alternate"][hreflang="${language}"]`).attr('href'), `${origin}${target}`, `${url} hreflang ${language} incorrect`);
      assert(pages.has(target), `${url} traduction manquante ${target}`);
    }
    assert.equal($('link[rel="alternate"][hreflang]').length, alternatePaths.length + 1, `${url} langues alternatives incorrectes`);
    assert.equal($('a.language-switch').length, alternatePaths.length - 1, `${url} sélecteur incomplet`);
    for (const [language, target] of alternatePaths.filter(([language]) => language !== locale)) {
      assert.equal($(`a.language-switch[hreflang="${language}"]`).attr('href'), target, `${url} sélecteur de langue incorrect`);
    }
    if (locale !== 'fr') {
      const original = pages.get(frenchPath);
      assert.deepEqual($('.prose pre code').toArray().map((node) => $(node).text()), original('.prose pre code').toArray().map((node) => original(node).text()), `${url} exemples différents entre langues`);
      assert.equal($('.prose h2').length, original('.prose h2').length, `${url} sections de traduction manquantes`);
      if (locale === 'ar') {
        const narrative = $('main').clone();
        narrative.find('pre, code, .logo').remove();
        assert((narrative.text().match(/[\u0600-\u06ff]/g) ?? []).length > 100, `${url} contenu arabe insuffisant`);
      }
    }
  }
  for (const element of $('script[type="application/ld+json"]').toArray()) {
    const data = JSON.parse($(element).text());
    const page = data['@graph']?.find((item) => ['WebPage', 'CollectionPage'].includes(item['@type']));
    if (data['@graph']) {
      assert(page, `${url} entité de page manquante`);
      assert.equal(page.inLanguage, locale);
      assert.equal(page.url, `${origin}${canonicalPath}`);
      if (page['@type'] === 'CollectionPage') {
        const entries = page.mainEntity.itemListElement;
        assert.equal(page.mainEntity.numberOfItems, $('.category-list .lesson-card').length);
        assert.equal(entries.length, page.mainEntity.numberOfItems);
        entries.forEach((entry, index) => {
          assert.equal(entry.position, index + 1);
          const card = $('.category-list .lesson-card').eq(index);
          assert.equal(entry.url, new URL(card.attr('href'), origin).href);
          assert.equal(entry.name, card.find('h2').text());
        });
      }
    }
    const article = data['@graph']?.find((item) => item['@type'] === 'Article');
    if (article) {
      assert(Date.parse(article.datePublished) <= Date.parse(article.dateModified), `${url} dates incohérentes`);
      assert.equal(article.mainEntityOfPage, `${origin}${url}`);
      assert.equal(article.inLanguage, locale);
      assert(article.author?.url && article.author?.name, `${url} attribution manquante`);
      articleDates.set(`${origin}${url}`, article.dateModified);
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
  internalLinks.set(url, $('a[href]').toArray().map((node) => new URL($(node).attr('href'), `${origin}${url}`)).filter((target) => target.origin === origin && pages.has(target.pathname)).map((target) => target.pathname));
  if (locale !== 'fr') {
    for (const node of $('main a[href]').toArray()) {
      const target = new URL($(node).attr('href'), `${origin}${url}`);
      if (target.origin === origin && pages.has(target.pathname)) assert.equal(localeForPath(target.pathname), locale, `${url} lien de contenu dans une autre langue`);
    }
  }
}

const reached = new Set();
const queue = ['/'];
while (queue.length) {
  const url = queue.pop();
  if (reached.has(url)) continue;
  reached.add(url);
  queue.push(...(internalLinks.get(url) ?? []));
}
for (const url of pages.keys()) if (!/\/404(?:\.html|\/)$/u.test(url)) assert(reached.has(url), `${url} page orpheline`);

const sitemapIndex = await readFile(path.join(root, 'sitemap-index.xml'), 'utf8');
assert(sitemapIndex.includes(`${origin}/sitemap-0.xml`));
const sitemap = await readFile(path.join(root, 'sitemap-0.xml'), 'utf8');
const xml = load(sitemap, { xmlMode: true });
for (const node of xml('url').toArray()) {
  const url = xml(node).find('loc').text();
  const date = xml(node).find('lastmod').text();
  if (articleDates.has(url)) assert.equal(date, articleDates.get(url), `${url} date de sitemap incorrecte`);
  if (date) assert(Number.isFinite(Date.parse(date)) && Date.parse(date) <= Date.now(), `${url} date de sitemap invalide`);
}
for (const url of pages.keys()) {
  if (!/\/404(?:\.html|\/)$/u.test(url)) assert(sitemap.includes(`${origin}${url}</loc>`), `${url} absente du sitemap`);
}
assert(!sitemap.includes('/404'));
assert(!sitemap.includes('.zip'), 'Les archives doivent rester hors du sitemap');
assert(!sitemap.includes('/version.json'), 'La version technique doit rester hors du sitemap');
console.log(`${pages.size} pages contrôlées. Traductions, RTL, hreflang, métadonnées, maillage, ancres, JSON-LD et dates du sitemap valides.`);
