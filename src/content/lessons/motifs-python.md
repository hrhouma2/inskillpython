---
title: Motifs Python — 40 exercices de boucles corrigés
description: Entraînez-vous avec 40 motifs Python. Triangles, pyramides, losanges, nombres et lettres avec résultats attendus, algorithmes et corrigés testés.
category: exercices
label: Atelier · Boucles imbriquées
minutes: 70
order: 21
published: 2026-12-09
updated: 2026-12-09
related: [boucles-python, python-reference-complete]
---
Cet atelier vous apprend à construire des motifs ligne par ligne. Une boucle choisit la ligne et une deuxième logique choisit les caractères. Essayez d’abord de prévoir le résultat, puis ouvrez le corrigé. Les exemples utilisent une hauteur courte pour garder chaque résultat lisible.

La [collection de motifs de PYnative](https://pynative.com/print-pattern-python-examples/) a servi de repère pour les familles de formes. Cette page propose ses propres algorithmes et variantes. Vous retrouverez les notions de `range`, de chaînes et de compréhensions dans la [grande fiche Python](/guides/python-reference-complete/).

## Comment résoudre un motif

Repérez la hauteur, la largeur de chaque ligne et le nombre d’espaces à gauche. Dessinez une grille sur papier si nécessaire. Écrivez la règle d’une seule ligne avant de l’insérer dans une boucle.

Dans ces corrigés, `lignes` contient les lignes du dessin. L’expression `"\n".join(lignes)` les assemble pour l’affichage. Cette séparation vous permet de tester le dessin comme une donnée. Pour un motif numérique, `" ".join(...)` sépare les valeurs. Pour un motif graphique, des espaces peuvent faire partie de la forme.

## Triangle croissant

La largeur augmente d'un caractère à chaque ligne.

```text
#
##
###
####
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Triangle décroissant

Parcourez les largeurs dans l'ordre inverse.

```text
####
###
##
#
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Triangle aligné à droite

Le préfixe d'espaces compense les caractères absents.

```text
   #
  ##
 ###
####
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Triangle inversé à droite

Conservez le bord droit tout en réduisant la largeur.

```text
####
 ###
  ##
   #
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Pyramide centrée

Une largeur impaire maintient un axe central.

```text
   #
  ###
 #####
#######
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Pyramide inversée

Réutilisez les mêmes largeurs en descendant les niveaux.

```text
#######
 #####
  ###
   #
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Losange plein

La distance au centre détermine la largeur de chaque ligne.

```text
   #
  ###
 #####
#######
 #####
  ###
   #
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Losange ajouré

Placez un caractère sur les deux bords de chaque ligne.

```text
   #
  # #
 #   #
#     #
 #   #
  # #
   #
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Sablier

La largeur diminue jusqu'au centre puis augmente.

```text
#######
 #####
  ###
   #
  ###
 #####
#######
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Deux triangles juxtaposés

Construisez deux groupes identiques séparés par des espaces.

```text
#        #
##      ##
###    ###
####  ####
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Aile symétrique

Faites monter puis descendre la longueur d'une demi-forme.

```text
#
##
###
####
###
##
#
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Aile symétrique à droite

Combinez la variation de longueur avec un alignement à droite.

```text
   #
  ##
 ###
####
 ###
  ##
   #
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Carré plein

Les deux boucles parcourent une grille de dimensions constantes.

```text
####
####
####
####
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Cadre carré

Seules les cellules situées sur le bord reçoivent un caractère.

```text
####
#  #
#  #
####
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Damier

La parité de la somme des coordonnées alterne les caractères.

```text
#.#.#.
.#.#.#
#.#.#.
.#.#.#
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Diagonales croisées

Testez une diagonale principale et une diagonale opposée.

```text
#   #
 # # 
  #  
 # # 
#   #
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Triangle de numéros répétés

Le numéro du niveau détermine la valeur et la longueur.

```text
1
2 2
3 3 3
4 4 4 4
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Triangle de suites croissantes

Chaque ligne redémarre à un puis s'arrête plus loin.

```text
1
1 2
1 2 3
1 2 3 4
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Suites croissantes inversées

La borne de fin diminue à chaque ligne.

```text
1 2 3 4
1 2 3
1 2
1
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Valeur fixe et largeur décroissante

Un seul chiffre se répète un nombre variable de fois.

```text
7 7 7 7
7 7 7
7 7
7
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Valeur croissante et largeur décroissante

La valeur de la ligne augmente pendant que la largeur diminue.

```text
1 1 1 1
2 2 2
3 3
4
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Valeur et largeur décroissantes

La valeur affichée correspond à la largeur restante.

```text
4 4 4 4
3 3 3
2 2
1
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Nombres impairs avec while

Un compteur pilote la hauteur et une formule produit les impairs.

```text
1
3 3
5 5 5
7 7 7 7
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Nombres pairs

Multipliez le numéro de ligne par deux.

```text
2
4 4
6 6 6
8 8 8 8
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Suites descendantes

Chaque ligne commence à son numéro puis revient vers un.

```text
1
2 1
3 2 1
4 3 2 1
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Compte à rebours tronqué

Le premier nombre est fixe et le nombre d'éléments diminue.

```text
9 8 7 6
9 8 7
9 8
9
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Triangle de Floyd

Le compteur continue d'une ligne à la suivante.

```text
1
2 3
4 5 6
7 8 9 10
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Triangle de Pascal

Les coefficients binomiaux construisent chaque niveau.

```text
1
1 1
1 2 1
1 3 3 1
1 4 6 4 1
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Carré de nombres

Le même parcours de colonnes se répète pour chaque ligne.

```text
1 2 3 4
1 2 3 4
1 2 3 4
1 2 3 4
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Table de multiplication

La cellule contient le produit de ses coordonnées.

```text
1 2 3 4
2 4 6 8
3 6 9 12
4 8 12 16
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Pyramide de multiples

La ligne limite le nombre de produits calculés.

```text
1
2 4
3 6 9
4 8 12 16
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Puissances successives

Le numéro de colonne devient un exposant.

```text
1
1 2
1 2 4
1 2 4 8
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Miroir de nombres

Une suite monte vers le centre puis redescend.

```text
1
1 2 1
1 2 3 2 1
1 2 3 4 3 2 1
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Triangle de lettres

La position alphabétique se transforme en caractère.

```text
A
A B
A B C
A B C D
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Lettre répétée

La lettre dépend de la ligne et se répète selon sa largeur.

```text
A
B B
C C C
D D D D
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Préfixes d'un mot

Une tranche croissante révèle progressivement le mot.

```text
C
CO
COD
CODE
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Pyramide alphabétique centrée

Centrez une suite de lettres de longueur impaire.

```text
   A
  ABC
 ABCDE
ABCDEFG
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Grille pseudo-aléatoire reproductible

Une graine locale fixe le scénario de tirage.

```text
2 6 6 4
7 3 7 8
2 8 8 3
0 0 5 9
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Triangle mixte

Alternez un nombre et un symbole selon la colonne.

```text
1
1 #
1 # 3
1 # 3 #
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Double aile numérique

Deux groupes numériques encadrent un espace central.

```text
1        1
12      21
123    321
1234  4321
```

<details><summary>Voir le corrigé expliqué</summary>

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

Modifiez la hauteur ou la valeur répétée, puis vérifiez votre nouvelle prédiction.

</details>

## Passer du dessin au programme

Choisissez trois motifs et transformez chaque construction en fonction. La fonction recevra une hauteur et renverra une liste de chaînes. Définissez son comportement pour une hauteur de zéro et une hauteur négative. Vérifiez ensuite quelques lignes précises avec `assert`.

Un triangle de hauteur quatre doit comporter quatre lignes. Pour une pyramide pleine de hauteur quatre, la dernière ligne possède sept symboles. Pour le losange présenté ici, les largeurs suivent une symétrie autour de la quatrième ligne. Ces propriétés vous permettent de tester une forme sans comparer chaque caractère à la main.

Poursuivez avec les [exercices sur la boucle for](/exercices/boucle-for-python/) ou revenez à la [fiche de référence](/guides/python-reference-complete/).
