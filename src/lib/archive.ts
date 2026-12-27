import { getCollection, type CollectionEntry } from 'astro:content';
import { readFile } from 'node:fs/promises';
import { strToU8, zipSync, type Zippable } from 'fflate';
import { lessonKey, lessonUrl } from './content';
import type { Locale } from './i18n';
import { localePacks, type ExtraLocale } from './locale-packs';

const singleExample: Partial<Record<Locale, string>> = {
  fr: '1 exemple indépendant, vérifié sous Python 3.13.',
  ar: 'مثال واحد مستقل تم التحقق منه باستخدام Python 3.13.',
  'pt-BR': '1 exemplo independente, verificado com Python 3.13.',
  en: '1 independent example, verified with Python 3.13.',
  es: '1 ejemplo independiente, verificado con Python 3.13.',
  hi: '1 स्वतंत्र उदाहरण, Python 3.13 से जाँचा गया।',
};

export async function archivePaths(locale: Locale) {
  return (await getCollection('lessons'))
    .filter((lesson) => lesson.data.locale === locale && /^```python[^\n]*\n/m.test(lesson.body ?? ''))
    .map((lesson) => ({ params: { slug: lessonKey(lesson) }, props: { lesson } }));
}

export async function createArchive(lesson: CollectionEntry<'lessons'>) {
  const source = (lesson.body ?? '').replaceAll('\r\n', '\n');
  const blocks = [...source.matchAll(/^```python[^\n]*\n([\s\S]*?)^```/gm)];
  const files: Zippable = {};
  blocks.forEach((block, index) => {
    files[`exemple-${String(index + 1).padStart(2, '0')}.py`] = strToU8(block[1]);
  });
  if (blocks.some((block) => block[1].includes('ventes.csv'))) {
    files['ventes.csv'] = new Uint8Array(await readFile('public/exemples/ventes.csv'));
  }
  if (Object.keys(lesson.data.exampleInputs).length) {
    files['entrees-exemples.json'] = strToU8(JSON.stringify(lesson.data.exampleInputs, null, 2));
  }
  const notice = lesson.data.locale in localePacks ? localePacks[lesson.data.locale as ExtraLocale].archive : undefined;
  const single = blocks.length === 1 ? singleExample[lesson.data.locale] : undefined;
  const translatedNotice = notice ? [
    `# ${lesson.data.title}`, '', `https://inskillpython.com${lessonUrl(lesson)}`, '',
    ...(Object.keys(lesson.data.exampleInputs).length ? [notice.input, ''] : []),
    single ?? notice.count.replace('{count}', String(blocks.length)), notice.extract, notice.windows, notice.unix, notice.assertions, notice.explanation, '',
  ].join('\n') : undefined;
  files['README.md'] = strToU8(translatedNotice ?? [
    `# ${lesson.data.title}`,
    '',
    `https://inskillpython.com${lessonUrl(lesson)}`,
    ...(Object.keys(lesson.data.exampleInputs).length ? [lesson.data.locale === 'ar'
      ? 'تطلب بعض الأمثلة إدخال قيم من الطرفية. يحتوي entrees-exemples.json على المدخلات المستخدمة للتحقق، مرقّمة بحسب ملفات الأمثلة.'
      : lesson.data.locale === 'pt-BR'
      ? 'Alguns exemplos pedem uma entrada no terminal. entrees-exemples.json contém os dados de verificação, numerados como os arquivos de exemplo.'
      : 'Certains exemples demandent une saisie au terminal. entrees-exemples.json contient les entrées de vérification, numérotées comme les fichiers.'] : []),
    '',
    ...(lesson.data.locale === 'ar' ? [
    single ?? `عدد الأمثلة المستقلة التي تم التحقق منها باستخدام Python 3.13 هو ${blocks.length}.`,
    'فك ضغط الملفات في مجلد ثم افتح الطرفية داخله.',
    'على Windows شغّل `py exemple-01.py`.',
    'على macOS أو Linux شغّل `python3 exemple-01.py`.',
    'تتحقق تعليمات assert المضمّنة من النتائج المتوقعة.',
    'تشرح صفحة الدرس كل مثال والملفات التي يقرؤها أو ينشئها.',
    ] : lesson.data.locale === 'pt-BR' ? [
    single ?? `${blocks.length} exemplos independentes, verificados com Python 3.13.`,
    'Extraia o arquivo ZIP para uma pasta e abra um terminal nessa pasta.',
    'No Windows, execute por exemplo `py exemple-01.py`.',
    'No macOS ou Linux, use `python3 exemple-01.py`.',
    'As instruções assert verificam os resultados esperados.',
    'A página da aula explica cada exemplo e os arquivos que ele utiliza ou produz.',
    ] : [
    single ?? `${blocks.length} exemples indépendants, vérifiés sous Python 3.13.`,
    'Décompressez cette archive dans un dossier, puis ouvrez-y un terminal.',
    'Sous Windows, lancez par exemple `py exemple-01.py`.',
    'Sous macOS ou Linux, utilisez `python3 exemple-01.py`.',
    'Les assertions intégrées vérifient les résultats attendus.',
    'La page source explique chaque exemple et les fichiers qu’il utilise ou produit.',
    ]),
    '',
  ].join('\n'));
  const archive = zipSync(files, { level: 6, mtime: lesson.data.published ?? lesson.data.updated });
  return new Response(Uint8Array.from(archive).buffer, {
    headers: {
      'Content-Type': 'application/zip',
      'Content-Disposition': `attachment; filename="${lessonKey(lesson)}.zip"`,
    },
  });
}
