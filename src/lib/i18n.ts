import { localeInfo } from './locales.mjs';
import enUI from './translations/en/ui.json';
import esUI from './translations/es/ui.json';
import hiUI from './translations/hi/ui.json';
import zhUI from './translations/zh-hans/ui.json';
import idUI from './translations/id/ui.json';
import bnUI from './translations/bn/ui.json';
export { localeInfo, basePath } from './locales.mjs';
export type Locale = keyof typeof localeInfo;
export const locales = Object.keys(localeInfo) as Locale[];

export function localPath(path: string, locale: Locale) {
  return `${localeInfo[locale].prefix}${path}`;
}

export const ui = {
  en: enUI, es: esUI, hi: hiUI, 'zh-Hans': zhUI, id: idUI, bn: bnUI,
  fr: {
    languages: 'Choisir la langue', courseNavigation: 'Navigation entre les leçons', previousLesson: 'Leçon précédente', nextLesson: 'Leçon suivante',
    skip: 'Aller au contenu', home: 'Accueil', logoHome: 'inskillpython, accueil',
    navigation: 'Navigation principale', mobileNavigation: 'Navigation mobile', footerNavigation: 'Navigation de pied de page',
    learn: 'Apprendre', reference: 'Fiche Python', tutorials: 'Tutoriels', exercises: 'Exercices',
    start: 'Je commence', menu: 'Menu', about: 'À propos', learnPython: 'Apprendre Python',
    footerMotto: 'Comprendre. Essayer. Construire.', footerNote: 'Des ressources en français, accessibles à tous.', source: 'Code source',
    breadcrumbs: 'Fil d’Ariane', by: 'Par', updated: 'Mis à jour le', reading: 'MIN DE LECTURE', minutes: 'min',
    practice: 'Passer à la pratique', openLesson: 'Ouvrir la leçon', next: 'La prochaine ligne.',
    toc: 'DANS CETTE LEÇON', tocLabel: 'Sommaire de la leçon', tryFile: 'Ouvrez un fichier .py', tryExample: 'et essayez chaque exemple.',
    oneExample: 'exemple vérifié', manyExamples: 'exemples vérifiés', standardLibrary: 'Bibliothèque standard', download: 'Télécharger le code',
    copy: 'Copier', copied: 'Copié !', copyLabel: 'Copier cet exemple de code', copiedStatus: 'Code copié dans le presse-papiers.', copyError: 'Sélectionnez le code pour le copier manuellement.',
    categorySuffix: 'gratuits en français',
    errorTitle: 'Page introuvable | InSkill Python', errorDescription: 'Cette page est introuvable. Retrouvez les cours et exercices Python gratuits depuis le parcours débutant.',
    errorEyebrow: 'ERREUR 404', errorHeading: ['Cette ligne', 'reste à écrire.'], errorText: 'La page demandée est introuvable. Retrouvez votre chemin dans le parcours Python.', errorAction: 'Voir les cours',
    homePage: {
      title: 'Apprendre Python gratuitement en français | InSkill Python', description: 'Apprenez Python avec des cours gratuits en français, des tutoriels concrets et des exercices corrigés. Commencez à coder, une ligne à la fois.',
      eyebrow: 'APPRENDRE PYTHON EN FRANÇAIS', heading: ['Python.', 'Une ligne', 'à la fois.'],
      intro: 'Vos premières variables. Votre première boucle. Votre premier « ça marche ! ». Avancez avec des explications claires et du code à essayer.',
      begin: 'Commencer à apprendre', browse: 'Explorer les cours', free: 'Gratuit', noAccount: 'Sans inscription', pace: 'À votre rythme',
      result: 'RÉSULTAT', editorNote: '5 lignes. Et déjà une idée de plus.', editorCaption: 'Lisez le code. Essayez. Changez une ligne.',
      output: ['Bonjour Lina !', 'Bonjour Sam !'],
      example: '# Votre première boucle Python\nprenoms = ["Lina", "Sam"]\n\nfor prenom in prenoms:\n    print(f"Bonjour {prenom} !")',
      principles: ['Comprendre les bases', 'Pratiquer avec des exemples', 'Construire votre autonomie'],
      guideEyebrow: 'LA GRANDE FICHE PYTHON 3', guideTitle: 'Toutes les bases, au même endroit.', guideIntro: 'Syntaxe, collections, fonctions, modules et outils du quotidien. Un sommaire pour retrouver chaque notion.', guideAction: 'Ouvrir la fiche',
      courseEyebrow: 'LE PARCOURS DÉBUTANT', courseTitle: ['Des bases solides.', 'La suite vous appartient.'], courseIntro: 'Vous partez de zéro ? Suivez ces leçons dans l’ordre et faites tourner chaque exemple sur votre ordinateur.',
      practiceEyebrow: 'À VOUS DE JOUER', practiceTitle: ['Une boucle.', 'Trois petits défis.'], practiceIntro: 'Parcourez une liste, faites un calcul, lisez un fichier. Un indice et un corrigé vous accompagnent à chaque étape.', practiceAction: 'Essayer les exercices', challenge: 'LE DÉFI', challengeTitle: ['Quel est le total', 'de ces ventes ?'], challengeAnswer: 'À vous de trouver',
      tutorialsEyebrow: 'LE CODE AU QUOTIDIEN', tutorialsTitle: 'Débloquez votre prochaine ligne.', allTutorials: 'Tous les tutoriels',
      finalEyebrow: 'LE PLUS DUR, C’EST LA PREMIÈRE LIGNE.', finalTitle: 'On l’écrit ensemble ?', install: 'Installer Python',
    },
  },
  ar: {
    languages: 'اختيار اللغة', courseNavigation: 'التنقل بين الدروس', previousLesson: 'الدرس السابق', nextLesson: 'الدرس التالي',
    skip: 'انتقل إلى المحتوى', home: 'الرئيسية', logoHome: 'inskillpython، الصفحة الرئيسية',
    navigation: 'التنقل الرئيسي', mobileNavigation: 'قائمة الهاتف', footerNavigation: 'روابط أسفل الصفحة',
    learn: 'تعلّم', reference: 'مرجع بايثون', tutorials: 'تطبيقات عملية', exercises: 'تمارين',
    start: 'ابدأ الآن', menu: 'القائمة', about: 'عن الموقع', learnPython: 'تعلّم بايثون',
    footerMotto: 'افهم. جرّب. أنجز.', footerNote: 'موارد عربية مجانية ومتاحة للجميع.', source: 'الشيفرة المصدرية',
    breadcrumbs: 'مسار الصفحة', by: 'إعداد', updated: 'آخر تحديث', reading: 'دقيقة للقراءة', minutes: 'دقيقة',
    practice: 'ابدأ التمرين', openLesson: 'افتح الدرس', next: 'خطوتك التالية.',
    toc: 'في هذا الدرس', tocLabel: 'محتويات الدرس', tryFile: 'افتح ملفًا بامتداد .py', tryExample: 'وجرّب كل مثال بنفسك.',
    oneExample: 'مثال تم التحقق منه', manyExamples: 'أمثلة تم التحقق منها', standardLibrary: 'المكتبة القياسية', download: 'نزّل ملفات الأمثلة',
    copy: 'نسخ', copied: 'تم النسخ', copyLabel: 'نسخ هذا المثال البرمجي', copiedStatus: 'تم نسخ الشيفرة إلى الحافظة.', copyError: 'حدّد الشيفرة لنسخها يدويًا.',
    categorySuffix: 'مجانًا بالعربية',
    errorTitle: 'الصفحة غير موجودة | InSkill Python', errorDescription: 'تعذّر العثور على هذه الصفحة. استكشف دروس بايثون المجانية والتمارين المحلولة من المسار التمهيدي.',
    errorEyebrow: 'خطأ 404', errorHeading: ['صفحة جديدة', 'تنتظر أن تُكتب.'], errorText: 'تعذّر العثور على الصفحة المطلوبة. تابع رحلتك من دروس بايثون.', errorAction: 'استعرض الدروس',
    homePage: {
      title: 'تعلم بايثون من الصفر بالعربية مجانًا | InSkill Python', description: 'تعلّم Python من الصفر بالعربية مع دروس مرتبة وتمارين محلولة وكود قابل للتنزيل. ابدأ بالتثبيت والمتغيرات ثم الحلقات والدوال وأول مشروع لك.',
      eyebrow: 'تعلّم بايثون بالعربية', heading: ['تعلّم بايثون.', 'سطرًا', 'بعد سطر.'],
      intro: 'أول متغيّر. أول حلقة. وأول لحظة ينجح فيها برنامجك. تقدّم مع شرح واضح وأمثلة تستطيع تجربتها بنفسك.',
      begin: 'ابدأ التعلّم', browse: 'استكشف الدروس', free: 'مجانًا', noAccount: 'دون تسجيل', pace: 'بالسرعة التي تناسبك',
      result: 'النتيجة', editorNote: 'خمسة أسطر، وفكرة جديدة تتضح.', editorCaption: 'اقرأ الشيفرة، جرّبها، ثم غيّر سطرًا.',
      output: ['مرحبًا لينا!', 'مرحبًا سام!'],
      example: '# أول حلقة في بايثون\nnames = ["لينا", "سام"]\n\nfor name in names:\n    print(f"مرحبًا {name}!")',
      principles: ['افهم الأساسيات', 'تدرّب بأمثلة واضحة', 'ابنِ قدرتك على الإنجاز'],
      guideEyebrow: 'المرجع الشامل لبايثون 3', guideTitle: 'أساسيات اللغة في صفحة واحدة.', guideIntro: 'الصياغة والمجموعات والدوال والوحدات وأدوات العمل اليومية، مع فهرس يوصلك إلى كل مفهوم.', guideAction: 'افتح المرجع',
      courseEyebrow: 'مسار المبتدئين', courseTitle: ['أساس واضح.', 'وخطوتك التالية بين يديك.'], courseIntro: 'تبدأ من الصفر؟ اتبع ترتيب الدروس وشغّل كل مثال على جهازك.',
      practiceEyebrow: 'حان دورك', practiceTitle: ['حلقة واحدة.', 'وثلاثة تحدّيات.'], practiceIntro: 'مرّ على قائمة، احسب مجموعًا، واقرأ ملفًا. ستجد تلميحًا وحلًا مشروحًا في كل خطوة.', practiceAction: 'جرّب التمارين', challenge: 'التحدّي', challengeTitle: ['ما مجموع', 'هذه المبيعات؟'], challengeAnswer: 'اكتشف النتيجة بنفسك',
      tutorialsEyebrow: 'بايثون في التطبيق', tutorialsTitle: 'حلّ سؤالك البرمجي التالي.', allTutorials: 'كل التطبيقات العملية',
      finalEyebrow: 'البداية سطر واحد.', finalTitle: 'هل نكتبه معًا؟', install: 'ثبّت بايثون',
    },
  },
  'pt-BR': {
    languages: 'Escolher idioma', courseNavigation: 'Navegação entre aulas', previousLesson: 'Aula anterior', nextLesson: 'Próxima aula',
    skip: 'Ir para o conteúdo', home: 'Início', logoHome: 'inskillpython, página inicial',
    navigation: 'Navegação principal', mobileNavigation: 'Menu do celular', footerNavigation: 'Navegação do rodapé',
    learn: 'Aprender', reference: 'Referência', tutorials: 'Tutoriais', exercises: 'Exercícios',
    start: 'Começar', menu: 'Menu', about: 'Sobre', learnPython: 'Aprender Python',
    footerMotto: 'Entenda. Experimente. Crie.', footerNote: 'Recursos gratuitos em português do Brasil.', source: 'Código-fonte',
    breadcrumbs: 'Caminho da página', by: 'Por', updated: 'Atualizado em', reading: 'MIN DE LEITURA', minutes: 'min',
    practice: 'Resolver exercício', openLesson: 'Abrir aula', next: 'Sua próxima linha.',
    toc: 'NESTA AULA', tocLabel: 'Conteúdo da aula', tryFile: 'Abra um arquivo .py', tryExample: 'e experimente cada exemplo.',
    oneExample: 'exemplo verificado', manyExamples: 'exemplos verificados', standardLibrary: 'Biblioteca padrão', download: 'Baixar o código',
    copy: 'Copiar', copied: 'Copiado!', copyLabel: 'Copiar este exemplo de código', copiedStatus: 'Código copiado para a área de transferência.', copyError: 'Selecione o código para copiá-lo manualmente.',
    categorySuffix: 'gratuitos em português',
    errorTitle: 'Página não encontrada | InSkill Python', errorDescription: 'Não encontramos esta página. Continue pelos cursos gratuitos de Python e pelos exercícios resolvidos para iniciantes.',
    errorEyebrow: 'ERRO 404', errorHeading: ['Esta linha', 'ainda vai ser escrita.'], errorText: 'Não encontramos a página solicitada. Retome seu caminho pela trilha de Python.', errorAction: 'Ver as aulas',
    homePage: {
      title: 'Aprenda Python do zero em português grátis | InSkill Python', description: 'Aprenda Python do zero em português do Brasil com aulas gratuitas, exemplos para baixar e exercícios resolvidos. Das variáveis ao seu primeiro projeto.',
      eyebrow: 'APRENDA PYTHON EM PORTUGUÊS', heading: ['Python.', 'Uma linha', 'por vez.'],
      intro: 'Sua primeira variável. Seu primeiro laço. A primeira vez que tudo funciona. Avance com explicações claras e código para experimentar.',
      begin: 'Começar a aprender', browse: 'Explorar as aulas', free: 'Grátis', noAccount: 'Sem cadastro', pace: 'No seu ritmo',
      result: 'RESULTADO', editorNote: '5 linhas. E uma ideia a mais.', editorCaption: 'Leia o código. Experimente. Mude uma linha.',
      output: ['Olá, Lina!', 'Olá, Sam!'],
      example: '# Seu primeiro laço em Python\nnomes = ["Lina", "Sam"]\n\nfor nome in nomes:\n    print(f"Olá, {nome}!")',
      principles: ['Entenda os fundamentos', 'Pratique com exemplos', 'Ganhe autonomia para criar'],
      guideEyebrow: 'O GUIA COMPLETO DE PYTHON 3', guideTitle: 'Os fundamentos em um só lugar.', guideIntro: 'Sintaxe, coleções, funções, módulos e ferramentas do dia a dia. Use o índice para encontrar cada assunto.', guideAction: 'Abrir o guia',
      courseEyebrow: 'A TRILHA PARA INICIANTES', courseTitle: ['Uma base sólida.', 'O próximo passo é seu.'], courseIntro: 'Está começando do zero? Siga as aulas na ordem e execute cada exemplo no seu computador.',
      practiceEyebrow: 'SUA VEZ DE PROGRAMAR', practiceTitle: ['Um laço.', 'Três pequenos desafios.'], practiceIntro: 'Percorra uma lista, faça um cálculo e leia um arquivo. Cada etapa tem uma dica e uma solução explicada.', practiceAction: 'Experimentar os exercícios', challenge: 'O DESAFIO', challengeTitle: ['Qual é o total', 'destas vendas?'], challengeAnswer: 'Descubra você mesmo',
      tutorialsEyebrow: 'CÓDIGO NO DIA A DIA', tutorialsTitle: 'Destrave sua próxima linha.', allTutorials: 'Todos os tutoriais',
      finalEyebrow: 'A PRIMEIRA LINHA É O COMEÇO.', finalTitle: 'Vamos escrever juntos?', install: 'Instalar Python',
    },
  },
} as const;
