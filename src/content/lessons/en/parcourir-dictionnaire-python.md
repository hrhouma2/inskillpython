---
title: "Iterate through a Python dictionary with items"
description: "Loop over Python dictionary keys and values with items. Filter entries and use continue and break through standalone examples and explained results."
category: tutoriels
label: "Tutorial · Dictionaries"
minutes: 7
order: 11
published: 2026-12-09
updated: 2026-12-09
related: [boucles-python, boucle-for-python]
locale: en
translationKey: parcourir-dictionnaire-python
---
A dictionary associates a key with a value, such as a product name with its stock quantity. `items` lets you visit the keys and values together.

## Read a key and its value

```python
stock = {"carnet": 8, "stylo": 0, "classeur": 3}

for produit, quantite in stock.items():
    print(f"{produit} = {quantite}")
```

The output is `carnet = 8`, `stylo = 0`, then `classeur = 3`. Each iteration supplies a pair that is unpacked into `produit` and `quantite`. `for produit in stock` visits only keys, and `stock.values()` visits only values. Choose what your processing actually needs.

## Filter during iteration

A condition can select only certain entries. This example shows available products.

```python
stock = {"carnet": 8, "stylo": 0, "classeur": 3}

for produit, quantite in stock.items():
    if quantite > 0:
        print(produit)
```

The output contains `carnet`, then `classeur`. Filtering stays next to the operation it controls. An empty dictionary produces no iterations.

## Skip to the next item with continue

`continue` ends the current iteration and moves to the next one, useful for excluding a case early in a longer block.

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

When the pen is encountered, the program skips directly to the next product, so that product is not appended.

## Stop a search with break

`break` immediately exits the nearest loop when the desired result is found.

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

The initial `None` represents no result. If several products are out of stock, the program returns the first one in insertion order.

## Avoid changing keys during iteration

Adding or removing keys while iterating can raise an error. Collect the keys first, then remove them in a second pass. The [official looping techniques](https://docs.python.org/3.13/tutorial/datastructures.html#looping-techniques) explain `items` and `enumerate`. Continue with [for-loop exercises](/en/exercices/boucle-for-python/).
