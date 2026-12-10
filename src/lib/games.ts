import type { Locale } from './i18n';
import enGames from './translations/en/games.json';
import esGames from './translations/es/games.json';
import hiGames from './translations/hi/games.json';
import zhGames from './translations/zh-hans/games.json';
import idGames from './translations/id/games.json';
import bnGames from './translations/bn/games.json';
import enLessons from './translations/en/game-lessons.json';
import esLessons from './translations/es/game-lessons.json';
import hiLessons from './translations/hi/game-lessons.json';
import zhLessons from './translations/zh-hans/game-lessons.json';
import idLessons from './translations/id/game-lessons.json';
import bnLessons from './translations/bn/game-lessons.json';

export const gameIds = ['plus-ou-moins', 'pierre-feuille-ciseaux', 'morpion'] as const;
export type GameId = typeof gameIds[number];
export const gamePages = [...gameIds, 'tkinter-plus-ou-moins'] as const;
export type GamePage = typeof gamePages[number];

export const gamesText = {
  en: enGames, es: esGames, hi: hiGames, 'zh-Hans': zhGames, id: idGames, bn: bnGames,
  fr: {
    nav: 'Jeux', title: 'Jeux Python en ligne : jouez, lisez et apprenez',
    description: 'Jouez à trois jeux exécutés en Python dans votre navigateur : plus ou moins, pierre-feuille-ciseaux et morpion. Code source et guide Tkinter gratuits.',
    eyebrow: 'APPRENDRE EN JOUANT', intro: 'Un clic pour jouer. Du vrai Python pour comprendre les règles. Explorez le code, puis construisez votre propre version.',
    play: 'Jouer et comprendre', guide: 'Guide sur ordinateur', openGuide: 'Découvrir Tkinter',
    runtimeNote: 'Les règles et les scores sont calculés en Python avec Pyodide. Les boutons et l’affichage utilisent HTML et JavaScript. Le moteur Python se télécharge seulement quand vous lancez un jeu ; une connexion Internet est nécessaire au premier chargement.',
    start: 'Lancer le jeu Python', loading: 'Chargement de Python… Le premier lancement peut prendre un moment.', cancel: 'Annuler le chargement', cancelled: 'Chargement annulé. Vous pouvez réessayer.',
    error: 'Le moteur Python n’a pas pu démarrer. Vérifiez votre connexion puis réessayez.', retry: 'Réessayer', reset: 'Nouvelle partie',
    noJs: 'Activez JavaScript pour jouer ici, ou téléchargez le fichier Python pour jouer sur votre ordinateur.',
    realPython: 'Python dans votre navigateur', rules: 'Comment jouer', understand: 'Comment le code fonctionne', challenge: 'À vous de modifier le jeu',
    source: 'Le code Python du jeu', download: 'Télécharger le fichier .py', terminal: 'Sur votre ordinateur',
    terminalNote: 'Installez Python, téléchargez ce fichier, puis lancez la commande ci-dessous depuis son dossier. Cette version se joue dans le terminal ; ses messages sont en anglais. Le navigateur utilise exactement la même classe Game.',
    tkinterTerminal: 'Ce fichier ouvre une fenêtre sur votre ordinateur. Il ne se lance pas dans le navigateur. Vérifiez Tkinter avec python -m tkinter ; si le module manque sous Linux, installez le paquet Tkinter prévu par votre distribution. Les messages du programme sont en anglais.',
    related: 'Pour continuer à apprendre', moreGames: 'Tous les jeux Python',
    input: 'Votre nombre, entre 1 et 100', submit: 'Vérifier', attempts: 'Essais', history: 'Nombres essayés',
    ready: 'À vous de jouer !', higher: 'Cherchez plus grand.', lower: 'Cherchez plus petit.', win: 'Bravo, vous avez trouvé !', invalid: 'Entrez un nombre entier entre 1 et 100.',
    rock: 'Pierre', paper: 'Feuille', scissors: 'Ciseaux', player: 'Vous', computer: 'Ordinateur', rounds: 'Manches',
    rpsWin: 'Vous gagnez cette manche !', rpsLoss: 'L’ordinateur gagne cette manche.', draw: 'Match nul.',
    board: 'Plateau de morpion : vous jouez X', cell: 'Case', empty: 'libre', turn: 'Vous jouez X. Choisissez une case.', xWins: 'Vous avez aligné trois X !', oWins: 'L’ordinateur a aligné trois O.',
    libraries: 'Python, Pyodide, Tkinter ou Pygame ?', libraryIntro: 'Choisissez l’outil selon l’endroit où le programme doit fonctionner.',
    libraryRows: [
      ['Pyodide', 'Exécuter Python dans le navigateur. C’est le moteur de ces trois jeux. L’interface web est construite séparément.'],
      ['Tkinter / ttk', 'Créer des fenêtres, boutons et champs sur Windows, macOS ou Linux. Tkinter n’est pas disponible dans Pyodide.'],
      ['Pygame-ce + Pygbag', 'Créer des jeux 2D puis les adapter et les empaqueter pour le web. Un bon sujet pour une prochaine étape avec animation.'],
    ],
    tool: 'Outil', use: 'Usage', sources: 'Documentation officielle',
    guideSteps: [
      ['Une fenêtre et des widgets', 'Tk crée la fenêtre principale. Un Frame regroupe les éléments ; Entry reçoit le nombre, Button lance une action et Label affiche le résultat. ttk fournit les widgets avec le style du système.'],
      ['Une fonction appelée au bon moment', 'command=self.guess transmet une fonction au bouton. On ne met pas de parenthèses : la fonction sera appelée au clic. La touche Entrée utilise le même contrôle.'],
      ['Une boucle d’événements', 'mainloop attend les clics et les touches. Évitez input(), time.sleep() et les longues boucles dans un callback : ils bloquent la fenêtre. Pour une animation, planifiez un prochain petit pas avec after().'],
      ['Des règles séparées de la fenêtre', 'compare_guess ne connaît ni les boutons ni la fenêtre : elle valide le texte et renvoie un état. Cette séparation permet de tester les règles et de changer ensuite l’interface.'],
    ],
    guideChallenge: 'Ajoutez un nombre maximal de tentatives, puis un choix de difficulté. Gardez la validation dans une fonction séparée et désactivez le bouton à la fin de la partie.',
    homeTitle: 'Jouez avec Python. Puis regardez sous le capot.', homeIntro: 'Trois jeux gratuits dans le navigateur, leur code source et une première fenêtre Tkinter à construire.',
  },
  ar: {
    nav: 'ألعاب', title: 'ألعاب بايثون في المتصفح مع الشيفرة والشرح',
    description: 'العب تخمين العدد وحجر ورقة مقص وإكس أو ببايثون في المتصفح. اقرأ الشيفرة ونزّلها وتعلّم إنشاء نافذة Tkinter على حاسوبك.',
    eyebrow: 'تعلّم من خلال اللعب', intro: 'ابدأ اللعب بنقرة، ثم اكتشف قواعد اللعبة المكتوبة ببايثون. اقرأ الشيفرة وطوّر نسختك الخاصة.',
    play: 'العب وافهم الشيفرة', guide: 'دليل للحاسوب', openGuide: 'تعرّف إلى Tkinter',
    runtimeNote: 'تُحسب القواعد والنتائج ببايثون عبر Pyodide، بينما تستخدم الأزرار والعرض HTML وJavaScript. لا يُحمّل محرّك بايثون إلا عند تشغيل اللعبة، ويحتاج التحميل الأول إلى اتصال بالإنترنت.',
    start: 'شغّل لعبة بايثون', loading: 'جارٍ تحميل بايثون… قد يستغرق التشغيل الأول بعض الوقت.', cancel: 'ألغِ التحميل', cancelled: 'أُلغي التحميل. يمكنك المحاولة مجددًا.',
    error: 'تعذّر تشغيل محرّك بايثون. تحقّق من اتصالك بالإنترنت ثم حاول مجددًا.', retry: 'حاول مجددًا', reset: 'لعبة جديدة',
    noJs: 'فعّل JavaScript للعب هنا، أو نزّل ملف بايثون لتشغيل اللعبة على حاسوبك.',
    realPython: 'بايثون داخل متصفحك', rules: 'طريقة اللعب', understand: 'كيف تعمل الشيفرة', challenge: 'دورك في تطوير اللعبة',
    source: 'شيفرة بايثون للعبة', download: 'نزّل ملف ‎.py', terminal: 'على حاسوبك',
    terminalNote: 'ثبّت بايثون ونزّل الملف، ثم شغّل الأمر أدناه من مجلده. تعمل هذه النسخة في الطرفية ورسائلها بالإنجليزية. يستخدم المتصفح الصنف Game نفسه تمامًا.',
    tkinterTerminal: 'يفتح هذا الملف نافذة على حاسوبك ولا يعمل داخل المتصفح. تحقّق من Tkinter بالأمر python -m tkinter. إذا غابت الوحدة في Linux، ثبّت حزمة Tkinter المناسبة لتوزيعتك. رسائل البرنامج بالإنجليزية.',
    related: 'واصل التعلّم', moreGames: 'كل ألعاب بايثون',
    input: 'عددك بين 1 و100', submit: 'تحقّق', attempts: 'المحاولات', history: 'الأعداد التي جرّبتها',
    ready: 'حان دورك!', higher: 'ابحث عن عدد أكبر.', lower: 'ابحث عن عدد أصغر.', win: 'أحسنت، وجدت العدد!', invalid: 'أدخل عددًا صحيحًا بين 1 و100.',
    rock: 'حجر', paper: 'ورقة', scissors: 'مقص', player: 'أنت', computer: 'الحاسوب', rounds: 'الجولات',
    rpsWin: 'فزت بهذه الجولة!', rpsLoss: 'فاز الحاسوب بهذه الجولة.', draw: 'تعادل.',
    board: 'لوحة إكس أو: أنت تلعب X', cell: 'الخانة', empty: 'فارغة', turn: 'أنت تلعب X. اختر خانة.', xWins: 'كوّنت صفًا من ثلاث علامات X!', oWins: 'كوّن الحاسوب صفًا من ثلاث علامات O.',
    libraries: 'متى نستخدم Pyodide أو Tkinter أو Pygame؟', libraryIntro: 'اختر الأداة وفق المكان الذي تريد تشغيل البرنامج فيه.',
    libraryRows: [
      ['Pyodide', 'يشغّل بايثون داخل المتصفح، وهو محرّك الألعاب الثلاث هنا. تُنشأ واجهة الويب بصورة منفصلة.'],
      ['Tkinter / ttk', 'ينشئ نوافذ وأزرارًا وحقولًا على Windows وmacOS وLinux. لا تتوفر Tkinter داخل Pyodide.'],
      ['Pygame-ce + Pygbag', 'لإنشاء ألعاب ثنائية الأبعاد ثم تكييفها وتجهيزها للويب. خطوة لاحقة مناسبة للألعاب المتحركة.'],
    ],
    tool: 'الأداة', use: 'الاستخدام', sources: 'التوثيق الرسمي',
    guideSteps: [
      ['نافذة وعناصر واجهة', 'ينشئ Tk النافذة الرئيسية، ويجمع Frame العناصر. يستقبل Entry العدد ويشغّل Button الإجراء ويعرض Label النتيجة. يوفّر ttk عناصر بمظهر النظام.'],
      ['دالة تُستدعى عند الحدث', 'يمرّر command=self.guess الدالة إلى الزر دون أقواس حتى تُستدعى عند النقر. يستعمل مفتاح Enter منطق التحقق نفسه.'],
      ['حلقة أحداث', 'تنتظر mainloop النقرات وضغطات المفاتيح. تجنّب input() وtime.sleep() والحلقات الطويلة داخل معالج الحدث لأنها تجمّد النافذة. للحركة، جدوِل خطوة قصيرة تالية باستعمال after().'],
      ['قواعد منفصلة عن النافذة', 'لا تعرف compare_guess الأزرار أو النافذة؛ تتحقّق من النص وتعيد حالة فقط. يسهّل فصل القواعد اختبارها وتبديل الواجهة لاحقًا.'],
    ],
    guideChallenge: 'أضف حدًا للمحاولات واختيارًا للصعوبة. أبقِ التحقق في دالة مستقلة وعطّل الزر عند انتهاء اللعبة.',
    homeTitle: 'العب ببايثون، ثم افهم ما وراء الشاشة.', homeIntro: 'ثلاث ألعاب مجانية داخل المتصفح، وشيفرتها المصدرية، وأول نافذة Tkinter تنشئها بنفسك.',
  },
  'pt-BR': {
    nav: 'Jogos', title: 'Jogos de Python no navegador com código e explicações',
    description: 'Jogue adivinhe o número, pedra-papel-tesoura e jogo da velha com Python no navegador. Código para baixar e tutorial de Tkinter para o computador.',
    eyebrow: 'APRENDA JOGANDO', intro: 'Um clique para jogar. Python de verdade para entender as regras. Explore o código e crie sua própria versão.',
    play: 'Jogar e entender', guide: 'Guia para o computador', openGuide: 'Conhecer o Tkinter',
    runtimeNote: 'As regras e os placares são calculados em Python com Pyodide. Os botões e a exibição usam HTML e JavaScript. O interpretador Python só é baixado quando você inicia um jogo; o primeiro carregamento precisa de internet.',
    start: 'Iniciar o jogo Python', loading: 'Carregando Python… A primeira inicialização pode levar um tempo.', cancel: 'Cancelar carregamento', cancelled: 'Carregamento cancelado. Você pode tentar de novo.',
    error: 'Não foi possível iniciar o Python. Confira sua conexão e tente novamente.', retry: 'Tentar novamente', reset: 'Nova partida',
    noJs: 'Ative o JavaScript para jogar aqui ou baixe o arquivo Python para jogar no computador.',
    realPython: 'Python no seu navegador', rules: 'Como jogar', understand: 'Como o código funciona', challenge: 'Agora modifique o jogo',
    source: 'O código Python do jogo', download: 'Baixar o arquivo .py', terminal: 'No seu computador',
    terminalNote: 'Instale o Python, baixe o arquivo e execute o comando abaixo na pasta dele. Essa versão funciona no terminal e suas mensagens estão em inglês. O navegador usa exatamente a mesma classe Game.',
    tkinterTerminal: 'Esse arquivo abre uma janela no seu computador e não funciona no navegador. Confira o Tkinter com python -m tkinter. Se o módulo não estiver disponível no Linux, instale o pacote Tkinter da sua distribuição. As mensagens do programa estão em inglês.',
    related: 'Continue aprendendo', moreGames: 'Todos os jogos de Python',
    input: 'Seu número, de 1 a 100', submit: 'Verificar', attempts: 'Tentativas', history: 'Números testados',
    ready: 'Sua vez de jogar!', higher: 'Tente um número maior.', lower: 'Tente um número menor.', win: 'Boa, você encontrou o número!', invalid: 'Digite um número inteiro de 1 a 100.',
    rock: 'Pedra', paper: 'Papel', scissors: 'Tesoura', player: 'Você', computer: 'Computador', rounds: 'Rodadas',
    rpsWin: 'Você ganhou esta rodada!', rpsLoss: 'O computador ganhou esta rodada.', draw: 'Empate.',
    board: 'Tabuleiro do jogo da velha: você joga com X', cell: 'Casa', empty: 'vazia', turn: 'Você joga com X. Escolha uma casa.', xWins: 'Você alinhou três X!', oWins: 'O computador alinhou três O.',
    libraries: 'Quando usar Pyodide, Tkinter ou Pygame?', libraryIntro: 'Escolha a ferramenta de acordo com o lugar onde o programa vai funcionar.',
    libraryRows: [
      ['Pyodide', 'Executa Python no navegador. É o interpretador usado nos três jogos daqui. A interface web é construída separadamente.'],
      ['Tkinter / ttk', 'Cria janelas, botões e campos no Windows, macOS ou Linux. O Tkinter não está disponível no Pyodide.'],
      ['Pygame-ce + Pygbag', 'Permite criar jogos 2D, adaptá-los e empacotá-los para a web. Uma próxima etapa para jogos com animação.'],
    ],
    tool: 'Ferramenta', use: 'Uso', sources: 'Documentação oficial',
    guideSteps: [
      ['Uma janela e seus widgets', 'Tk cria a janela principal. Frame agrupa os elementos, Entry recebe o número, Button dispara uma ação e Label mostra o resultado. O ttk fornece widgets com a aparência do sistema.'],
      ['Uma função chamada na hora certa', 'command=self.guess passa uma função ao botão sem parênteses: ela será chamada no clique. A tecla Enter usa a mesma verificação.'],
      ['Um laço de eventos', 'mainloop espera os cliques e as teclas. Evite input(), time.sleep() e laços longos dentro de um callback, pois eles travam a janela. Para animações, agende o próximo pequeno passo com after().'],
      ['Regras separadas da janela', 'compare_guess não conhece os botões nem a janela: valida o texto e devolve um estado. Separar as regras facilita os testes e permite trocar a interface depois.'],
    ],
    guideChallenge: 'Adicione um limite de tentativas e uma escolha de dificuldade. Mantenha a validação em uma função separada e desative o botão ao terminar a partida.',
    homeTitle: 'Jogue com Python. Depois veja como funciona.', homeIntro: 'Três jogos gratuitos no navegador, seus códigos-fonte e uma primeira janela de Tkinter para construir.',
  },
};

