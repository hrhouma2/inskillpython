import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { load } from 'cheerio';

// Dates éditoriales issues du HTML publié, jamais l'heure de construction.
const filename = path.resolve('dist/sitemap-0.xml');
const xml = load(await readFile(filename, 'utf8'), { xmlMode: true });
const documents = new Map();
const modified = new Map();
for (const node of xml('url').toArray()) {
  const url = xml(node).find('loc').text();
  const html = load(await readFile(path.join('dist', new URL(url).pathname, 'index.html'), 'utf8'));
  const graph = html('script[type="application/ld+json"]').toArray().flatMap((script) => JSON.parse(html(script).text())['@graph'] ?? []);
  documents.set(url, graph);
  const article = graph.find((item) => item['@type'] === 'Article');
  if (article?.dateModified) modified.set(url, article.dateModified);
}
for (const [url, graph] of documents) {
  const collection = graph.find((item) => item['@type'] === 'CollectionPage');
  const dates = (collection?.mainEntity?.itemListElement ?? []).map((item) => modified.get(item.url)).filter(Boolean).sort();
  if (dates.length) modified.set(url, dates.at(-1));
}
for (const node of xml('url').toArray()) {
  const date = modified.get(xml(node).find('loc').text());
  xml(node).find('lastmod').remove();
  if (date) xml(node).append(`<lastmod>${date}</lastmod>`);
}
await writeFile(filename, xml.xml());
console.log(`Sitemap enrichi avec ${modified.size} dates éditoriales.`);
