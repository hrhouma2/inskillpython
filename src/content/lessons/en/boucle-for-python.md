---
title: "Python for loop: three exercises with explained solutions"
description: "Practise Python for loops with three progressive challenges: display names, calculate a total and count CSV quantities. Includes hints, solutions and tested code."
category: exercices
label: "Exercises · For loop"
minutes: 15
order: 9
published: 2026-12-09
updated: 2026-12-09
related: [boucles-python, lire-csv-point-virgule-python]
locale: en
translationKey: boucle-for-python
---
These exercises use the Python 3 standard library. Create a `.py` file and try before opening the solution. Review [loops](/en/cours/boucles-python/) if needed.

## Exercise 1 — display each name

Given `["Lina", "Sam", "Noé"]`, print one name per line in the same order. Expect three lines.

<details><summary>Hint</summary>

Start with `for prenom in prenoms`. Put a printing statement inside its indented block.

</details>

<details><summary>See the explained solution</summary>

```python
prenoms = ["Lina", "Sam", "Noé"]

for prenom in prenoms:
    print(prenom)
```

`prenom` receives the next item on each iteration. `print` is inside the loop so it runs three times.

</details>

## Exercise 2 — calculate a total

Use a loop to sum `ventes = [12, 8, 15, 5]` and display the result once. Expect `40`.

<details><summary>Hint</summary>

Create `total = 0` before the loop, add each sale, then print after the loop.

</details>

<details><summary>See the explained solution</summary>

```python
ventes = [12, 8, 15, 5]
total = 0

for vente in ventes:
    total += vente

print(total)
assert total == 40
```

The total becomes `12`, `20`, `35`, then `40`. Initialising it inside the loop would reset it each time and retain only the last sale. An empty list must leave the total at zero.

</details>

## Exercise 3 — count units in a CSV

The sales file contains two notebooks and three pens. Calculate the total quantity: `5`. The standalone solution uses an in-memory file. You can also [download the CSV](/exemples/ventes.csv) and follow the [file-reading tutorial](/en/tutoriels/lire-csv-point-virgule-python/).

<details><summary>Hint</summary>

Use `csv.DictReader` with `delimiter=";"`. Convert `quantite` using `int` before accumulating it.

</details>

<details><summary>See the explained solution</summary>

```python
import csv
from io import StringIO

donnees = "produit;quantite;prix_unitaire\ncarnet;2;4.50\nstylo;3;1.20\n"
lecteur = csv.DictReader(StringIO(donnees), delimiter=";")
unites = 0

for ligne in lecteur:
    unites += int(ligne["quantite"])

print(unites)
assert unites == 5
```

Each row becomes a dictionary, and `quantite` is text until converted. Two data rows represent five units: counting rows is different from summing quantities.

</details>

## Check your understanding

Add a third row with quantity `4`; expect `9`. Try zero too. Write a [function](/en/cours/fonctions-python/) that sums a list of quantities, and test an empty list and a single item.
