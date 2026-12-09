---
title: Dictionnaires Python — créer, lire et modifier un dict
description: Apprenez les dictionnaires Python avec dict, get, items et pop. Créez un inventaire, comptez des occurrences et organisez une liste de fiches avec des exemples testés.
category: cours
label: Leçon 09 · Dictionnaires
minutes: 12
order: 9
published: 2026-12-09
updated: 2026-12-09
related: ["parcourir-dictionnaire-python", "listes-python"]
---
Un dictionnaire Python, ou `dict`, associe des clés à des valeurs. Il permet de retrouver une information par son nom plutôt que par sa position. Un profil possède par exemple une clé `name` et une clé `score`. Un dictionnaire peut contenir des valeurs de types différents.

## Créer un dictionnaire et lire une valeur

Les accolades contiennent des paires séparées par des virgules. Deux-points séparent chaque clé de sa valeur.

```python
profile = {"name": "Lina", "score": 14}
assert profile["name"] == "Lina"
assert profile.get("city", "unknown") == "unknown"
assert "city" not in profile
print(profile["score"])
```

Le programme affiche `14`. L’accès par crochets lève `KeyError` si la clé est absente. `get` renvoie une valeur par défaut sans ajouter la clé au dictionnaire. Sans deuxième argument, cette valeur par défaut est `None`. Le test `in` vérifie la présence d’une clé.

## Ajouter, remplacer et supprimer

L’affectation à une clé existante remplace sa valeur. L’affectation à une nouvelle clé ajoute une entrée.

```python
stock = {"notebook": 4, "pen": 8}
stock["notebook"] = 6
stock["eraser"] = 2
removed = stock.pop("pen")
assert removed == 8
assert stock == {"notebook": 6, "eraser": 2}
print(stock)
```

`pop` retire la clé et renvoie sa valeur. Un dictionnaire conserve l’ordre d’insertion. Remplacer une valeur ne déplace pas sa clé. Pour retirer une clé sans exception si elle est absente, vous pouvez fournir une valeur par défaut à `pop`.

## Parcourir les clés et les valeurs

Une boucle directe sur le dictionnaire parcourt ses clés. `items()` fournit les paires, `keys()` les clés et `values()` les valeurs.

```python
stock = {"notebook": 6, "eraser": 2}
for product, quantity in stock.items():
    print(f"{product}: {quantity}")

assert list(stock.keys()) == ["notebook", "eraser"]
assert sum(stock.values()) == 8
```

Le résultat comporte `notebook: 6` puis `eraser: 2`. Les vues reflètent les modifications du dictionnaire. Évitez d’ajouter ou de supprimer des clés pendant le parcours. Si vous devez supprimer plusieurs entrées, collectez d’abord les clés dans une liste.

## Compter des occurrences

Un dictionnaire sert de compteur par catégorie. Chaque mot devient une clé et sa quantité augmente à chaque rencontre.

```python
words = ["python", "code", "python", "test", "code", "python"]
counts = {}
for word in words:
    counts[word] = counts.get(word, 0) + 1

assert counts == {"python": 3, "code": 2, "test": 1}
print(counts)
```

`get(word, 0)` fournit zéro à la première occurrence. L’affectation conserve ensuite le nouveau nombre. Pour un besoin de comptage courant, `collections.Counter` propose aussi une structure spécialisée de la bibliothèque standard.

## Organiser plusieurs fiches

Une liste de dictionnaires convient à plusieurs personnes qui possèdent les mêmes champs. Chaque dictionnaire représente une fiche distincte.

```python
learners = [
    {"name": "Lina", "score": 14},
    {"name": "Sam", "score": 8},
]
passed = [record["name"] for record in learners if record["score"] >= 10]
assert passed == ["Lina"]
print(passed)
```

Deux personnes peuvent porter le même prénom tout en restant deux fiches dans la liste. Si vous utilisiez leur prénom comme clé d’un seul dictionnaire, une nouvelle affectation à ce prénom remplacerait l’entrée précédente.

## Choisir les clés et pratiquer

Une clé doit être hachable. Les chaînes et les entiers conviennent, ainsi qu’un tuple dont tous les éléments sont hachables. Une liste ne peut pas servir de clé. Le dictionnaire vide s’écrit `{}` et l’ensemble vide `set()`.

Créez un inventaire de trois produits. Ajoutez-en un, augmentez une quantité et affichez seulement les stocks inférieurs à `3`. Testez une clé absente et un dictionnaire vide. Poursuivez avec le [parcours des dictionnaires](/tutoriels/parcourir-dictionnaire-python/) et la [documentation de dict](https://docs.python.org/3.13/library/stdtypes.html#mapping-types-dict).
