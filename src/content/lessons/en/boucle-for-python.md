---
title: "Python for loop: three exercises with explained solutions"
description: "Practise Python for loops with three progressive challenges: display names, calculate a total and count CSV quantities. Includes hints, solutions and tested code."
category: exercices
label: "Exercises · For loop"
minutes: 20
order: 9
published: 2026-12-09
updated: 2026-12-26
related: [boucles-python, lire-csv-point-virgule-python]
locale: en
translationKey: boucle-for-python
---
These exercises use the Python 3 standard library. Create a `.py` file and try before opening the solution. Review [loops](/en/cours/boucles-python/) if needed.

## Exercise 1 — display each name

Four registrations arrive for a workshop. Print one numbered badge per nonblank name. Keep duplicate names in order. Which number does Jo get?

`[" Ana ", "  ", "Jo", "Ana"]`

<details><summary>Hint</summary>

Call `strip()` before deciding whether to increment the counter.

</details>

<details><summary>See the explained solution</summary>

```python
prenoms = [" Ana ", "  ", "Jo", "Ana"]
numero = 0
for brut in prenoms:
    prenom = brut.strip()
    if prenom:
        numero += 1
        print(numero, prenom)
```

```text
1 Ana
2 Jo
3 Ana
```

Jo gets badge 2. The second field contains only spaces. If Jo gets 3, you are counting rows instead of badges. Both people named Ana need a badge.

</details>

## Exercise 2 — calculate a total

A till records the four sales from the home page. A customer then gets a refund of 8. Calculate the balance before and after the refund. What happens on a day with no transactions?

`[12, 8, 15, 5]`

<details><summary>Hint</summary>

Write a [function](/en/cours/fonctions-python/) that starts at zero on every call. Record refunds as negative amounts and keep the original sales list for comparison.

</details>

<details><summary>See the explained solution</summary>

```python
def solde(mouvements):
    total = 0
    for montant in mouvements:
        total += montant
    return total


ventes = [12, 8, 15, 5]
print(solde(ventes))
print(solde(ventes + [-8]))
assert solde(ventes) == 40
assert solde(ventes + [-8]) == 32
assert solde([]) == 0
assert solde([-8]) == -8
```

```text
40
32
```

Trace the balance through `12 → 20 → 35 → 40 → 32`. A final −8 suggests that you reset the total inside the loop. A final 48 points to a sign error. A quiet day and a refund on its own have separate tests.

</details>

## Exercise 3 — count units in a CSV

The till shows two sale lines. Should the team pack two items or five? Unzip the download and keep [ventes.csv](/exemples/ventes.csv) next to `exemple-03.py`. Count units regardless of price.

<details><summary>Hint</summary>

Check the delimiter in the [CSV tutorial](/en/tutoriels/lire-csv-point-virgule-python/). Convert each `quantite` to an integer before adding it.

</details>

<details><summary>See the explained solution</summary>

```python
import csv
from pathlib import Path


def compter(lignes):
    unites = 0
    for ligne in csv.DictReader(lignes, delimiter=";"):
        unites += int(ligne["quantite"])
    return unites


test = ["produit;quantite", "A;2", "B;3"]
assert compter(test) == 5
assert compter(test + ["C;4"]) == 9
assert compter(test + ["C;0"]) == 5

chemin = Path(__file__).with_name("ventes.csv")
with chemin.open(encoding="utf-8-sig", newline="") as fichier:
    print(compter(fichier))
```

```text
5
```

Two notebooks and three pens make five items. Assertions use separate sample rows. The final call reads the actual file, so editing your copy leaves the reference tests intact.

</details>

## Check your understanding

Append the line below to the CSV, save and run again. Expect 9. Change 4 to 0. The count returns to 5 even though the file still has three sales rows.

`gomme;4;0.80`

If you see 5 on the first attempt, add `print(chemin)` just after defining `chemin` to check which file you edited. A `KeyError` for `quantite` is a reason to check the header and delimiter.
