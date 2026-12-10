---
title: "Python list or tuple: which should you choose?"
description: "Compare Python lists and tuples through mutation, unpacking, shallow copies and dictionary keys. Choose a collection according to the operations your data needs."
category: tutoriels
label: "Tutorial · Choosing a collection"
minutes: 9
order: 12
published: 2026-12-09
updated: 2026-12-09
related: [tuples-python, listes-python]
locale: en
translationKey: liste-ou-tuple-python
---
Choose a **list** when you need to add, remove or replace items. Choose a **tuple** for related values whose positions should stay fixed, such as coordinates or measurement results. Both preserve order, allow duplicates and support indexing.

## Compare useful operations

| Need | List | Tuple |
| --- | --- | --- |
| Create | `[3, 8]` | `(3, 8)` |
| Read the first item | `valeurs[0]` | `valeurs[0]` |
| Replace an item | `valeurs[0] = 5` | Create a new tuple |
| Append | `valeurs.append(5)` | Build a new tuple |
| Unpack | `x, y = valeurs` | `x, y = valeurs` |
| Dictionary key | A list cannot be a key | Possible if every item is hashable |

Immutability applies to a tuple's positions. Objects stored there may themselves be mutable.

## A list for a changing collection

For a queue of lessons, add one and remove the one just completed.

```python
a_etudier = ["variables", "boucles"]
a_etudier.append("fonctions")
terminee = a_etudier.pop(0)

assert terminee == "variables"
assert a_etudier == ["boucles", "fonctions"]
```

`append` changes the list. `pop` changes it and returns the removed value. Copy first if you need to retain the original structure.

## A tuple for grouped values

A position's two coordinates belong together; unpacking names their roles.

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

The function returns a new tuple; `depart` stays unchanged. A named structure such as a dataclass can clarify a model with many components.

## Immutability and nested objects

A tuple can contain a list, and that list can still change.

```python
profil = ("Lina", ["variables"])
profil[1].append("boucles")

assert profil == ("Lina", ["variables", "boucles"])
```

The tuple references the same objects while the nested list's contents change. This also explains why a tuple containing a list cannot be a dictionary key.

## Use a pair as a key

Keys must be hashable. A pair of integers can identify a grid cell.

```python
cases = {(2, 4): "départ", (5, 7): "arrivée"}
assert cases[(2, 4)] == "départ"

cle = ("cours", ["python"])
try:
    hash(cle)
except TypeError:
    print("La clé contient un élément non hachable")
```

The elements' hashability matters as much as the outer container.

## Conversion and shallow copying

`tuple(liste)` builds a tuple from list elements; `list(tuple_existant)` builds a list. The elements themselves can remain shared.

```python
liste = [[1, 2], [3, 4]]
tuple_converti = tuple(liste)
liste[0].append(5)

assert tuple_converti[0] == [1, 2, 5]
assert tuple_converti[0] is liste[0]
```

Changing the outer container does not independently copy every nested object. A deep copy may be appropriate when your model requires independence and the objects support it.

## Choose for your program

Start with a list for a shopping list, task queue or growing data series. Tuples often suit coordinates, dimensions or several results returned together. Base the choice on operations and meaning. If measured performance becomes a constraint, test actual data before changing representation. See the [sequence documentation](https://docs.python.org/3.13/library/stdtypes.html#sequence-types-list-tuple-range), [lists](/en/cours/listes-python/) and [tuples](/en/cours/tuples-python/).
