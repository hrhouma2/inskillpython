---
title: "Chasse aux bugs Python en trois contre-exemples"
description: "Trouvez un cas qui trompe un programme Python, réduisez-le à quelques valeurs et écrivez un test avec assert pour repérer le retour du bug."
category: exercices
label: "Atelier · Débogage"
minutes: 18
order: 25
published: 2026-12-27
updated: 2026-12-27
related: ["conditions-python", "boucle-for-python", "fonctions-python"]
---
Un capteur enregistre deux mesures. Le compteur indique une mesure valide, exactement comme prévu. Pourtant, il s’est trompé **deux fois**. À quelle étape peut-on repérer la première erreur ?

Un **contre-exemple** est une entrée pour laquelle le résultat contredit la règle attendue. Dans cet atelier, chaque compteur part de zéro. Composez une suite de 1 à 6 valeurs parmi `-1`, `0` et `1`. Avant chaque essai, notez sur papier ce qui devrait se passer. Exécutez les trois programmes séparément avec Python 3.

## 1. Le capteur qui se trompe deux fois

Seul `-1` signale une mesure manquante. Le zéro est une vraie mesure. Pour `[-1, 0]`, combien de mesures valides devrait-on avoir après chaque lecture ? Comparez votre réponse aux deux dernières colonnes, résultat du programme puis résultat attendu.

```python
def readings(xs):
    return sum(1 for x in xs if x)


xs = [-1, 0]
for end in range(1, len(xs) + 1):
    part = xs[:end]
    print(part, readings(part), sum(x >= 0 for x in part))
```

```text
[-1] 1 0
[-1, 0] 1 1
```

Le test `if x` accepte `-1`, car cet entier est non nul, puis ignore `0`. Les erreurs se compensent. La première ligne suffit à mettre le défaut en évidence. Essayez maintenant `[0]` pour isoler la seconde erreur. Remplacez `if x` par `if x >= 0` et vérifiez les deux entrées. En Python, additionner des comparaisons revient à compter les réponses vraies.

## 2. Réduire une panne de batterie

Une batterie vide reçoit des commandes. `-1` consomme une unité si possible, `1` en ajoute une et `0` laisse le niveau intact. Une tentative de décharge à vide ne crée aucune dette. Un programmeur additionne tout et applique la limite de zéro une seule fois à la fin. Quelles commandes pouvez-vous effacer tout en conservant une erreur ?

```python
from itertools import combinations


def charge(xs):
    level = 0
    for x in xs:
        level = max(0, level + x)
    return level


def reduce_case(xs):
    if max(0, sum(xs)) == charge(xs):
        return []
    for size in range(1, len(xs) + 1):
        for part in combinations(xs, size):
            if max(0, sum(part)) != charge(part):
                return list(part)
    return []


xs = [-1, -1, 1, 1, 0]
for case in (xs, reduce_case(xs)):
    print(case, max(0, sum(case)), charge(case))
```

```text
[-1, -1, 1, 1, 0] 0 2
[-1, 1] 0 1
```

Le calcul global donne zéro. La charge réelle monte à deux, car les décharges à vide sont ignorées. La fonction essaie d’abord chaque commande seule, puis chaque paire. `combinations` garde l’ordre des positions, même quand elles ne se suivent pas.

La paire `[-1, 1]` suffit. L’écart passe de deux à un. Vous avez trouvé une des plus courtes suites fautives **obtenues par suppression**. Cette recherche ne garantit ni le même écart ni le minimum parmi toutes les entrées imaginables. Inversez la paire. Pourquoi les deux calculs donnent-ils maintenant zéro ?

## 3. Faire échouer une ancienne version

Lors d’un entraînement, seul `1` prolonge une série de réussites. `0` et `-1` l’interrompent. On cherche la longueur de la meilleure série. Avec `[1, 0, 1]`, compter toutes les réussites donnerait deux. Le premier test conserve cet exemple pour détecter une régression.

```python
def longest(xs):
    run = best = 0
    for x in xs:
        run = run + 1 if x == 1 else 0
        best = max(best, run)
    return best


assert longest([1, 0, 1]) == 1
assert longest([1, 1, -1]) == 2
assert longest([0, -1]) == 0
print(longest([1, 1, 0, 1]))
```

```text
2
```

Remplacez `return best` par `return xs.count(1)`. En lançant le script sans optimisation, vous verrez une `AssertionError` dès le premier test. Essayez ensuite `return run`. Quel test détecte l’oubli de la meilleure série passée ? C’est le deuxième, car la dernière commande interrompt la série de deux. Rétablissez `return best` et ajoutez un test où la meilleure série se termine au dernier tour. Par exemple, `assert longest([0, 1, 1]) == 2` vérifie que la dernière victoire est bien prise en compte.

Pour aller plus loin, révisez les [conditions](/cours/conditions-python/) et consultez la [documentation de Python sur assert](https://docs.python.org/3/reference/simple_stmts.html#the-assert-statement).
