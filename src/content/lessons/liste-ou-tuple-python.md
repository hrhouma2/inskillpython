---
title: Liste ou tuple en Python — quelle structure choisir ?
description: Comparez liste et tuple en Python avec des exemples concrets. Modification, décomposition, copie et clés de dictionnaire pour choisir la bonne structure.
category: tutoriels
label: Tutoriel · Choisir une collection
minutes: 9
order: 12
published: 2026-12-09
updated: 2026-12-09
related: [tuples-python, listes-python]
---
Choisissez une **liste** pour une collection dont vous devez ajouter, retirer ou remplacer les éléments. Choisissez un **tuple** pour regrouper des valeurs dont les emplacements doivent rester fixes, comme une position ou les résultats d’une mesure.

Les deux conservent l’ordre, acceptent les doublons et permettent l’accès par indice. Leur différence devient importante lorsque votre programme modifie les données ou les utilise comme clé de dictionnaire.

## Comparer les opérations utiles

| Besoin | Liste | Tuple |
| --- | --- | --- |
| Créer une collection | `[3, 8]` | `(3, 8)` |
| Lire le premier élément | `valeurs[0]` | `valeurs[0]` |
| Remplacer un élément | `valeurs[0] = 5` | Créer un nouveau tuple |
| Ajouter à la fin | `valeurs.append(5)` | Construire un nouveau tuple |
| Décomposer les valeurs | `x, y = valeurs` | `x, y = valeurs` |
| Servir de clé de dictionnaire | Impossible avec une liste | Possible si tous les éléments sont hachables |

Le mot « immuable » concerne les emplacements du tuple. Les objets qu’il contient peuvent avoir leur propre comportement de modification.

## Une liste pour une collection qui évolue

Une liste convient par exemple au suivi des leçons à terminer. Vous ajoutez une leçon, puis retirez celle qui vient d’être faite.

```python
a_etudier = ["variables", "boucles"]
a_etudier.append("fonctions")
terminee = a_etudier.pop(0)

assert terminee == "variables"
assert a_etudier == ["boucles", "fonctions"]
```

`append` modifie la liste. `pop` la modifie également et renvoie l’élément retiré. Si vous devez conserver la version initiale, créez une copie avant ces opérations.

## Un tuple pour des valeurs regroupées

Une position possède deux composantes qui vont ensemble. La décomposition rend leur signification visible.

```python
def deplacer(position, decalage):
    x, y = position
    dx, dy = decalage
    return x + dx, y + dy

depart = (3, 8)
arrivee = deplacer(depart, (2, -1))

assert arrivee == (5, 7)
assert depart == (3, 8)
```

La fonction renvoie un nouveau tuple. Le tuple `depart` conserve ses valeurs. Si vous devez nommer beaucoup de composantes, une structure comme une dataclass peut rendre le modèle plus lisible.

## Immutabilité et objets imbriqués

Un tuple peut contenir une liste. Cette liste continue à accepter des modifications.

```python
profil = ("Lina", ["variables"])
profil[1].append("boucles")

assert profil == ("Lina", ["variables", "boucles"])
```

Le tuple référence toujours les mêmes objets. Le contenu de la liste a évolué. Cette distinction explique aussi pourquoi un tuple contenant une liste ne peut pas servir de clé de dictionnaire.

## Utiliser une paire comme clé

Une clé doit être hachable. Une paire d’entiers représente par exemple une case de grille.

```python
cases = {(2, 4): "départ", (5, 7): "arrivée"}
assert cases[(2, 4)] == "départ"

cle = ("cours", ["python"])
try:
    hash(cle)
except TypeError:
    print("La clé contient un élément non hachable")
```

Pour ce besoin, la compatibilité des éléments avec le hachage compte autant que le choix du conteneur.

## Conversion et copie superficielle

`tuple(liste)` construit un tuple à partir des éléments d’une liste. `list(tuple_existant)` construit une liste. Les éléments eux-mêmes peuvent rester partagés.

```python
liste = [[1, 2], [3, 4]]
tuple_converti = tuple(liste)
liste[0].append(5)

assert tuple_converti[0] == [1, 2, 5]
assert tuple_converti[0] is liste[0]
```

Une conversion de conteneur ne crée donc pas automatiquement une copie indépendante de tous les objets imbriqués. Utilisez une copie profonde lorsque votre modèle exige cette indépendance et que les objets concernés la prennent en charge.

## Choisir pour votre programme

Pour une liste de courses, une file de tâches ou une série de valeurs à enrichir, commencez avec une liste. Pour une paire de coordonnées, des dimensions ou plusieurs résultats renvoyés ensemble, un tuple est souvent adapté.

Basez ce choix sur les opérations et la signification des données. Si les performances deviennent une contrainte mesurée, testez le programme et ses données réelles avant de changer sa représentation.

La [documentation Python sur les types de séquences](https://docs.python.org/3/library/stdtypes.html#sequence-types-list-tuple-range) décrit leurs opérations communes. Les leçons sur les [listes](/cours/listes-python/) et les [tuples](/cours/tuples-python/) permettent d’essayer chaque structure séparément.
