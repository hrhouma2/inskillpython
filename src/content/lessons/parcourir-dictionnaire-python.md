---
title: Parcourir un dictionnaire Python avec items
description: Parcourez les clés et les valeurs d’un dictionnaire Python avec items. Utilisez une condition, continue et break dans des exemples autonomes.
category: tutoriels
label: Tutoriel · Dictionnaires
minutes: 7
order: 11
published: 2026-12-09
updated: 2026-12-09
related: [boucles-python, boucle-for-python]
---
Un dictionnaire associe une clé à une valeur. Il convient par exemple à un petit inventaire dans lequel chaque nom de produit possède une quantité. La méthode `items` permet de parcourir ensemble les clés et leurs valeurs.

## Lire une clé et sa valeur

```python
stock = {"carnet": 8, "stylo": 0, "classeur": 3}

for produit, quantite in stock.items():
    print(f"{produit} = {quantite}")
```

Le programme affiche `carnet = 8`, `stylo = 0` puis `classeur = 3`. À chaque tour, Python fournit une paire. Les noms `produit` et `quantite` reçoivent les deux éléments de cette paire.

Une boucle écrite simplement `for produit in stock` parcourt les clés. La méthode `stock.values()` parcourt uniquement les valeurs. Choisissez l’écriture qui correspond aux données dont vous avez besoin.

## Filtrer pendant le parcours

Une condition permet de traiter seulement certaines entrées. Cet exemple affiche les produits disponibles.

```python
stock = {"carnet": 8, "stylo": 0, "classeur": 3}

for produit, quantite in stock.items():
    if quantite > 0:
        print(produit)
```

Le résultat contient `carnet` puis `classeur`. Cette écriture garde le filtrage près du traitement concerné. Pour un dictionnaire vide, la boucle ne s’exécute pas.

## Passer à l’entrée suivante avec continue

`continue` termine le tour courant et passe au suivant. Il est pratique lorsqu’un cas doit être ignoré au début d’un bloc plus long.

```python
stock = {"carnet": 8, "stylo": 0, "classeur": 3}
disponibles = []

for produit, quantite in stock.items():
    if quantite == 0:
        continue
    disponibles.append(produit)

print(disponibles)
assert disponibles == ["carnet", "classeur"]
```

Quand le programme rencontre le stylo, il passe directement à l’entrée suivante. L’ajout à la liste ne s’exécute pas pour ce produit.

## Arrêter la recherche avec break

`break` termine immédiatement la boucle la plus proche. Il convient à une recherche qui s’arrête dès qu’un résultat est trouvé.

```python
stock = {"carnet": 8, "stylo": 0, "classeur": 3}
produit_epuise = None

for produit, quantite in stock.items():
    if quantite == 0:
        produit_epuise = produit
        break

print(produit_epuise)
assert produit_epuise == "stylo"
```

La valeur initiale `None` permet de représenter l’absence de résultat. Si plusieurs produits sont épuisés, ce programme renvoie le premier rencontré dans l’ordre d’insertion du dictionnaire.

## Éviter une modification pendant le parcours

Ajouter ou supprimer des clés dans le dictionnaire pendant son parcours peut provoquer une erreur. Si vous devez retirer des éléments, collectez d’abord les clés concernées dans une liste, puis effectuez les suppressions dans un deuxième passage.

La [documentation Python sur les techniques de boucle](https://docs.python.org/fr/3/tutorial/datastructures.html#looping-techniques) présente `items` et `enumerate`. Continuez avec les [exercices de boucle for](/exercices/boucle-for-python/) pour vous entraîner sur d’autres données.