type Explanation = {title: string; description: string; rules: string; concepts: string; steps: string[][]; challenge: string};
export const gameLessons: Record<Locale, Record<GamePage, Explanation>> = {
  en: enLessons, es: esLessons, hi: hiLessons, 'zh-Hans': zhLessons, id: idLessons, bn: bnLessons,
  fr: {
    'plus-ou-moins': {
      title: 'Plus ou moins en Python : devinez le nombre', description: 'Jouez au plus ou moins en Python dans votre navigateur. Trouvez un nombre entre 1 et 100, puis étudiez random, les conditions et la validation des entrées.',
      rules: 'Un nombre entre 1 et 100 est choisi au début. Proposez un entier ; Python indique si le nombre secret est plus grand ou plus petit. Les entrées invalides ne consomment pas de tentative. Une nouvelle partie choisit un nouveau nombre.', concepts: 'random · int · if / elif · classe',
      steps: [['Un état conservé entre les essais', 'Game mémorise le nombre secret, les essais et l’historique. Le constructeur tire le nombre une seule fois. Le tirer à chaque clic rendrait la cible mouvante.'], ['Valider avant de compter', 'int convertit le texte en entier. Une ValueError ou une valeur hors de 1 à 100 donne invalid ; le compteur augmente seulement après ces vérifications.'], ['Une réponse indépendante de l’écran', 'move calcule higher, lower ou win. snapshot expose le résultat sans révéler le nombre secret. L’interface traduit ces états en messages français.']],
      challenge: 'Modifiez la limite à 1 000 dans le code téléchargé, puis ajoutez un maximum de dix essais. Pour chercher efficacement, comparez une stratégie au hasard à une recherche par moitié.',
    },
    'pierre-feuille-ciseaux': {
      title: 'Pierre-feuille-ciseaux en Python : jouez en ligne', description: 'Affrontez l’ordinateur à pierre-feuille-ciseaux avec un jeu exécuté en Python. Découvrez random.choice, un dictionnaire de règles et le calcul du score.',
      rules: 'Choisissez pierre, feuille ou ciseaux. L’ordinateur choisit au hasard. La pierre bat les ciseaux, les ciseaux battent la feuille et la feuille bat la pierre. Une égalité ne donne aucun point. Nouvelle partie remet tous les compteurs à zéro.', concepts: 'random.choice · tuple · dict · conditions',
      steps: [['Des choix dans un tuple', 'choices contient les trois coups autorisés. random.choice en choisit un pour l’ordinateur. Il n’anticipe pas votre stratégie.'], ['Les règles dans un dictionnaire', 'beats relie chaque coup au coup qu’il bat. Après le test d’égalité, une seule recherche dans ce dictionnaire suffit à déterminer la victoire.'], ['Des manches et des scores', 'Chaque coup valide augmente rounds. Un seul des deux scores peut augmenter ; les scores restent identiques lors d’une égalité.']],
      challenge: 'Ajoutez une partie en trois manches gagnantes. Affichez le vainqueur final et empêchez de nouveaux coups avant une remise à zéro.',
    },
    morpion: {
      title: 'Morpion en Python : jouez contre l’ordinateur', description: 'Jouez au morpion en Python sur une grille interactive. Étudiez une liste de neuf cases, les alignements gagnants et une stratégie simple pour l’ordinateur.',
      rules: 'Vous jouez X et commencez. Choisissez une case libre ; l’ordinateur joue ensuite O. Trois symboles identiques sur une ligne, une colonne ou une diagonale gagnent. Une grille pleine sans alignement donne un match nul. La case en haut à gauche porte le numéro 1.', concepts: 'list · indices · tuples · algorithme',
      steps: [['Une grille est une liste', 'Les neuf cases occupent les indices 0 à 8. L’écran affiche des numéros de 1 à 9, puis transmet un indice à Python. Une case occupée ne peut pas être remplacée.'], ['Huit possibilités de victoire', 'lines décrit les trois lignes, trois colonnes et deux diagonales. winner parcourt ces triplets et cherche trois symboles égaux non vides.'], ['Un adversaire explicable', 'L’ordinateur cherche d’abord un coup gagnant, puis bloque une victoire immédiate de X. Sinon il prend le centre libre ou choisit au hasard. Cette stratégie simple n’est pas présentée comme imbattable.']],
      challenge: 'Préférez les coins aux bords, puis essayez un algorithme minimax. Comparez les décisions sur des grilles identiques avant d’annoncer un changement de difficulté.',
    },
    'tkinter-plus-ou-moins': {
      title: 'Tkinter en Python : créer un premier jeu avec une fenêtre', description: 'Créez un jeu plus ou moins avec Tkinter et ttk en Python : fenêtre, boutons, Entry, validation, callbacks et mainloop. Code complet à télécharger.',
      rules: 'Ce tutoriel crée la version sur ordinateur du plus ou moins. Le joueur saisit un entier entre 1 et 100, clique sur Check ou appuie sur Entrée. Le programme donne un indice et compte les tentatives. New game recommence une partie.', concepts: 'Tkinter · ttk · événements · validation', steps: [], challenge: '',
    },
  },
  ar: {
    'plus-ou-moins': {
      title: 'لعبة تخمين العدد ببايثون في المتصفح', description: 'خمّن عددًا بين 1 و100 بلعبة بايثون تعمل في المتصفح. تعلّم random والشروط والتحقق من الإدخال ثم نزّل الشيفرة وجربها.',
      rules: 'يُختار عدد بين 1 و100 عند البداية. اقترح عددًا صحيحًا، فتخبرك بايثون إن كان الهدف أكبر أو أصغر. الإدخال غير الصحيح لا يُحسب محاولة. تبدأ اللعبة الجديدة بعدد جديد.', concepts: 'random · int · if / elif · صنف',
      steps: [['حالة تبقى بين المحاولات', 'يحفظ Game العدد السري والمحاولات وسجل الأعداد. يختار المُنشئ العدد مرة واحدة فقط؛ تغييره عند كل نقرة يجعل الهدف متحركًا.'], ['التحقق قبل العدّ', 'تحوّل int النص إلى عدد صحيح. تعيد ValueError أو القيمة خارج المجال الحالة invalid. لا يزيد عدّاد المحاولات إلا بعد التحقق.'], ['نتيجة منفصلة عن الشاشة', 'تحسب move الحالات higher أو lower أو win. تعيد snapshot النتيجة دون كشف العدد السري، ثم تترجم الواجهة هذه الحالات إلى رسائل عربية.']],
      challenge: 'غيّر الحد إلى 1000 في الملف المنزّل، ثم أضف حدًا من عشر محاولات. قارن اختيار الأعداد عشوائيًا باستراتيجية تقسيم المجال إلى نصفين.',
    },
    'pierre-feuille-ciseaux': {
      title: 'لعبة حجر ورقة مقص ببايثون مع الشيفرة', description: 'العب حجر ورقة مقص ضد الحاسوب ببايثون في المتصفح. تعلّم random.choice وقاموس القواعد وحساب النقاط مع شيفرة قابلة للتنزيل.',
      rules: 'اختر حجرًا أو ورقة أو مقصًا. يختار الحاسوب عشوائيًا. الحجر يهزم المقص والمقص يهزم الورقة والورقة تهزم الحجر. لا يمنح التعادل نقطة. تعيد اللعبة الجديدة جميع العدّادات إلى الصفر.', concepts: 'random.choice · tuple · dict · شروط',
      steps: [['خيارات داخل tuple', 'تحتوي choices على الحركات الثلاث المسموحة. تختار random.choice حركة للحاسوب دون توقع استراتيجيتك.'], ['القواعد داخل قاموس', 'يربط beats كل حركة بالحركة التي تهزمها. بعد التحقق من التعادل يكفي البحث في القاموس لتحديد الفوز.'], ['جولات ونقاط', 'تزيد كل حركة صحيحة rounds. يمكن أن يزيد رصيد طرف واحد فقط، وتبقى النقاط ثابتة عند التعادل.']],
      challenge: 'أضف مباراة تنتهي عند فوز أحد الطرفين بثلاث جولات. اعرض الفائز النهائي وامنع الحركات الجديدة حتى إعادة البداية.',
    },
    morpion: {
      title: 'لعبة إكس أو ببايثون ضد الحاسوب', description: 'العب إكس أو ببايثون على لوحة تفاعلية في المتصفح. افهم قائمة الخانات التسع وصفوف الفوز واستراتيجية بسيطة للحاسوب.',
      rules: 'أنت X وتبدأ أولًا. اختر خانة فارغة ثم يلعب الحاسوب O. يفوز من يجمع ثلاث علامات في صف أو عمود أو قطر. امتلاء اللوحة دون فوز يعني التعادل. الخانة العلوية اليسرى تحمل الرقم 1.', concepts: 'list · فهارس · tuples · خوارزمية',
      steps: [['اللوحة قائمة', 'تشغل الخانات التسع الفهارس من 0 إلى 8. تعرض الشاشة الأرقام من 1 إلى 9 وترسل الفهرس إلى بايثون. لا يمكن استبدال خانة مشغولة.'], ['ثماني طرق للفوز', 'تصف lines الصفوف والأعمدة والأقطار الثمانية. تبحث winner عن ثلاث علامات متطابقة غير فارغة ضمن هذه المجموعات.'], ['خصم يمكن فهمه', 'يبحث الحاسوب أولًا عن حركة تفوز فورًا ثم يمنع فوز X الفوري. وإلا يختار الوسط الفارغ أو خانة عشوائية. هذه استراتيجية بسيطة وليست وعدًا بخصم لا يُهزم.']],
      challenge: 'فضّل الزوايا على الحواف، ثم جرّب خوارزمية minimax. قارن القرارات على اللوحات نفسها قبل تغيير وصف الصعوبة.',
    },
    'tkinter-plus-ou-moins': {
      title: 'Tkinter في بايثون: أنشئ أول لعبة بنافذة', description: 'أنشئ لعبة تخمين العدد بنافذة Tkinter وttk في بايثون. شرح الأزرار وEntry والتحقق ومعالجات الأحداث وmainloop مع الشيفرة الكاملة.',
      rules: 'ينشئ هذا الدليل نسخة الحاسوب من لعبة تخمين العدد. يدخل اللاعب عددًا صحيحًا بين 1 و100 ثم يضغط Check أو Enter. يعرض البرنامج تلميحًا وعدّاد المحاولات. يبدأ New game لعبة جديدة.', concepts: 'Tkinter · ttk · أحداث · تحقق', steps: [], challenge: '',
    },
  },
  'pt-BR': {
    'plus-ou-moins': {
      title: 'Adivinhe o número com Python no navegador', description: 'Jogue adivinhe o número em Python, de 1 a 100, direto no navegador. Entenda random, condições e validação de entrada com código para baixar.',
      rules: 'Um número de 1 a 100 é sorteado no começo. Digite um inteiro e o Python informa se o número secreto é maior ou menor. Entradas inválidas não gastam tentativas. Uma nova partida sorteia outro número.', concepts: 'random · int · if / elif · classe',
      steps: [['Um estado entre as tentativas', 'Game guarda o número secreto, as tentativas e o histórico. O construtor sorteia o número uma única vez. Sortear de novo a cada clique mudaria o alvo durante a partida.'], ['Validar antes de contar', 'int converte o texto em inteiro. Uma ValueError ou um valor fora de 1 a 100 gera invalid. O contador só aumenta depois dessas verificações.'], ['Uma resposta independente da tela', 'move calcula higher, lower ou win. snapshot devolve o resultado sem revelar o número secreto. A interface traduz esses estados para mensagens em português.']],
      challenge: 'Mude o limite para 1.000 no arquivo baixado e adicione um máximo de dez tentativas. Compare escolhas aleatórias com uma busca que divide o intervalo pela metade.',
    },
    'pierre-feuille-ciseaux': {
      title: 'Pedra-papel-tesoura em Python: jogue no navegador', description: 'Jogue pedra-papel-tesoura contra o computador com Python no navegador. Aprenda random.choice, um dicionário de regras e o cálculo do placar.',
      rules: 'Escolha pedra, papel ou tesoura. O computador escolhe aleatoriamente. Pedra vence tesoura, tesoura vence papel e papel vence pedra. O empate não dá pontos. Nova partida zera todos os contadores.', concepts: 'random.choice · tuple · dict · condições',
      steps: [['Escolhas em uma tupla', 'choices guarda as três jogadas permitidas. random.choice escolhe uma para o computador sem prever sua estratégia.'], ['As regras em um dicionário', 'beats liga cada jogada àquela que ela vence. Depois de conferir o empate, uma consulta ao dicionário basta para descobrir a vitória.'], ['Rodadas e placares', 'Cada jogada válida aumenta rounds. Só um dos placares pode aumentar, e ambos ficam iguais em caso de empate.']],
      challenge: 'Adicione uma disputa em que vence quem ganhar três rodadas primeiro. Mostre o vencedor final e bloqueie novas jogadas até reiniciar.',
    },
    morpion: {
      title: 'Jogo da velha em Python contra o computador', description: 'Jogue o jogo da velha em Python no navegador. Entenda uma lista de nove casas, as combinações vencedoras e uma estratégia simples para o computador.',
      rules: 'Você joga com X e começa. Escolha uma casa vazia e o computador joga com O. Três símbolos iguais em uma linha, coluna ou diagonal vencem. Um tabuleiro cheio sem vencedor termina empatado. A casa superior esquerda é a número 1.', concepts: 'list · índices · tuples · algoritmo',
      steps: [['O tabuleiro é uma lista', 'As nove casas ocupam os índices de 0 a 8. A tela mostra números de 1 a 9 e envia um índice ao Python. Uma casa ocupada não pode ser substituída.'], ['Oito formas de ganhar', 'lines descreve as três linhas, três colunas e duas diagonais. winner percorre essas trincas e procura três símbolos iguais e não vazios.'], ['Um adversário que dá para explicar', 'O computador procura primeiro uma vitória imediata e depois bloqueia uma vitória imediata de X. Caso contrário, escolhe o centro livre ou uma casa aleatória. Essa estratégia simples pode ser vencida.']],
      challenge: 'Dê preferência aos cantos em vez das bordas e depois experimente o algoritmo minimax. Compare as decisões em tabuleiros iguais antes de mudar a descrição da dificuldade.',
    },
    'tkinter-plus-ou-moins': {
      title: 'Tkinter em Python: crie seu primeiro jogo com janela', description: 'Crie um jogo de adivinhar o número com Tkinter e ttk em Python: janela, botões, Entry, validação, callbacks e mainloop. Código completo para baixar.',
      rules: 'Este tutorial cria a versão para computador do jogo de adivinhar o número. Digite um inteiro de 1 a 100 e clique em Check ou aperte Enter. O programa dá uma dica e conta as tentativas. New game inicia outra partida.', concepts: 'Tkinter · ttk · eventos · validação', steps: [], challenge: '',
    },
  },
};
