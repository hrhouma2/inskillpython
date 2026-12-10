---
title: "Python patterns: 40 solved loop exercises"
description: "Practise Python with 40 patterns: triangles, pyramids, diamonds, numbers and letters, with expected output, algorithms and tested solutions."
category: exercices
label: "Workshop · Nested loops"
minutes: 70
order: 21
published: 2026-12-09
updated: 2026-12-09
related: [boucles-python, python-reference-complete]
locale: en
translationKey: motifs-python
---
Build patterns one row at a time. A loop selects the row and another rule chooses its characters. Predict the output before opening the solution. Short heights keep the results easy to inspect.

The [PYnative pattern collection](https://pynative.com/print-pattern-python-examples/) informed the shape families; these algorithms and variants were written for this site. Review range, strings and comprehensions in the [complete reference](/en/guides/python-reference-complete/).

## How to solve a pattern

Identify the height, each row's width and the spaces on its left. Draw a grid if useful. Define one row before putting its rule into a loop.

The solutions store rows in `lignes` and join them with `"\n".join(lignes)`. This separates the drawing data from its display so you can test it. Numeric rows use spaces between values; graphical rows may need spaces as part of the shape. Shared code and algorithm blocks preserve their original identifiers and comments.

## Growing triangle

The width increases by one character on every row.

```text
#
##
###
####
```

<details><summary>See the explained solution</summary>

```python
lignes = []
for largeur in range(1, 5):
    lignes.append("#" * largeur)

print("\n".join(lignes))
```
```text
#
##
###
####
```

Change the height or repeated value, then check your new prediction.

</details>

## Shrinking triangle

Visit the widths in reverse order.

```text
####
###
##
#
```

<details><summary>See the explained solution</summary>

```python
lignes = []
for largeur in range(4, 0, -1):
    lignes.append("#" * largeur)

print("\n".join(lignes))
```
```text
####
###
##
#
```

Change the height or repeated value, then check your new prediction.

</details>

## Right-aligned triangle

Leading spaces compensate for the missing characters.

```text
   #
  ##
 ###
####
```

<details><summary>See the explained solution</summary>

```python
lignes = []
for largeur in range(1, 5):
    lignes.append(" " * (4 - largeur) + "#" * largeur)

print("\n".join(lignes))
```
```text
   #
  ##
 ###
####
```

Change the height or repeated value, then check your new prediction.

</details>

## Inverted right-aligned triangle

Keep the right edge fixed while reducing the width.

```text
####
 ###
  ##
   #
```

<details><summary>See the explained solution</summary>

```python
lignes = []
for largeur in range(4, 0, -1):
    lignes.append(" " * (4 - largeur) + "#" * largeur)

print("\n".join(lignes))
```
```text
####
 ###
  ##
   #
```

Change the height or repeated value, then check your new prediction.

</details>

## Centred pyramid

Odd widths maintain a central axis.

```text
   #
  ###
 #####
#######
```

<details><summary>See the explained solution</summary>

```python
lignes = []
for niveau in range(4):
    espaces = 3 - niveau
    symboles = 2 * niveau + 1
    lignes.append(" " * espaces + "#" * symboles)

print("\n".join(lignes))
```
```text
   #
  ###
 #####
#######
```

Change the height or repeated value, then check your new prediction.

</details>

## Inverted pyramid

Reuse the same widths in descending order.

```text
#######
 #####
  ###
   #
```

<details><summary>See the explained solution</summary>

```python
lignes = []
for niveau in range(3, -1, -1):
    lignes.append(" " * (3 - niveau) + "#" * (2 * niveau + 1))

print("\n".join(lignes))
```
```text
#######
 #####
  ###
   #
```

Change the height or repeated value, then check your new prediction.

</details>

## Solid diamond

Distance from the centre determines each row's width.

```text
   #
  ###
 #####
#######
 #####
  ###
   #
```

<details><summary>See the explained solution</summary>

```python
lignes = []
for position in range(7):
    niveau = 3 - abs(3 - position)
    lignes.append(" " * (3 - niveau) + "#" * (2 * niveau + 1))

print("\n".join(lignes))
```
```text
   #
  ###
 #####
#######
 #####
  ###
   #
```

Change the height or repeated value, then check your new prediction.

</details>

## Hollow diamond

Place a character on both edges of each row.

```text
   #
  # #
 #   #
#     #
 #   #
  # #
   #
```

<details><summary>See the explained solution</summary>

```python
lignes = []
for position in range(7):
    niveau = 3 - abs(3 - position)
    bord = "#" if niveau == 0 else "#" + " " * (2 * niveau - 1) + "#"
    lignes.append(" " * (3 - niveau) + bord)

print("\n".join(lignes))
```
```text
   #
  # #
 #   #
#     #
 #   #
  # #
   #
```

Change the height or repeated value, then check your new prediction.

</details>

## Hourglass

Width decreases towards the centre, then increases.

```text
#######
 #####
  ###
   #
  ###
 #####
#######
```

<details><summary>See the explained solution</summary>

```python
lignes = []
for position in range(7):
    distance = abs(3 - position)
    lignes.append(" " * (3 - distance) + "#" * (2 * distance + 1))

print("\n".join(lignes))
```
```text
#######
 #####
  ###
   #
  ###
 #####
#######
```

Change the height or repeated value, then check your new prediction.

</details>

## Two adjacent triangles

Build two equal groups separated by spaces.

```text
#        #
##      ##
###    ###
####  ####
```

<details><summary>See the explained solution</summary>

```python
lignes = []
for largeur in range(1, 5):
    groupe = "#" * largeur
    lignes.append(groupe + " " * (2 * (4 - largeur) + 2) + groupe)

print("\n".join(lignes))
```
```text
#        #
##      ##
###    ###
####  ####
```

Change the height or repeated value, then check your new prediction.

</details>

## Symmetric wing

Increase and then decrease the half-shape's length.

```text
#
##
###
####
###
##
#
```

<details><summary>See the explained solution</summary>

```python
lignes = []
for position in range(7):
    largeur = 4 - abs(3 - position)
    lignes.append("#" * largeur)

print("\n".join(lignes))
```
```text
#
##
###
####
###
##
#
```

Change the height or repeated value, then check your new prediction.

</details>

## Right-aligned symmetric wing

Combine changing lengths with right alignment.

```text
   #
  ##
 ###
####
 ###
  ##
   #
```

<details><summary>See the explained solution</summary>

```python
lignes = []
for position in range(7):
    largeur = 4 - abs(3 - position)
    lignes.append(" " * (4 - largeur) + "#" * largeur)

print("\n".join(lignes))
```
```text
   #
  ##
 ###
####
 ###
  ##
   #
```

Change the height or repeated value, then check your new prediction.

</details>

## Solid square

Both loops visit a grid of constant dimensions.

```text
####
####
####
####
```

<details><summary>See the explained solution</summary>

```python
lignes = []
for ligne in range(4):
    caracteres = []
    for colonne in range(4):
        caracteres.append("#")
    lignes.append("".join(caracteres))

print("\n".join(lignes))
```
```text
####
####
####
####
```

Change the height or repeated value, then check your new prediction.

</details>

## Square frame

Only border cells receive a character.

```text
####
#  #
#  #
####
```

<details><summary>See the explained solution</summary>

```python
lignes = []
for ligne in range(4):
    caracteres = []
    for colonne in range(4):
        est_bord = ligne in (0, 3) or colonne in (0, 3)
        caracteres.append("#" if est_bord else " ")
    lignes.append("".join(caracteres))

print("\n".join(lignes))
```
```text
####
#  #
#  #
####
```

Change the height or repeated value, then check your new prediction.

</details>

## Checkerboard

The parity of the coordinate sum alternates the characters.

```text
#.#.#.
.#.#.#
#.#.#.
.#.#.#
```

<details><summary>See the explained solution</summary>

```python
lignes = []
for ligne in range(4):
    caracteres = []
    for colonne in range(6):
        caracteres.append("#" if (ligne + colonne) % 2 == 0 else ".")
    lignes.append("".join(caracteres))

print("\n".join(lignes))
```
```text
#.#.#.
.#.#.#
#.#.#.
.#.#.#
```

Change the height or repeated value, then check your new prediction.

</details>

## Crossed diagonals

Test the main diagonal and the opposite diagonal.

```text
#   #
 # # 
  #  
 # # 
#   #
```

<details><summary>See the explained solution</summary>

```python
lignes = []
for ligne in range(5):
    caracteres = []
    for colonne in range(5):
        est_diagonale = colonne == ligne or colonne == 4 - ligne
        caracteres.append("#" if est_diagonale else " ")
    lignes.append("".join(caracteres))

print("\n".join(lignes))
```
```text
#   #
 # # 
  #  
 # # 
#   #
```

Change the height or repeated value, then check your new prediction.

</details>

## Repeated row numbers

The row number controls both the value and length.

```text
1
2 2
3 3 3
4 4 4 4
```

<details><summary>See the explained solution</summary>

```python
lignes = []
for niveau in range(1, 5):
    lignes.append(" ".join([str(niveau)] * niveau))

print("\n".join(lignes))
```
```text
1
2 2
3 3 3
4 4 4 4
```

Change the height or repeated value, then check your new prediction.

</details>

## Triangle of increasing sequences

Each row starts at one and stops further along.

```text
1
1 2
1 2 3
1 2 3 4
```

<details><summary>See the explained solution</summary>

```python
lignes = []
for niveau in range(1, 5):
    nombres = [str(nombre) for nombre in range(1, niveau + 1)]
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
1
1 2
1 2 3
1 2 3 4
```

Change the height or repeated value, then check your new prediction.

</details>

## Inverted increasing sequences

The stop decreases on each row.

```text
1 2 3 4
1 2 3
1 2
1
```

<details><summary>See the explained solution</summary>

```python
lignes = []
for largeur in range(4, 0, -1):
    nombres = [str(nombre) for nombre in range(1, largeur + 1)]
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
1 2 3 4
1 2 3
1 2
1
```

Change the height or repeated value, then check your new prediction.

</details>

## Fixed value with shrinking width

Repeat one digit a changing number of times.

```text
7 7 7 7
7 7 7
7 7
7
```

<details><summary>See the explained solution</summary>

```python
lignes = []
for largeur in range(4, 0, -1):
    lignes.append(" ".join(["7"] * largeur))

print("\n".join(lignes))
```
```text
7 7 7 7
7 7 7
7 7
7
```

Change the height or repeated value, then check your new prediction.

</details>

## Increasing value with shrinking width

The row value grows while the width decreases.

```text
1 1 1 1
2 2 2
3 3
4
```

<details><summary>See the explained solution</summary>

```python
lignes = []
for niveau in range(1, 5):
    lignes.append(" ".join([str(niveau)] * (5 - niveau)))

print("\n".join(lignes))
```
```text
1 1 1 1
2 2 2
3 3
4
```

Change the height or repeated value, then check your new prediction.

</details>

## Decreasing value and width

The displayed value matches the remaining width.

```text
4 4 4 4
3 3 3
2 2
1
```

<details><summary>See the explained solution</summary>

```python
lignes = []
for largeur in range(4, 0, -1):
    lignes.append(" ".join([str(largeur)] * largeur))

print("\n".join(lignes))
```
```text
4 4 4 4
3 3 3
2 2
1
```

Change the height or repeated value, then check your new prediction.

</details>

## Odd numbers with while

A counter controls the height and a formula generates odd numbers.

```text
1
3 3
5 5 5
7 7 7 7
```

<details><summary>See the explained solution</summary>

```python
lignes = []
niveau = 1
while niveau <= 4:
    impair = 2 * niveau - 1
    lignes.append(" ".join([str(impair)] * niveau))
    niveau += 1

print("\n".join(lignes))
```
```text
1
3 3
5 5 5
7 7 7 7
```

Change the height or repeated value, then check your new prediction.

</details>

## Even numbers

Multiply the row number by two.

```text
2
4 4
6 6 6
8 8 8 8
```

<details><summary>See the explained solution</summary>

```python
lignes = []
for niveau in range(1, 5):
    lignes.append(" ".join([str(2 * niveau)] * niveau))

print("\n".join(lignes))
```
```text
2
4 4
6 6 6
8 8 8 8
```

Change the height or repeated value, then check your new prediction.

</details>

## Descending sequences

Each row starts at its own number and counts down to one.

```text
1
2 1
3 2 1
4 3 2 1
```

<details><summary>See the explained solution</summary>

```python
lignes = []
for niveau in range(1, 5):
    nombres = [str(nombre) for nombre in range(niveau, 0, -1)]
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
1
2 1
3 2 1
4 3 2 1
```

Change the height or repeated value, then check your new prediction.

</details>

## Truncated countdown

The first number stays fixed while the item count shrinks.

```text
9 8 7 6
9 8 7
9 8
9
```

<details><summary>See the explained solution</summary>

```python
lignes = []
for largeur in range(4, 0, -1):
    nombres = [str(9 - decalage) for decalage in range(largeur)]
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
9 8 7 6
9 8 7
9 8
9
```

Change the height or repeated value, then check your new prediction.

</details>

## Floyd's triangle

The counter continues from one row to the next.

```text
1
2 3
4 5 6
7 8 9 10
```

<details><summary>See the explained solution</summary>

```python
lignes = []
valeur = 1
for largeur in range(1, 5):
    nombres = []
    for colonne in range(largeur):
        nombres.append(str(valeur))
        valeur += 1
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
1
2 3
4 5 6
7 8 9 10
```

Change the height or repeated value, then check your new prediction.

</details>

## Pascal's triangle

Binomial coefficients construct each level.

```text
1
1 1
1 2 1
1 3 3 1
1 4 6 4 1
```

<details><summary>See the explained solution</summary>

```python
from math import comb

lignes = []
for niveau in range(5):
    nombres = [str(comb(niveau, colonne)) for colonne in range(niveau + 1)]
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
1
1 1
1 2 1
1 3 3 1
1 4 6 4 1
```

Change the height or repeated value, then check your new prediction.

</details>

## Number square

Repeat the same column sequence on each row.

```text
1 2 3 4
1 2 3 4
1 2 3 4
1 2 3 4
```

<details><summary>See the explained solution</summary>

```python
lignes = []
for ligne in range(4):
    lignes.append(" ".join(str(nombre) for nombre in range(1, 5)))

print("\n".join(lignes))
```
```text
1 2 3 4
1 2 3 4
1 2 3 4
1 2 3 4
```

Change the height or repeated value, then check your new prediction.

</details>

## Multiplication table

Each cell contains the product of its coordinates.

```text
1 2 3 4
2 4 6 8
3 6 9 12
4 8 12 16
```

<details><summary>See the explained solution</summary>

```python
lignes = []
for facteur in range(1, 5):
    produits = [str(facteur * colonne) for colonne in range(1, 5)]
    lignes.append(" ".join(produits))

print("\n".join(lignes))
```
```text
1 2 3 4
2 4 6 8
3 6 9 12
4 8 12 16
```

Change the height or repeated value, then check your new prediction.

</details>

## Pyramid of multiples

The row limits how many products are calculated.

```text
1
2 4
3 6 9
4 8 12 16
```

<details><summary>See the explained solution</summary>

```python
lignes = []
for facteur in range(1, 5):
    produits = [str(facteur * colonne) for colonne in range(1, facteur + 1)]
    lignes.append(" ".join(produits))

print("\n".join(lignes))
```
```text
1
2 4
3 6 9
4 8 12 16
```

Change the height or repeated value, then check your new prediction.

</details>

## Successive powers

The column number becomes an exponent.

```text
1
1 2
1 2 4
1 2 4 8
```

<details><summary>See the explained solution</summary>

```python
lignes = []
for largeur in range(1, 5):
    puissances = [str(2 ** exposant) for exposant in range(largeur)]
    lignes.append(" ".join(puissances))

print("\n".join(lignes))
```
```text
1
1 2
1 2 4
1 2 4 8
```

Change the height or repeated value, then check your new prediction.

</details>

## Mirrored numbers

A sequence increases towards the centre, then decreases.

```text
1
1 2 1
1 2 3 2 1
1 2 3 4 3 2 1
```

<details><summary>See the explained solution</summary>

```python
lignes = []
for sommet in range(1, 5):
    nombres = list(range(1, sommet + 1)) + list(range(sommet - 1, 0, -1))
    lignes.append(" ".join(str(nombre) for nombre in nombres))

print("\n".join(lignes))
```
```text
1
1 2 1
1 2 3 2 1
1 2 3 4 3 2 1
```

Change the height or repeated value, then check your new prediction.

</details>

## Letter triangle

Convert an alphabetical position into a character.

```text
A
A B
A B C
A B C D
```

<details><summary>See the explained solution</summary>

```python
lignes = []
for largeur in range(1, 5):
    lettres = [chr(ord("A") + position) for position in range(largeur)]
    lignes.append(" ".join(lettres))

print("\n".join(lignes))
```
```text
A
A B
A B C
A B C D
```

Change the height or repeated value, then check your new prediction.

</details>

## Repeated letter

The row chooses the letter and its width chooses the repetition count.

```text
A
B B
C C C
D D D D
```

<details><summary>See the explained solution</summary>

```python
lignes = []
for niveau in range(4):
    lettre = chr(ord("A") + niveau)
    lignes.append(" ".join([lettre] * (niveau + 1)))

print("\n".join(lignes))
```
```text
A
B B
C C C
D D D D
```

Change the height or repeated value, then check your new prediction.

</details>

## Word prefixes

A growing slice gradually reveals the word.

```text
C
CO
COD
CODE
```

<details><summary>See the explained solution</summary>

```python
lignes = []
mot = "CODE"
for fin in range(1, len(mot) + 1):
    lignes.append(mot[:fin])

print("\n".join(lignes))
```
```text
C
CO
COD
CODE
```

Change the height or repeated value, then check your new prediction.

</details>

## Centred alphabet pyramid

Centre a letter sequence with an odd length.

```text
   A
  ABC
 ABCDE
ABCDEFG
```

<details><summary>See the explained solution</summary>

```python
lignes = []
for niveau in range(4):
    lettres = "".join(chr(ord("A") + position) for position in range(2 * niveau + 1))
    lignes.append(" " * (3 - niveau) + lettres)

print("\n".join(lignes))
```
```text
   A
  ABC
 ABCDE
ABCDEFG
```

Change the height or repeated value, then check your new prediction.

</details>

## Reproducible pseudorandom grid

A local seed fixes the sequence of random choices.

```text
2 6 6 4
7 3 7 8
2 8 8 3
0 0 5 9
```

<details><summary>See the explained solution</summary>

```python
import random

generateur = random.Random(21)
lignes = []
for ligne in range(4):
    nombres = [str(generateur.randrange(10)) for colonne in range(4)]
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
2 6 6 4
7 3 7 8
2 8 8 3
0 0 5 9
```

Change the height or repeated value, then check your new prediction.

</details>

## Mixed triangle

Alternate a number and a symbol according to the column.

```text
1
1 #
1 # 3
1 # 3 #
```

<details><summary>See the explained solution</summary>

```python
lignes = []
for largeur in range(1, 5):
    valeurs = []
    for colonne in range(1, largeur + 1):
        valeurs.append(str(colonne) if colonne % 2 else "#")
    lignes.append(" ".join(valeurs))

print("\n".join(lignes))
```
```text
1
1 #
1 # 3
1 # 3 #
```

Change the height or repeated value, then check your new prediction.

</details>

## Double numeric wing

Two numeric groups frame a central space.

```text
1        1
12      21
123    321
1234  4321
```

<details><summary>See the explained solution</summary>

```python
lignes = []
for largeur in range(1, 5):
    groupe = "".join(str(nombre) for nombre in range(1, largeur + 1))
    lignes.append(groupe + " " * (2 * (4 - largeur) + 2) + groupe[::-1])

print("\n".join(lignes))
```
```text
1        1
12      21
123    321
1234  4321
```

Change the height or repeated value, then check your new prediction.

</details>

## From a drawing to a program

Turn three patterns into functions receiving a height and returning a list of strings. Decide what zero and negative heights mean, then check selected rows with assert.

A height-four triangle has four rows. A solid height-four pyramid ends with seven symbols. The diamond's widths are symmetric around its central row. These properties help test shapes without comparing every character manually.

Continue with [for-loop exercises](/en/exercices/boucle-for-python/) or the [Python reference](/en/guides/python-reference-complete/).
