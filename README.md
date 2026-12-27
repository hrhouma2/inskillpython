# InSkill Python

Site gratuit de cours et de tutoriels Python en neuf langues pour inskillpython.com : français, arabe, portugais du Brésil, anglais, espagnol, hindi, chinois simplifié, indonésien et bengali.

La grande fiche de référence est publiée sous `/guides/python-reference-complete/`. Elle couvre la syntaxe, les types, les collections, le contrôle de flux, les fonctions, les imports, les espaces de noms, les décorateurs, les exceptions et les principaux modules standard du programme NTU partagé. Le parcours comprend aussi une leçon sur les tuples et un atelier de 40 motifs originaux avec résultats attendus.

## Stack

Astro génère les pages en HTML statique. TypeScript vérifie les composants et les métadonnées. Les leçons sont des fichiers Markdown dans `src/content/lessons`. Les polices sont hébergées avec le site. Les exemples utilisent Python 3 et sa bibliothèque standard.

## Langues

Le français utilise la racine. Les autres préfixes sont `/ar/`, `/pt-br/`, `/en/`, `/es/`, `/hi/`, `/zh-hans/`, `/id/` et `/bn/`. Le registre `src/lib/locales.mjs` définit les langues, leurs préfixes et leurs images de partage. Chaque page possède une URL canonique propre et des liens `hreflang` réciproques vers les neuf langues, plus `x-default`. Le menu ouvre la page correspondante sans redirection automatique selon le navigateur.

Les 25 ressources françaises possèdent huit traductions sous `src/content/lessons/<préfixe>`. Chaque traduction définit `locale` avec le code du registre et `translationKey` avec l’identifiant français, et conserve les exemples à l’identique. Les titres, descriptions, explications, exercices et textes d’interface sont traduits. La page arabe utilise `dir="rtl"`, le code reste de gauche à droite. Les polices Noto adaptées au hindi, au bengali et au chinois sont hébergées localement et appliquées dans les pages concernées. Les archives contiennent une notice dans la langue de la page.

Pour ajouter une leçon, publier les neuf versions et conserver la même catégorie ainsi que les mêmes sections et exemples. Les six nouvelles langues utilisent les routes partagées `src/pages/[lang]` et les dictionnaires `src/lib/translations`. Le contrôle SEO vérifie toutes les correspondances, les liens de langue et la parité des sections et du code. Les 1 440 exemples des neuf langues sont exécutés avant chaque publication. Le site construit compte 360 pages HTML, dont 351 indexables, et 225 archives de leçons.

La police chinoise conserve uniquement les glyphes utilisés par les contenus et dictionnaires de cette version, avec ses graisses variables et sa licence OFL. Les fichiers produits et leur manifeste sont versionnés sous `public/fonts/noto-sans-sc`. Après ajout de caractères, installer `fonttools brotli` avec pip puis lancer `python scripts/subset-chinese-fonts.py` avant de reconstruire. Le contrôle SEO vérifie que chaque caractère chinois affiché est couvert. La construction ordinaire utilise les fichiers déjà produits et ne nécessite pas ces outils supplémentaires.

## Chasse aux bugs

Dans `/exercices/chasse-aux-bugs-python/`, composez une série de six entrées au plus. Le graphique et le tableau comparent le résultat de chaque préfixe à celui attendu. Le réducteur parcourt les sous-suites dans leur ordre initial et choisit une des plus courtes qui produisent encore un écart final. Une paire témoin montre deux entrées avec le même résultat fautif côté programme et des réponses attendues différentes. L’annulation permet de retrouver le cas précédent. Le lien de partage encode seulement le défi et les valeurs dans le fragment de l’URL. Aucune saisie libre ni exécution de code fourni par les visiteurs.

Le navigateur simule les calculs localement. Le fichier Python exporté contient les deux fonctions et des assertions sur chaque préfixe. Le contrôle `scripts/check-bug-lab.py` vérifie indépendamment chaque trace, chaque réduction, le partage et les programmes générés pour les trois défis, y compris la suite vide. Les exemples de la leçon restent lisibles sans JavaScript.

## Ateliers pratiques

Trois ateliers ont une entrée directe depuis l’accueil dans chaque langue. Le dépouillement de votes compare deux dictionnaires pas à pas. Le panier montre les limites d’une copie superficielle. Le jeu de jetons confronte une stratégie à une simulation. Les parcours sur les boucles, les notes JSON et le morpion proposent aussi des expériences reproductibles. Le compteur de votes affiche toutes les étapes si JavaScript est désactivé.

