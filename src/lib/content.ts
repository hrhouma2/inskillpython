import type { CollectionEntry } from 'astro:content';
import { localPath, type Locale } from './i18n';
import { localePacks, type ExtraLocale } from './locale-packs';

export const sections = {
  guides: {
    name: 'Guides Python',
    title: 'Les idées reliées, sur une grande fiche.',
    description: 'Retrouvez les fondamentaux de Python 3 dans un guide complet en français. Syntaxe, structures, fonctions, modules, exceptions et bibliothèque standard.',
    intro: 'Une référence à garder ouverte pendant que vous codez. Utilisez le sommaire pour retrouver une notion, puis essayez son exemple.',
  },
  cours: {
    name: 'Cours Python',
    title: 'Apprendre Python, étape par étape.',
    description: 'Un parcours gratuit en français pour apprendre Python. Installation, variables, conditions, boucles, listes et fonctions avec du code à essayer.',
    intro: 'Commencez par les fondations. Chaque leçon explique une notion, montre un exemple et vous donne une petite chose à construire.',
  },
  tutoriels: {
    name: 'Tutoriels Python',
    title: 'Une question. Du code qui répond.',
    description: 'Des tutoriels Python en français pour lire des CSV, manipuler des fichiers et résoudre les erreurs courantes, avec exemples et résultats attendus.',
    intro: 'Un problème concret, les étapes pour le résoudre et un exemple que vous pouvez adapter à votre projet.',
  },
  exercices: {
    name: 'Exercices Python',
    title: 'C’est en codant qu’on apprend.',
    description: 'Pratiquez Python avec des exercices progressifs sur les boucles for. Indices, résultats attendus et corrigés expliqués disponibles gratuitement.',
    intro: 'Essayez d’abord. Dépliez un indice quand vous en avez besoin, puis comparez votre raisonnement avec le corrigé.',
  },
};

export function lessonUrl(lesson: CollectionEntry<'lessons'>) {
  return localPath(`/${lesson.data.category}/${lessonKey(lesson)}/`, lesson.data.locale);
}

export function lessonKey(lesson: CollectionEntry<'lessons'>) {
  return lesson.data.translationKey ?? lesson.id;
}

export const arabicSections: typeof sections = {
  guides: {
    name: 'أدلة بايثون', title: 'مرجع بايثون 3 بالعربية مع أمثلة عملية.',
    description: 'مرجع شامل لبايثون 3 بالعربية يشرح الصياغة وأنواع البيانات والدوال والوحدات والاستثناءات والمكتبة القياسية بأمثلة عملية.',
    intro: 'احتفظ بهذا المرجع بجانبك أثناء البرمجة. استخدم الفهرس للوصول إلى المفهوم ثم شغّل مثاله.',
  },
  cours: {
    name: 'دروس بايثون', title: 'دروس بايثون من الصفر للمبتدئين بالعربية.',
    description: 'تعلّم بايثون من الصفر في مسار مجاني من عشرة دروس. التثبيت والمتغيرات والحلقات والدوال والإدخال والقواميس ومعالجة الأخطاء مع أمثلة مجرّبة.',
    intro: 'ابدأ بالأساسيات. يشرح كل درس مفهومًا محددًا ويقدّم مثالًا ومهمة صغيرة للتطبيق.',
  },
  tutoriels: {
    name: 'تطبيقات بايثون العملية', title: 'تطبيقات بايثون ومشاريع صغيرة مشروحة بالعربية.',
    description: 'تطبيقات بايثون بالعربية لقراءة ملفات CSV ومعالجة الأخطاء واختيار المجموعات وبناء مشاريع صغيرة مع نتائج متوقعة وملفات للتحميل.',
    intro: 'مشكلة عملية وخطوات لحلّها ومثال يمكنك تكييفه مع مشروعك.',
  },
  exercices: {
    name: 'تمارين بايثون', title: 'تمارين بايثون للمبتدئين مع الحلول المشروحة.',
    description: 'تدرّب على بايثون مع 15 تمرينًا للمبتدئين و40 تمرين أشكال وتحديات for. تلميحات وحلول مشروحة ونتائج متوقعة وملفات كود للتنزيل.',
    intro: 'حاول أولًا. افتح التلميح عند الحاجة ثم قارن خطواتك بالحل المشروح.',
  },
};

export function sectionsFor(locale: Locale) {
  if (locale in localePacks) return localePacks[locale as ExtraLocale].sections;
  return locale === 'ar' ? arabicSections : locale === 'pt-BR' ? portugueseSections : sections;
}

export const portugueseSections: typeof sections = {
  guides: {
    name: 'Guias de Python', title: 'Referência de Python 3 em português com exemplos.',
    description: 'Consulte a referência completa de Python 3 em português do Brasil. Sintaxe, tipos, coleções, funções, módulos, exceções e biblioteca padrão com exemplos.',
    intro: 'Mantenha este guia por perto enquanto programa. Use o índice para encontrar um conceito e execute o exemplo para conferir o que entendeu.',
  },
  cours: {
    name: 'Aulas de Python', title: 'Aprenda Python do zero com aulas para iniciantes.',
    description: 'Aprenda Python do zero em uma trilha gratuita de dez aulas. Instalação, variáveis, laços, funções, entrada de dados, dicionários e exceções com exemplos testados.',
    intro: 'Comece pelos fundamentos. Cada aula explica um conceito, apresenta um exemplo e propõe uma pequena tarefa para praticar.',
  },
  tutoriels: {
    name: 'Tutoriais de Python', title: 'Tutoriais e pequenos projetos de Python explicados.',
    description: 'Tutoriais de Python em português do Brasil para ler CSV, corrigir erros, escolher coleções, usar venv e criar um projeto com JSON. Código para baixar.',
    intro: 'Um problema concreto, os passos para resolvê-lo e um exemplo que você pode adaptar ao seu projeto.',
  },
  exercices: {
    name: 'Exercícios de Python', title: 'Exercícios de Python para iniciantes com soluções.',
    description: 'Pratique Python com 15 exercícios para iniciantes, 40 padrões e desafios de laços for. Dicas, soluções explicadas, resultados esperados e arquivos para baixar.',
    intro: 'Tente primeiro. Abra uma dica quando precisar e depois compare seu raciocínio com a solução comentada.',
  },
};
