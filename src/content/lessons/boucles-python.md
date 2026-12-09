---
title: Boucles for et while en Python
description: Comprenez les boucles for et while en Python. Parcourez une liste, utilisez range et calculez un total avec des exemples expliqués.
category: cours
label: Leçon 04 · Boucles
minutes: 8
order: 4
published: 2026-12-09
updated: 2026-12-09
related: [boucle-for-python, listes-python, exercices-python-debutant]
---
Une boucle répète un bloc d’instructions. En Python, `for` parcourt les éléments d’un objet comme une liste. La boucle `while` répète des instructions tant qu’une condition reste vraie.

## Parcourir une liste avec for

```python
prenoms = ["Lina", "Sam", "Noé"]

for prenom in prenoms:
    print(f"Bonjour {prenom}")
```

Python affecte successivement chaque élément de la liste à `prenom`. Le bloc indenté s’exécute trois fois. Le résultat est `Bonjour Lina`, `Bonjour Sam`, puis `Bonjour Noé` sur trois lignes.

Le nom `prenom` est un choix descriptif. Il peut être remplacé par un autre nom valide. Le mot-clé `in` relie ce nom à la collection parcourue.

## Répéter avec range

La fonction `range` produit une suite d’entiers. La borne de fin est exclue.

```python
for nombre in range(1, 4):
    print(nombre)
```

Ce programme affiche `1`, `2` et `3`. Avec `range(3)`, les valeurs seraient `0`, `1` et `2`. Le troisième argument de `range` permet de définir un pas, comme dans `range(0, 10, 2)` pour obtenir `0`, `2`, `4`, `6` et `8`.

## Calculer un total

Un accumulateur conserve un résultat qui évolue à chaque passage dans la boucle. Initialisez-le avant la boucle.

```python
ventes = [12, 8, 15, 5]
total = 0

for vente in ventes:
    total += vente

print(total)
assert total == 40
```

Le résultat est `40`. L’instruction `total += vente` ajoute la vente courante au total. Le `print` placé après la boucle affiche le résultat final une seule fois. L’instruction `assert` vérifie ici la valeur attendue.

Pour obtenir directement une somme dans un programme courant, `sum(ventes)` est également disponible. L’accumulateur permet de comprendre ce que fait le calcul.

## Répéter tant qu’une condition est vraie

```python
compteur = 3

while compteur > 0:
    print(compteur)
    compteur -= 1

print("Départ !")
```

Le programme affiche `3`, `2`, `1`, puis `Départ !`. À chaque tour, le compteur diminue. Il finit par atteindre `0`, ce qui rend la condition fausse.

Avec `while`, vérifiez que le programme peut quitter la boucle. Si le compteur ne change jamais, cette boucle continue indéfiniment. Dans un terminal, `Ctrl+C` permet généralement d’interrompre un programme en cours.

## Pratiquer avec trois défis

Vous pouvez maintenant parcourir des valeurs, compter des éléments et calculer un total. Passez aux [exercices corrigés sur la boucle for](/exercices/boucle-for-python/) pour vérifier votre compréhension.

La [documentation officielle sur for et range](https://docs.python.org/fr/3/tutorial/controlflow.html#for-statements) présente d’autres exemples. La leçon suivante explique comment [manipuler des listes](/cours/listes-python/).
