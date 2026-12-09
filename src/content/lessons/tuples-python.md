---
title: Tuples Python — création, accès et décomposition
description: Comprenez les tuples Python avec des exemples testés. Tuple vide, virgule unique, indices, décomposition, immutabilité et retour de plusieurs valeurs.
category: cours
label: Leçon 07 · Tuples
minutes: 9
order: 7
published: 2026-12-09
updated: 2026-12-09
related: [listes-python, python-reference-complete]
---
Un tuple est une séquence ordonnée dont les emplacements sont fixés après sa création. Il regroupe des valeurs qui vont ensemble, comme les dimensions d’une image ou un résultat composé de plusieurs mesures.

## Créer un tuple vide ou rempli

```python
vide = ()
dimensions = (1280, 720)
une_valeur = (1280,)

assert isinstance(vide, tuple)
assert len(dimensions) == 2
assert isinstance(une_valeur, tuple)
```

La virgule est essentielle pour un tuple à un seul élément. L’expression `(1280)` représente un entier entre parenthèses. L’expression `(1280,)` représente un tuple. Vous pouvez aussi écrire `dimensions = 1280, 720`. Les parenthèses rendent souvent le regroupement plus visible.

## Lire les éléments et extraire une tranche

```python
mesures = (12, 18, 25, 31)

assert mesures[0] == 12
assert mesures[-1] == 31
assert mesures[1:3] == (18, 25)
assert len(mesures) == 4
assert 25 in mesures
```

Les indices commencent à zéro. Un indice négatif part de la fin. Une tranche exclut sa borne de fin et produit un nouveau tuple. `count` compte les occurrences d’une valeur et `index` recherche sa première position. La recherche par `index` lève `ValueError` si la valeur est absente.

## Comprendre l’immutabilité

Une affectation à `mesures[0]` lève `TypeError`. Une concaténation, comme `mesures + (40,)`, crée un nouveau tuple. Vous pouvez associer le nom `mesures` à ce nouveau résultat.

Un tuple peut contenir un objet modifiable.

```python
commande = ("carnet", ["bleu"])
commande[1].append("vert")

assert commande[1] == ["bleu", "vert"]
```

Le tuple conserve les mêmes emplacements. La liste qu’il contient a changé. Pour servir de clé de dictionnaire, un tuple doit contenir uniquement des éléments hachables. Un tuple de nombres convient. Un tuple contenant une liste échoue.

## Décomposer des valeurs

```python
dimensions = (1280, 720)
largeur, hauteur = dimensions
assert largeur == 1280
assert hauteur == 720

premier, *milieu, dernier = (3, 6, 9, 12)
assert premier == 3
assert milieu == [6, 9]
assert dernier == 12
```

Le nombre de noms doit correspondre au nombre d’éléments, sauf lorsqu’un nom précédé de `*` collecte le reste. Ce reste devient une liste. La décomposition permet aussi d’échanger deux variables avec `largeur, hauteur = hauteur, largeur`.

## Renvoyer plusieurs résultats

```python
def analyser(notes):
    if not notes:
        raise ValueError("Au moins une note est nécessaire")
    return min(notes), max(notes)

minimum, maximum = analyser([13, 8, 17])
assert (minimum, maximum) == (8, 17)
```

L’expression après `return` construit un tuple. L’appelant peut conserver ce résultat dans un seul nom ou le décomposer. Lorsque les valeurs deviennent nombreuses, une classe ou une structure nommée peut rendre leur rôle plus clair.

## Convertir entre liste et tuple

```python
initial = (2, 4)
modifiable = list(initial)
modifiable.append(6)
final = tuple(modifiable)

assert initial == (2, 4)
assert final == (2, 4, 6)
```

Cette conversion réalise une copie superficielle de la structure. Si un élément est lui-même modifiable, les références à cet élément peuvent rester partagées.

## Pour pratiquer

Si vous hésitez entre deux représentations, la [comparaison entre liste et tuple](/tutoriels/liste-ou-tuple-python/) montre les opérations adaptées à chaque besoin.

Écrivez une fonction qui reçoit deux points `(x, y)` et renvoie le déplacement `(dx, dy)`. Avec `(1, 4)` et `(5, 9)`, le résultat doit être `(4, 5)`. Testez aussi deux points identiques.

La [page de Python Doctor sur les tuples](https://python.doctor/page-apprendre-tuples-tuple-python) et la [documentation des structures de données Python](https://docs.python.org/fr/3/tutorial/datastructures.html#tuples-and-sequences) permettent de poursuivre la lecture.