Le contrôle de référencement vérifie le lien vers chacun des trois ateliers, les six étapes du comptage des votes et le nombre de pages par langue. En cas d’ajout de leçon, ajuster ce nombre et conserver une traduction par langue.

## Développement

Utiliser Node 24, puis lancer les commandes suivantes depuis ce dossier.

```shell
npm ci
npm run dev
```

## Vérification et construction

```shell
npm run check
npm run build
python scripts/check-examples.py --archives
python scripts/check-games.py
python scripts/check-bug-lab.py
npm run check:seo
npm run check:adsense
```

Le contrôle SEO vérifie les titres et descriptions uniques, la langue, le H1 principal, les URL canoniques, les liens internes, les ancres, le JSON-LD et le sitemap. Le contrôle Python exécute chaque bloc de code dans un dossier temporaire, avec une limite de durée. L’option `--archives` compare aussi les fichiers ZIP générés au code des leçons. Le CSV fourni est disponible pour les exemples qui lisent un fichier. Pour vérifier uniquement les exemples avant construction, la commande `python scripts/check-examples.py` reste disponible.

## Publication

Les illustrations 3D sont conservées dans `src/assets` et transformées par Astro en WebP avec plusieurs résolutions. Les images de début de page sont prioritaires ; l’image plus bas dans l’accueil est chargée à la demande. Les aperçus animés sont des éléments HTML/SVG légers. Les illustrations du jeu sont décoratives ; l’état et les annonces accessibles proviennent toujours du moteur Python.

Le bouton « Animations » synchronise les commandes de la page et conserve le choix dans `localStorage` sous `inskill-motion`. La préférence système de réduction des mouvements est prioritaire. Le contenu reste visible sans JavaScript et pendant les transitions. L’animation se met en pause lorsque l’onglet est masqué. Le cours sur les classes propose un schéma illustratif de `Progression` et de deux instances indépendantes.

Les routes `/jeux/` dans chaque langue présentent trois jeux et un tutoriel Tkinter. Les règles sont dans `public/jeux/code/*.py` : ce sont les mêmes fichiers affichés, téléchargés et exécutés par le navigateur. Le contrôle `check-games.py` vérifie les règles, les scores, la validation et les grilles. Sur un poste avec un affichage Tk disponible, `python scripts/check-games.py --gui` vérifie aussi les boutons de la fenêtre réelle.

Pyodide 314.0.8 est chargé depuis le CDN officiel jsDelivr uniquement au clic sur « Lancer le jeu ». Un module worker exécute le Python pour garder l’interface réactive. Les boutons HTML et le rendu sont gérés en JavaScript ; les règles et les scores restent en Python. Aucun compte, score distant ou serveur d’exécution n’est nécessaire. Le chargement affiche ses états, propose une annulation et permet de réessayer après une erreur. Les fichiers Python portent un en-tête `noindex`. Tkinter concerne la version sur ordinateur et n’est pas présenté comme une bibliothèque navigateur.

La construction enrichit le sitemap avec les dates éditoriales `dateModified` des articles. Les pages de catégorie utilisent la date la plus récente des articles qu’elles présentent. Aucune date de construction n’est utilisée comme date éditoriale. Le contrôle SEO vérifie ces dates, les listes de contenus structurées et l’accessibilité de chaque page par les liens depuis l’accueil. Les catégories arabes proposent un parcours et des conseils de mise en pratique.

La branche de production est `main`. GitHub Actions vérifie le code, les exemples et le HTML généré avant de déclencher la publication Vercel. Une demande de fusion exécute les mêmes vérifications.

Le déclencheur de déploiement Vercel de la branche `main` est enregistré dans le secret GitHub `VERCEL_DEPLOY_HOOK`. Son URL est confidentielle. Vercel reconstruit la branche, avec le fichier de verrouillage des dépendances et les mêmes contrôles de qualité. Le déclencheur de branche publie sa tête courante, les contrôles de construction Vercel restent donc obligatoires. Le déploiement natif sur les push est désactivé pour éviter de publier avant les contrôles GitHub Actions.

Après le déclenchement, GitHub Actions vérifie que `/version.json` renvoie le commit attendu sur le domaine public. Une publication qui ne devient pas accessible dans le délai prévu fait échouer le job. Cette URL technique renvoie un en-tête `noindex`.

Les aperçus Vercel doivent conserver l’en-tête `X-Robots-Tag: noindex`. Le domaine de production doit répondre en HTTPS, avec une redirection permanente du domaine `www` vers le domaine principal.

