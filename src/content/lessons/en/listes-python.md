---
title: "Python lists and accessing elements"
description: "Create Python lists, access their elements and use append, len, slices and enumerate. Understand index errors and practise with tested examples."
category: cours
label: "Lesson 05 · Lists"
minutes: 7
order: 5
published: 2026-12-09
updated: 2026-12-09
related: [fonctions-python, boucle-for-python, dictionnaires-python]
locale: en
translationKey: listes-python
---
A list groups items in a defined order. You can read, add, replace and remove items. Write a list using square brackets.

## Create a list and read an element

```python
langages = ["Python", "JavaScript", "Rust"]

print(langages[0])
print(langages[-1])
print(len(langages))
```

This prints `Python`, `Rust`, then `3`. The first index is `0`, `-1` reads the last item, and `len` returns the item count. Here, valid positive indices are `0`, `1` and `2`; `langages[3]` would raise `IndexError` because there is no fourth item.

## Add and change elements

```python
taches = ["installer Python", "lire la leçon"]
taches.append("écrire un programme")
taches[1] = "pratiquer les listes"

print(taches)
assert len(taches) == 3
```

`append` adds one item at the end, while `taches[1] = ...` replaces the second item. The list now contains three tasks. Write `taches.append(...)` on its own line: it modifies the list and returns `None`. Assigning `taches = taches.append(...)` would replace your variable with `None`.

## Extract part of the list

A slice separates its start and stop with a colon; the stop is excluded.

```python
notes = [12, 15, 9, 18]
premieres_notes = notes[0:2]

print(premieres_notes)
assert premieres_notes == [12, 15]
```

`notes[:2]` starts at the beginning, and `notes[2:]` continues to the end. Slicing creates a new list, but it is a shallow copy: mutable objects inside can still be shared.

## Iterate with a counter

`enumerate` provides a counter together with each item.

```python
etapes = ["Comprendre", "Essayer", "Construire"]

for numero, etape in enumerate(etapes, start=1):
    print(f"{numero}. {etape}")
```

The three steps are numbered from `1` to `3`, without a counter you have to update yourself.

## Try it yourself

Create a list of three names. Append a fourth and display only the first two. Check with `len` that the complete list still contains four items. The [data structures documentation](https://docs.python.org/3.13/tutorial/datastructures.html) describes list methods. Continue with [functions](/en/cours/fonctions-python/) to organise your operations.
