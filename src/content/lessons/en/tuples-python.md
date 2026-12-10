---
title: "Python tuples: creation, indexing and unpacking"
description: "Understand Python tuples with tested examples: empty and single-item tuples, indexing, unpacking, immutability, hashability and returning multiple values."
category: cours
label: "Lesson 07 · Tuples"
minutes: 9
order: 7
published: 2026-12-09
updated: 2026-12-09
related: [listes-python, python-reference-complete]
locale: en
translationKey: tuples-python
---
A tuple is an ordered sequence whose positions cannot be changed after creation. Use it to group related values, such as image dimensions or several measurement results.

## Create an empty or populated tuple

```python
vide = ()
dimensions = (1280, 720)
une_valeur = (1280,)

assert isinstance(vide, tuple)
assert len(dimensions) == 2
assert isinstance(une_valeur, tuple)
```

A single-item tuple needs the comma: `(1280)` is an integer in parentheses, while `(1280,)` is a tuple. You can also write `dimensions = 1280, 720`; parentheses often make the grouping clearer.

## Read elements and take a slice

```python
mesures = (12, 18, 25, 31)

assert mesures[0] == 12
assert mesures[-1] == 31
assert mesures[1:3] == (18, 25)
assert len(mesures) == 4
assert 25 in mesures
```

Indices start at zero, negative indices count from the end, and slicing excludes the stop. A slice produces a new tuple. `count` counts occurrences; `index` returns the first matching position and raises `ValueError` when absent.

## Understand immutability

Assigning to `mesures[0]` raises `TypeError`. Concatenating `mesures + (40,)` creates a new tuple, which you can associate with the name `mesures`. A tuple can still contain a mutable object:

```python
commande = ("carnet", ["bleu"])
commande[1].append("vert")

assert commande[1] == ["bleu", "vert"]
```

Its positions still reference the same objects, but the nested list changed. For use as a dictionary key, every tuple element must be hashable. Numbers work; a nested list does not.

## Unpack values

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

The number of names must match the number of items, unless a starred name collects the remaining items into a list. You can also swap values with `largeur, hauteur = hauteur, largeur`.

## Return multiple results

```python
def analyser(notes):
    if not notes:
        raise ValueError("Au moins une note est nécessaire")
    return min(notes), max(notes)

minimum, maximum = analyser([13, 8, 17])
assert (minimum, maximum) == (8, 17)
```

The expression after `return` constructs a tuple. The caller can keep it as one value or unpack it. When many values need meaningful field names, a class or named structure can make their purpose clearer.

## Convert between list and tuple

```python
initial = (2, 4)
modifiable = list(initial)
modifiable.append(6)
final = tuple(modifiable)

assert initial == (2, 4)
assert final == (2, 4, 6)
```

Conversion copies the outer structure shallowly. References to mutable nested objects can remain shared.

## Practise

See the [list-versus-tuple comparison](/en/tutoriels/liste-ou-tuple-python/). Write a function that receives `(1, 4)` and `(5, 9)` and returns their displacement `(4, 5)`. Test identical points too. Further reading: [Python Doctor's tuple page](https://python.doctor/page-apprendre-tuples-tuple-python) and the [official tuple documentation](https://docs.python.org/3.13/tutorial/datastructures.html#tuples-and-sequences).