## Contenu et référencement

Chaque nouvelle leçon définit son titre, sa description, sa catégorie, son ordre, son temps de lecture, sa date de première publication `published` et sa date de mise à jour `updated`. La première publication reste fixe. La date de mise à jour change lorsque le contenu a réellement été modifié. Les anciens contenus sans champ `published` utilisent leur date disponible. Les exemples doivent être autonomes. Les liens `related` utilisent les identifiants des fichiers Markdown.

Les exemples interactifs définissent leurs saisies de vérification dans `exampleInputs`, un objet JSON sur une ligne dont les clés correspondent aux numéros des blocs Python, à partir de 1. Le contrôle transmet ces valeurs à l’entrée standard du programme. L’archive conserve ces données dans `entrees-exemples.json`. Les exemples restent de vrais programmes interactifs lorsqu’ils sont exécutés dans un terminal.

Chaque page contenant des blocs Python propose une archive `/exemples/<identifiant>.zip`, construite directement à partir de ces blocs. Chaque programme est indépendant. Une notice accompagne le code et le CSV nécessaire est joint aux exemples qui le lisent. Les archives sont exclues du sitemap et portent un en-tête `noindex`.

Les premières recherches ciblées correspondent à des besoins précis, notamment l’installation de Python, les boucles for, la lecture d’un CSV avec un point-virgule, les erreurs d’indentation et les classes avec `self` et `__init__`. Les volumes de recherche et les positions attendues restent à mesurer.

Après raccordement du domaine, vérifier sa propriété dans Google Search Console et envoyer `https://inskillpython.com/sitemap-index.xml`. Inspecter l’accueil et les premières leçons. Suivre les clics, les impressions, les requêtes hors marque et les pages indexées. Comparer les périodes lorsque les données sont suffisantes. Les objectifs de performance terrain au 75e percentile sont LCP ≤ 2,5 s, INP ≤ 200 ms et CLS ≤ 0,1. Un test local ne mesure pas ces résultats terrain.

La progression suivante peut couvrir les modules, les environnements virtuels, les exceptions, NumPy, pandas et la visualisation. Publier chaque page lorsqu’elle contient une explication originale, un exemple vérifié et un exercice utile.

## Préparation AdSense et confidentialité

Le site est publié par Neuryza Limited. L’adresse professionnelle fournie pour publication est `support@inskillacademy.com`. Chaque langue dispose de `/contact/`, `/editeur/` et `/confidentialite/`, accessibles depuis le pied de page. Ces 27 pages d’information font partie des 360 pages HTML, dont 351 indexables. Les données techniques de Vercel, la préférence locale `inskill-motion`, le chargement de Pyodide via jsDelivr et les usages publicitaires de Google sont décrits.

Le compte est relié par une balise `google-adsense-account` et le fichier public `ads.txt`. Leur reconnaissance n’équivaut pas à une approbation. L’examen éditorial et l’autorisation de diffuser des annonces relèvent de Google. La commande `check:adsense`, exécutée dans GitHub Actions et sur Vercel, vérifie ces éléments et les liens de confidentialité dans les neuf langues.

Le bouton de modification du consentement attend l’API réelle de la CMP Google (`CONSENT_API_READY`, puis `showRevocationMessage`). Il ne crée aucune valeur de consentement. Le message doit être publié pour ce domaine dans AdSense → Confidentialité et messages et son chargement vérifié avant toute diffusion d’annonces. Les pages de contact, de confidentialité et d’erreur ne doivent pas diffuser d’annonces. Le raccordement initial n’ajoute pas de régie de mesure indépendante.

## Références éditoriales

La documentation Python est liée au bas des leçons concernées. Le cours sur les classes fourni dans la conversation a servi à situer les thèmes de programmation objet. Le tutoriel du site possède ses propres explications et exemples. Le notebook partagé sur les boucles a permis de compléter la couverture des dictionnaires, de `break` et de `continue`. Les autres dossiers partagés ont été repérés par leur thème.

- [Documentation Python en français](https://docs.python.org/fr/3/)
- [Classes, cours de Vincent Archambault-Bouffard](https://archambaultv.github.io/programmation-python/docs/category/classes)
- [Guide SEO Google](https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=fr)
- [Documentation des déclencheurs Vercel](https://vercel.com/docs/deploy-hooks)

Le lancement a été préparé avec un public francophone débutant comme hypothèse. Les classements Google dépendent aussi de la pertinence des contenus, de la concurrence et de la réputation acquise par le site.
