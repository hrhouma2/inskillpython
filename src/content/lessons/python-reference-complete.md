---
title: Python 3 — la grande fiche de référence
description: Une grande fiche Python en français. Syntaxe, types, collections, boucles, fonctions, modules, décorateurs, exceptions et bibliothèque standard avec exemples.
category: guides
label: Guide · Référence Python 3
minutes: 65
order: 20
published: 2026-12-09
updated: 2026-12-09
related: [tuples-python, motifs-python]
---
Cette fiche rassemble les notions du langage et les outils nécessaires pour écrire un programme Python autonome. Vous pouvez la lire dans l’ordre ou retrouver directement un sujet avec le sommaire. Chaque bloc Python est indépendant et peut être copié dans un fichier `.py`.

Le [programme Python Basics de NTU, par Chua Hock-Chuan](https://www3.ntu.edu.sg/home/ehchua/programming/webprogramming/Python1_Basics.html), a servi de repère pour la couverture des sujets. Les explications, les situations et les exemples de cette fiche sont rédigés pour InSkill Python. Les API présentées correspondent à Python 3.

## Exécuter Python et organiser son travail

L’interpréteur lit votre programme et exécute ses instructions. Le mode interactif permet d’essayer une expression immédiatement. Un fichier `.py` conserve un programme que vous pouvez relancer. Dans un terminal, utilisez généralement `py fichier.py` sous Windows ou `python3 fichier.py` sous macOS et Linux.

Créez un dossier par projet. Un environnement virtuel isole ses dépendances. `python -m venv .venv` crée cet environnement avec l’interpréteur désigné par `python`. Utilisez ensuite l’interpréteur de `.venv` pour lancer les scripts et `python -m pip` pour gérer ses paquets. Sous Windows, l’interpréteur se trouve dans `.venv\Scripts`. Sous macOS et Linux, il se trouve dans `.venv/bin`.

Vérifiez la version avec `--version`. La [leçon d’installation](/cours/installer-python/) détaille le premier lancement. La [documentation de venv](https://docs.python.org/3/library/venv.html) décrit l’activation et les chemins selon le système.

## Syntaxe, commentaires et indentation

Une instruction occupe généralement une ligne. Les parenthèses permettent de répartir une expression sur plusieurs lignes. Le caractère `#` commence un commentaire qui se termine en fin de ligne. Une docstring est une chaîne placée au début d’un module, d’une classe ou d’une fonction pour documenter cet objet.

Les blocs suivent une ligne terminée par deux-points. Utilisez quatre espaces par niveau et gardez le même alignement pour les instructions du même bloc.

```python
def cout_total(prix, quantite):
    """Calcule le coût d'une quantité de produits."""
    total = (
        prix
        * quantite
    )
    return total

assert cout_total(6, 3) == 18
```

Les noms de variables et de fonctions utilisent habituellement `snake_case`. Les noms de classes utilisent `PascalCase`. Les constantes de convention s’écrivent en majuscules, comme `TAILLE_MAXIMALE`. Ces conventions facilitent la lecture. Les [recommandations PEP 8](https://peps.python.org/pep-0008/) et [PEP 257](https://peps.python.org/pep-0257/) précisent le style et les docstrings.

## Noms, affectation et typage dynamique

Une affectation associe un nom à un objet. Le type appartient à l’objet. Le même nom peut donc désigner successivement un entier et une chaîne. `type` révèle le type exact, tandis que `isinstance` vérifie l’appartenance à un type ou à ses sous-types.

```python
valeur = 18
assert isinstance(valeur, int)
valeur = "dix-huit"
assert isinstance(valeur, str)

largeur, hauteur = 4, 7
largeur, hauteur = hauteur, largeur
assert (largeur, hauteur) == (7, 4)
```

Un identifiant peut contenir des lettres, des chiffres et `_`, mais ne commence pas par un chiffre. La casse compte. Les mots-clés du langage, tels que `for` et `return`, sont réservés. `del nom` retire une association dans l’espace de noms courant. Les objets encore référencés ailleurs restent accessibles.

L’affectation chaînée `a = b = []` associe deux noms à la même liste. Créez deux listes séparément si elles doivent évoluer indépendamment.

## Nombres et opérateurs

`int` représente les entiers. `float` représente les nombres en virgule flottante. `complex` représente les nombres complexes, avec `j` pour la partie imaginaire. Les opérateurs arithmétiques sont `+`, `-`, `*`, `/`, `//`, `%` et `**`.

```python
assert 17 / 4 == 4.25
assert 17 // 4 == 4
assert 17 % 4 == 1
assert 3 ** 3 == 27
assert divmod(17, 4) == (4, 1)
assert abs(-8) == 8

compteur = 4
compteur += 1
assert compteur == 5
```

`//` arrondit le quotient vers moins l’infini. Ainsi, `-7 // 3` vaut `-3`. Les opérateurs composés comme `+=` réaffectent le résultat. Pour incrémenter, utilisez `compteur += 1`.

`int`, `float` et `str` convertissent des valeurs compatibles. `int(3.9)` produit `3`. Les nombres flottants représentent approximativement certaines fractions décimales. Utilisez `math.isclose` pour comparer des résultats numériques calculés et `Decimal` lorsque le modèle exige des décimales exactes. La [documentation des types numériques](https://docs.python.org/3/library/stdtypes.html#numeric-types-int-float-complex) précise les règles de calcul.

## Bits, bases et représentations

Les littéraux `0b1010`, `0o12` et `0xA` représentent tous l’entier `10`. `bin`, `oct` et `hex` produisent des chaînes dans ces bases. `int("1010", 2)` effectue la conversion inverse.

```python
droits = 0b1010
masque = 0b0010
assert droits & masque == 2
assert droits | 0b0100 == 14
assert droits ^ masque == 8
assert 3 << 1 == 6
assert 8 >> 1 == 4
```

`&`, `|` et `^` réalisent des opérations bit à bit. `~` inverse les bits selon le modèle des entiers Python. Les décalages `<<` et `>>` déplacent les bits. Ces opérations servent notamment aux masques de drapeaux et aux formats binaires. Elles sont distinctes des opérateurs logiques `and`, `or` et `not`.

## Chaînes, Unicode et encodage

Une chaîne `str` contient du texte Unicode. Les guillemets simples et doubles sont interchangeables lorsqu’ils sont correctement appariés. Les triples guillemets permettent plusieurs lignes. Les séquences `\n` et `\t` représentent un saut de ligne et une tabulation.

```python
nom = "  Zoé  "
nettoye = nom.strip()
assert nettoye.upper() == "ZOÉ"
assert "a,b,c".split(",") == ["a", "b", "c"]
assert " / ".join(["cours", "python"]) == "cours / python"
assert ord("A") == 65
assert chr(65) == "A"

octets = nettoye.encode("utf-8")
assert octets.decode("utf-8") == nettoye
```

Une chaîne est immuable. L’indexation renvoie une chaîne d’un caractère. Les méthodes `replace`, `lower`, `startswith` et `strip` produisent des résultats que vous devez conserver si vous souhaitez les réutiliser. Une chaîne brute comme `r"\d+"` préserve les antislashs utiles à certaines syntaxes.

`bytes` contient des octets. Précisez l’encodage lorsque vous passez du texte aux octets ou inversement. La [documentation des chaînes](https://docs.python.org/3/library/stdtypes.html#text-sequence-type-str) détaille les méthodes disponibles.

## Formater et aligner du texte

Une f-string insère des expressions dans une chaîne. Les spécifications après les deux-points contrôlent notamment la précision et l’alignement. `str.format` et l’ancien opérateur `%` restent présents dans certains programmes.

```python
prix = 12.5
assert f"{prix:.2f}" == "12.50"
assert "{nom} apprend".format(nom="Lina") == "Lina apprend"
assert "%04d" % 7 == "0007"
assert "7".zfill(4) == "0007"
assert "py".rjust(4) == "  py"
assert "py".ljust(4) == "py  "
assert "py".center(4, ".") == ".py."
```

Les formats facilitent les tableaux textuels et les résultats numériques. Gardez les données numériques dans leur type de calcul jusqu’au moment de les afficher.

## Entrées, sorties et valeur None

`print` convertit ses arguments en texte. `sep` définit leur séparateur et `end` leur terminaison. `input` affiche éventuellement une invite et renvoie toujours une chaîne. Convertissez cette chaîne après validation.

```python
from io import StringIO

sortie = StringIO()
print("Python", "3", sep=" / ", end="!", file=sortie)
assert sortie.getvalue() == "Python / 3!"

saisie_simulee = "24"
age = int(saisie_simulee)
assert age == 24
```

Pour une saisie interactive, utilisez `texte = input("Votre âge ? ")`, puis traitez le risque de `ValueError` lors de la conversion. Les exemples de cette fiche utilisent des valeurs fixées pour pouvoir être testés automatiquement.

`None` représente une absence de valeur. Une fonction qui atteint sa fin sans `return` explicite renvoie `None`. Testez cette valeur avec `is None`. Les [fonctions natives](https://docs.python.org/3/library/functions.html) documentent les entrées et les sorties.

## Listes, copies, piles et files

Une liste est une séquence modifiable. `append` ajoute un élément, `extend` ajoute plusieurs éléments, `insert` insère à une position, `pop` retire et renvoie un élément, et `remove` retire la première valeur correspondante.

```python
taches = ["lire", "coder"]
copie = taches.copy()
copie.append("tester")
assert taches == ["lire", "coder"]

pile = []
pile.append("page A")
pile.append("page B")
assert pile.pop() == "page B"
```

`sort` trie sur place et renvoie `None`. `sorted` produit une nouvelle liste. `reverse` inverse sur place, tandis que `reversed` fournit un itérateur. Une copie avec `copy` ou `[:]` est superficielle. `copy.deepcopy` copie récursivement les objets pris en charge lorsque cette indépendance est nécessaire.

Une pile retire le dernier élément ajouté. Pour une file qui retire efficacement le premier, utilisez `collections.deque` avec `append` et `popleft`. Pour une file de priorité, `heapq.heappush` et `heapq.heappop` maintiennent un tas dont le plus petit élément sort en premier. La [documentation de collections](https://docs.python.org/3/library/collections.html#collections.deque) présente les structures spécialisées.

## Tuples et décomposition

Le tuple conserve une suite d’emplacements fixes. Il convient à des valeurs regroupées, comme `(largeur, hauteur)`. La virgule crée le tuple à un élément. Un tuple contenant une liste peut conserver une liste qui évolue.

```python
position = (3, 8)
x, y = position
assert x == 3
assert y == 8
assert isinstance((3,), tuple)

debut, *reste = (2, 4, 6)
assert reste == [4, 6]
```

`tuple(liste)` et `list(tuple_existant)` convertissent la structure. Une fonction qui écrit `return minimum, maximum` renvoie un tuple décomposable par l’appelant. Retrouvez les cas limites dans la [leçon complète sur les tuples](/cours/tuples-python/).

## Dictionnaires et ensembles

Un dictionnaire associe des clés hachables à des valeurs. Il conserve l’ordre d’insertion. `get` propose une valeur par défaut pour une clé absente. `items` parcourt les paires et `update` ajoute ou remplace des associations.

```python
stock = {"carnet": 4, "stylo": 7}
assert stock.get("gomme", 0) == 0
stock.update({"carnet": 6})
assert stock["carnet"] == 6

groupe_a = {"Lina", "Sam"}
groupe_b = {"Sam", "Noé"}
assert groupe_a & groupe_b == {"Sam"}
assert groupe_a - groupe_b == {"Lina"}
assert len(groupe_a | groupe_b) == 3
assert groupe_a ^ groupe_b == {"Lina", "Noé"}
```

Un ensemble `set` conserve des éléments uniques et hachables. Utilisez `set()` pour un ensemble vide. `{}` crée un dictionnaire vide. Les opérations usuelles sont l’union, l’intersection, la différence et la différence symétrique. `add` ajoute, `discard` retire sans erreur d’absence et `remove` signale l’absence avec `KeyError`. `frozenset` fournit un ensemble immuable. La [documentation des structures de données](https://docs.python.org/3/tutorial/datastructures.html) développe ces collections.

## Séquences, indices et tranches

Les listes, tuples et chaînes partagent des opérations de séquence. `len` compte leurs éléments, `in` recherche une valeur et `[debut:fin:pas]` extrait une tranche.

```python
valeurs = [10, 20, 30, 40, 50]
assert valeurs[1:4] == [20, 30, 40]
assert valeurs[::2] == [10, 30, 50]
assert valeurs[::-1] == [50, 40, 30, 20, 10]
assert "abc" < "abd"
```

Une comparaison de séquences examine les éléments dans l’ordre, jusqu’à trouver une différence. Les types comparés doivent prendre en charge l’opération. Le pas d’une tranche peut être négatif, mais il ne peut pas être zéro.

## Comparaisons, booléens et conditions

Les comparaisons utilisent `==`, `!=`, `<`, `<=`, `>` et `>=`. `is` teste l’identité d’un objet. `in` teste l’appartenance. Les opérateurs `and` et `or` évaluent leurs arguments avec court-circuit et peuvent renvoyer un argument lui-même.

```python
note = 14
assert 10 <= note <= 20
statut = "validé" if note >= 10 else "à reprendre"
assert statut == "validé"

nom = "" or "anonyme"
assert nom == "anonyme"
```

Les collections vides, les zéros et `None` sont faux dans une condition. `if`, `elif` et `else` choisissent le premier bloc applicable. Une expression conditionnelle convient à un choix simple. Développez une condition plus longue sur plusieurs lignes pour conserver une lecture claire.

## Boucles, range et arrêt anticipé

`for` parcourt un itérable. `while` continue tant que sa condition est vraie. `range` fournit une progression d’entiers avec une fin exclue. `break` quitte la boucle, `continue` passe au tour suivant et `pass` constitue une instruction vide.

```python
valeurs = [5, 9, 12]
for valeur in valeurs:
    if valeur % 2 == 0:
        trouve = valeur
        break
else:
    trouve = None

assert trouve == 12
assert list(range(6, 0, -2)) == [6, 4, 2]
```

Le `else` d’une boucle s’exécute quand la boucle termine sans `break`, y compris lorsque l’itérable est vide. Vérifiez qu’un `while` peut atteindre une condition d’arrêt. L’expression d’affectation `:=` peut lier une valeur pendant un test, comme dans `while (ligne := fichier.readline())`. Gardez cette écriture pour les cas où elle améliore réellement la lecture. La [référence des instructions composées](https://docs.python.org/3/reference/compound_stmts.html) décrit précisément ces constructions.

## Itérateurs, enumerate, zip et compréhensions

Un itérateur fournit ses éléments progressivement. `iter` crée l’itérateur et `next` obtient sa prochaine valeur. L’épuisement provoque `StopIteration`, sauf si vous fournissez une valeur par défaut à `next`.

```python
notes = [8, 14, 17]
carres = [note ** 2 for note in notes if note >= 10]
assert carres == [196, 289]

prenoms = ["Lina", "Sam"]
resultats = dict(zip(prenoms, [14, 17], strict=True))
assert resultats["Sam"] == 17

parcours = iter([3, 6])
assert next(parcours) == 3
assert next(parcours) == 6
assert next(parcours, None) is None
```

`enumerate(sequence, start=1)` ajoute un compteur. `zip` associe plusieurs itérables. Par défaut, il s’arrête au plus court. `strict=True` signale des longueurs incompatibles. Une compréhension peut produire une liste, un ensemble ou un dictionnaire. Des parenthèses créent une expression génératrice évaluée progressivement. `yield` permet d’écrire votre propre générateur. La [documentation des itérateurs](https://docs.python.org/3/library/stdtypes.html#iterator-types) explique leur protocole.

## Fonctions, paramètres et valeurs renvoyées

`def` définit une fonction. Un appel lie les objets fournis aux paramètres. Modifier une liste reçue peut donc être visible par l’appelant. Réaffecter le nom du paramètre change uniquement cette association locale.

```python
def ajouter(valeur, destination=None):
    if destination is None:
        destination = []
    destination.append(valeur)
    return destination

assert ajouter("a") == ["a"]
assert ajouter("b") == ["b"]
```

Les valeurs par défaut sont évaluées lors de la définition. Utilisez une valeur comme `None`, puis créez la collection dans le corps lorsqu’une nouvelle collection est nécessaire à chaque appel.

`return` termine l’appel et renvoie un objet. Une annotation comme `def doubler(x: int) -> int` documente les types attendus. Elle peut être exploitée par un outil de vérification. Elle n’impose pas automatiquement ces types à l’exécution. La [documentation des fonctions](https://docs.python.org/3/tutorial/controlflow.html#defining-functions) couvre les formes d’appel.

## Arguments variables et déballage

Les arguments peuvent être fournis par position ou par nom. `*args` collecte des arguments positionnels supplémentaires dans un tuple. `**kwargs` collecte les arguments nommés supplémentaires dans un dictionnaire.

```python
def presenter(titre, *sujets, prefixe="Cours", **options):
    return prefixe, titre, sujets, options

donnees = ["Python", "listes", "tuples"]
options = {"niveau": "débutant"}
resultat = presenter(*donnees, prefixe="Atelier", **options)
assert resultat == (
    "Atelier", "Python", ("listes", "tuples"), {"niveau": "débutant"}
)
```

Dans une signature, les paramètres placés après `*` sont nommés uniquement. Les paramètres placés avant `/` sont positionnels uniquement. Ces marqueurs rendent les appels prévisibles. Une nouvelle définition portant le même nom remplace l’association précédente. Pour proposer plusieurs comportements, utilisez des paramètres adaptés ou un mécanisme explicite tel que `functools.singledispatch`.

## Tester une fonction et sa docstring

`assert` vérifie une hypothèse interne et lève `AssertionError` lorsqu’elle est fausse. Les assertions peuvent être retirées avec l’optimisation Python. Utilisez une validation explicite et une exception pour contrôler une entrée utilisateur.

```python
import doctest

def tripler(nombre):
    """Multiplie par trois.

    >>> tripler(4)
    12
    """
    return nombre * 3

resultat = doctest.testmod()
assert resultat.failed == 0
```

`doctest` vérifie les exemples présents dans les docstrings. Pour un projet plus grand, `unittest` fournit une organisation de tests dans la bibliothèque standard. Testez une entrée courante, une valeur limite et un cas d’erreur. La [documentation de doctest](https://docs.python.org/3/library/doctest.html) présente les règles de comparaison.

## Modules, imports et packages

Un module correspond généralement à un fichier `.py`. `import module` conserve son nom comme préfixe. `from module import fonction` lie directement un nom. Python met les modules importés en cache dans `sys.modules`.

```python
import math
from statistics import mean

assert math.isqrt(81) == 9
assert mean([10, 14, 18]) == 14

def main():
    return "Programme prêt"

if __name__ == "__main__":
    print(main())
```

Le garde `__name__` permet d’exécuter le point d’entrée lorsque le fichier est lancé directement. Un package classique regroupe des modules dans un dossier avec `__init__.py`. Il peut contenir des sous-packages. Un import relatif comme `from .outils import calculer` s’emploie dans le contexte d’un package.

`sys.path` contient les chemins de recherche des modules. `PYTHONPATH` peut les compléter. La variable système `PATH` intervient dans la recherche des exécutables. Évitez de nommer un fichier `json.py` si vous souhaitez importer le module standard `json`.

Les imports circulaires surviennent lorsque des modules dépendent mutuellement d’objets encore en cours d’initialisation. Réorganisez la dépendance commune dans un troisième module. `importlib.reload` réexécute un module pour certains usages interactifs, avec des limites concernant les références déjà importées. La [documentation des modules](https://docs.python.org/3/tutorial/modules.html) précise ces mécanismes.

## Portées, espaces de noms et closures

Un espace de noms relie des noms à des objets. La résolution habituelle suit les portées locale, englobante, globale du module, puis native. `locals`, `globals` et `dir` aident à inspecter l’environnement d’exécution.

```python
def creer_compteur():
    total = 0

    def incrementer():
        nonlocal total
        total += 1
        return total

    return incrementer

compter = creer_compteur()
assert compter() == 1
assert compter() == 2
```

La fonction interne conserve l’accès à sa variable englobante. Cette fermeture est appelée closure. `nonlocal` permet de réaffecter une association englobante. `global` permet de réaffecter une association du module. Des paramètres et des valeurs de retour rendent souvent les dépendances plus simples à tester.

Une fonction est elle-même un objet. Elle peut être affectée à une variable, reçue en argument, renvoyée par une autre fonction et porter des attributs. La [référence du modèle d’exécution](https://docs.python.org/3/reference/executionmodel.html) explique les portées.

## Lambda, map, filter et reduce

Une lambda construit une fonction à partir d’une expression. Elle sert notamment de clé de tri. Pour une opération qui nécessite plusieurs instructions, utilisez `def`.

```python
from functools import reduce

produits = [("carnet", 5), ("stylo", 2)]
tries = sorted(produits, key=lambda produit: produit[1])
assert tries[0][0] == "stylo"
assert list(map(lambda valeur: valeur * 2, [2, 3])) == [4, 6]
assert list(filter(lambda valeur: valeur > 2, [1, 3, 5])) == [3, 5]
assert reduce(lambda total, valeur: total + valeur, [2, 3], 0) == 5
```

`map` et `filter` fournissent des itérateurs. `reduce` ramène progressivement plusieurs valeurs à un résultat. Une compréhension, `sum`, `any` ou `all` exprime souvent directement une opération courante. Choisissez la forme que vous pouvez expliquer simplement. La [documentation de functools](https://docs.python.org/3/library/functools.html) décrit `reduce` et les outils associés.

## Décorateurs et wraps

Un décorateur reçoit une fonction et fournit l’objet qui sera associé à son nom. La syntaxe `@decorateur` applique cette transformation lors de la définition.

```python
from functools import wraps

def repeter(fois):
    def decorer(fonction):
        @wraps(fonction)
        def enveloppe(*args, **kwargs):
            return [fonction(*args, **kwargs) for _ in range(fois)]
        return enveloppe
    return decorer

@repeter(2)
def saluer(prenom):
    """Construit une salutation."""
    return f"Bonjour {prenom}"

assert saluer("Sam") == ["Bonjour Sam", "Bonjour Sam"]
assert saluer.__name__ == "saluer"
```

La fonction `repeter` configure le décorateur. La fonction interne `decorer` reçoit la fonction à envelopper. `wraps` préserve les métadonnées de la fonction d’origine et expose son enveloppement. Les décorateurs peuvent servir à mesurer une durée, ajouter une validation ou mettre un calcul en cache.

## Exceptions et validation

Une exception interrompt le chemin normal du programme. Un bloc `except` ciblé permet de traiter une erreur attendue. `else` s’exécute si le bloc `try` réussit. `finally` s’exécute lors de la sortie de la construction, y compris en cas d’exception.

```python
def lire_quantite(texte):
    try:
        quantite = int(texte)
    except ValueError as erreur:
        raise ValueError("La quantité doit être un entier") from erreur
    if quantite < 0:
        raise ValueError("La quantité doit être positive ou nulle")
    return quantite

assert lire_quantite("3") == 3
try:
    lire_quantite("-2")
except ValueError:
    print("Erreur attendue traitée")
```

`raise` déclenche une exception. `raise ... from ...` conserve la cause. Pour définir une erreur du domaine, créez une classe qui hérite d’`Exception`. Attrapez uniquement les erreurs que votre programme sait traiter. Une capture trop générale peut masquer un défaut de programmation. La [documentation des exceptions](https://docs.python.org/3/tutorial/errors.html) présente les schémas usuels.

## Fichiers et gestionnaires de contexte

`with` organise l’entrée et la sortie d’un contexte. Pour un fichier, cette construction garantit sa fermeture à la sortie du bloc. Le mode `w` crée ou remplace le contenu, `a` ajoute à la fin et `r` lit. Le mode binaire s’écrit avec `b`.

```python
from pathlib import Path
from tempfile import TemporaryDirectory

with TemporaryDirectory() as dossier:
    chemin = Path(dossier) / "notes.txt"
    with chemin.open("w", encoding="utf-8") as fichier:
        fichier.write("Python\n")
    with chemin.open(encoding="utf-8") as fichier:
        assert fichier.read() == "Python\n"
```

Un gestionnaire de contexte implémente `__enter__` et `__exit__`, ou peut être construit avec `contextlib.contextmanager`. Les chemins relatifs dépendent généralement du dossier courant. `Path(__file__).parent` aide à situer des fichiers par rapport au script. La [documentation de pathlib](https://docs.python.org/3/library/pathlib.html) présente les opérations sur les chemins.

## Calcul scientifique élémentaire

`math` fournit des fonctions réelles. `cmath` accepte des nombres complexes. `statistics` réalise des statistiques descriptives et `random` produit des tirages pseudo-aléatoires.

```python
import cmath
import math
import random
import statistics

assert math.isclose(math.sqrt(2) ** 2, 2)
assert cmath.sqrt(-1) == 1j
assert statistics.mean([3, 6, 9]) == 6
assert statistics.median([3, 6, 20]) == 6

generateur = random.Random(42)
tirages = [generateur.randint(1, 6) for _ in range(4)]
assert len(tirages) == 4
assert all(1 <= valeur <= 6 for valeur in tirages)
```

Un générateur local avec une graine permet de reproduire un scénario de test. Pour des secrets et des jetons de sécurité, le module adapté est `secrets`. Les [modules numériques de la bibliothèque standard](https://docs.python.org/3/library/numeric.html) regroupent ces outils.

## Ligne de commande et module sys

`sys.argv` contient les arguments passés au programme. L’élément d’indice zéro désigne généralement le script. `sys.exit` termine l’exécution avec un statut. Les flux standards sont `sys.stdin`, `sys.stdout` et `sys.stderr`.

Pour définir des options avec une aide et une validation de base, utilisez `argparse`.

```python
import argparse

analyseur = argparse.ArgumentParser(description="Répéter un message")
analyseur.add_argument("--fois", type=int, default=1)
options = analyseur.parse_args(["--fois", "3"])
assert options.fois == 3
```

Dans un vrai script, `parse_args()` utilise les arguments du terminal. Une invocation pourrait être `python message.py --fois 3`. La [documentation d’argparse](https://docs.python.org/3/library/argparse.html) détaille les sous-commandes et les options.

## Journalisation avec logging

Les journaux enregistrent les événements d’un programme. Les niveaux habituels sont `DEBUG`, `INFO`, `WARNING`, `ERROR` et `CRITICAL`. Un logger émet les événements, un handler choisit leur destination et un formatter définit leur présentation.

```python
import logging
from io import StringIO

sortie = StringIO()
journal = logging.getLogger("fiche.exemple")
journal.setLevel(logging.INFO)
journal.propagate = False
handler = logging.StreamHandler(sortie)
handler.setFormatter(logging.Formatter("%(levelname)s %(message)s"))
journal.addHandler(handler)
try:
    journal.info("Traitement de %s lignes", 12)
    assert "INFO Traitement de 12 lignes" in sortie.getvalue()
finally:
    journal.removeHandler(handler)
    handler.close()
```

`basicConfig` convient à une configuration initiale simple. `dictConfig` et `fileConfig` permettent une configuration centralisée. Les filtres et les niveaux des handlers peuvent répartir les messages. `RotatingFileHandler` limite la taille des fichiers. `SMTPHandler` peut envoyer des alertes selon une configuration d’exploitation. Le [guide officiel de logging](https://docs.python.org/3/howto/logging.html) explique ces composants.

## Configuration INI avec configparser

Un fichier INI organise les réglages par sections. `ConfigParser` lit ses valeurs comme du texte et propose des conversions telles que `getint` et `getboolean`.

```python
import configparser

configuration = configparser.ConfigParser()
configuration.read_string("[application]\nnom = Atelier\nlimite = 12\nactif = yes\n")
assert configuration["application"]["nom"] == "Atelier"
assert configuration.getint("application", "limite") == 12
assert configuration.getboolean("application", "actif")
```

`read` charge un fichier. Les sections et les valeurs par défaut permettent de partager des réglages. L’interpolation peut référencer d’autres valeurs. Validez les réglages nécessaires au démarrage et gardez les secrets hors des exemples et du dépôt. La [documentation de configparser](https://docs.python.org/3/library/configparser.html) décrit les modes d’interpolation et les erreurs possibles.

## Dates, heures et durées

`date` représente une date, `datetime` une date avec une heure et `timedelta` une durée. Une heure accompagnée d’un fuseau est adaptée aux échanges entre systèmes.

```python
from datetime import date, datetime, timedelta, timezone

debut = date(2026, 12, 9)
assert debut + timedelta(days=3) == date(2026, 12, 12)
instant = datetime(2026, 12, 9, 16, 0, tzinfo=timezone.utc)
texte = instant.isoformat()
assert datetime.fromisoformat(texte) == instant
assert debut.strftime("%Y-%m-%d") == "2026-12-09"
```

`strptime` analyse un texte selon un format connu. `strftime` produit un texte formaté. Le module `zoneinfo` fournit les règles des fuseaux IANA, notamment pour les changements d’heure. La [documentation de datetime](https://docs.python.org/3/library/datetime.html) précise les différences entre dates avec et sans fuseau.

## JSON et sérialisation Python

JSON permet d’échanger des données structurées entre langages. `dumps` produit une chaîne, `loads` la relit. `dump` et `load` travaillent avec des fichiers.

```python
import json

profil = {"prenom": "Zoé", "lecons": ["listes", "tuples"], "actif": True}
texte = json.dumps(profil, ensure_ascii=False)
assert "Zoé" in texte
assert json.loads(texte) == profil
```

Les objets JSON possèdent des clés textuelles. Les dates et les objets personnalisés nécessitent une représentation explicite. Limitez la taille des données externes à analyser. La [documentation de json](https://docs.python.org/3/library/json.html) décrit les conversions.

`pickle` conserve des objets Python dans un format binaire. Chargez uniquement des données dont vous maîtrisez et vérifiez la provenance, car la désérialisation peut exécuter du code. Pour un échange simple de valeurs, un format de données explicite facilite l’interopérabilité. La [documentation de pickle](https://docs.python.org/3/library/pickle.html) explique ses garanties et ses limites.

## Construire un message électronique

Le package `email` représente le contenu et les en-têtes d’un message. `smtplib` gère la conversation avec un serveur SMTP. Vous pouvez d’abord construire et inspecter le message localement.

```python
from email.message import EmailMessage

message = EmailMessage()
message["Subject"] = "Progression Python"
message["From"] = "atelier@example.com"
message["To"] = "apprenant@example.com"
message.set_content("Votre fiche de progression est prête.")

assert message["Subject"] == "Progression Python"
assert "progression" in message.get_content()
```

L’envoi réel demande un serveur, un port, un transport chiffré adapté et les paramètres d’authentification du fournisseur. Une pièce jointe peut être ajoutée avec `add_attachment`. Cet exemple prépare seulement le message en mémoire. Les [exemples officiels du package email](https://docs.python.org/3/library/email.examples.html) montrent la construction des messages et leur transmission.

## Interruption et signaux

Le module `signal` relie certains événements du système à des gestionnaires. `SIGINT` est généralement associé à l’interruption au clavier et se traduit par `KeyboardInterrupt`. Les signaux disponibles et leur comportement dépendent du système.

```python
import signal

gestionnaire = signal.getsignal(signal.SIGINT)
assert gestionnaire is not None
```

Une application longue peut traiter `KeyboardInterrupt` à son point d’entrée pour terminer son travail proprement. Les gestionnaires de signaux Python s’exécutent dans le thread principal. Une modification avec `signal.signal` doit respecter les contraintes du système et de l’application. La [documentation de signal](https://docs.python.org/3/library/signal.html) précise les limites, notamment sous Windows.

## Mini-projet pour relier les notions

Le [mini-projet d’analyse de notes et d’export JSON](/tutoriels/mini-projet-notes-json-python/) propose un programme complet, téléchargeable et vérifié, pour mettre ces notions en pratique.

Créez un petit suivi de notes. Une liste contiendra plusieurs dictionnaires, chaque dictionnaire représentant un prénom et une note. Une fonction validera une note entre `0` et `20`. Une autre calculera la moyenne. Le programme affichera les personnes ayant atteint `10`, puis sauvegardera les résultats en JSON.

Commencez avec trois données fixées dans le code. Testez ensuite une liste vide, une note invalide et deux prénoms identiques. Ajoutez une option de ligne de commande pour choisir le fichier de sortie, puis un journal qui indique le nombre de lignes traitées.

Pour réviser un point précis, retrouvez les [cours progressifs](/cours/), la [leçon sur les tuples](/cours/tuples-python/) et les [exercices de motifs](/exercices/motifs-python/). Pour structurer un état et ses opérations, poursuivez avec les [classes et objets](/tutoriels/classes-objets-python/).
