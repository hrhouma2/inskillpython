---
title: "Python for and while loops"
description: "Understand for and while loops in Python. Iterate through a list, use range and calculate a total with explained examples and practice challenges."
category: cours
label: "Lesson 04 · Loops"
minutes: 8
order: 4
published: 2026-12-09
updated: 2026-12-09
related: [boucle-for-python, listes-python, exercices-python-debutant]
locale: en
translationKey: boucles-python
---
A loop repeats a block of instructions. `for` visits items in an iterable such as a list; `while` repeats while a condition remains true.

## Iterate through a list with for

```python
prenoms = ["Lina", "Sam", "Noé"]

for prenom in prenoms:
    print(f"Bonjour {prenom}")
```

Python assigns each item to `prenom` in turn. The indented block runs three times, printing `Bonjour Lina`, `Bonjour Sam` and `Bonjour Noé` on separate lines. The name `prenom` is descriptive but can be replaced by another valid name. `in` connects it to the collection being visited.

## Repeat with range

`range` provides integers and excludes its stop value.

```python
for nombre in range(1, 4):
    print(nombre)
```

This prints `1`, `2`, `3`. `range(3)` would provide `0`, `1`, `2`. A third argument sets the step: `range(0, 10, 2)` gives `0`, `2`, `4`, `6`, `8`.

## Calculate a total

An accumulator stores a result that changes on each iteration. Initialise it before the loop.

```python
ventes = [12, 8, 15, 5]
total = 0

for vente in ventes:
    total += vente

print(total)
assert total == 40
```

The result is `40`. `total += vente` adds the current sale. The `print` after the loop displays the final total once, and `assert` checks it. In everyday code, `sum(ventes)` can calculate the sum directly; writing the accumulator helps explain the process.

## Repeat while a condition is true

```python
compteur = 3

while compteur > 0:
    print(compteur)
    compteur -= 1

print("Départ !")
```

The output is `3`, `2`, `1`, then `Départ !`. The counter decreases until it reaches zero and the condition becomes false. Make sure a `while` loop can terminate. If the counter never changes, this loop runs forever; `Ctrl+C` usually interrupts a program in a terminal.

## Practise with three challenges

Try the [solved for-loop exercises](/en/exercices/boucle-for-python/). The [official for and range documentation](https://docs.python.org/3.13/tutorial/controlflow.html#for-statements) provides more detail. Next, learn to [work with lists](/en/cours/listes-python/).
