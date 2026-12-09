---
title: Boucle for Python — trois exercices corrigés
description: Pratiquez la boucle for en Python avec trois exercices progressifs. Affichez une liste, calculez un total et parcourez un CSV avec indices et corrigés.
category: exercices
label: Exercices · Boucle for
minutes: 15
order: 9
published: 2026-12-09
updated: 2026-12-09
related: [boucles-python, lire-csv-point-virgule-python]
---
Ces exercices utilisent la bibliothèque standard de Python 3. Créez un fichier `.py` et essayez chaque défi avant d’ouvrir le corrigé. Si la syntaxe vous échappe, revoyez la [leçon sur les boucles](/cours/boucles-python/).

## Exercice 1 — afficher chaque prénom

Vous disposez de la liste `["Lina", "Sam", "Noé"]`. Affichez un prénom par ligne, dans le même ordre. Le résultat attendu contient trois lignes.

<details><summary>Un indice</summary>

Écrivez une boucle qui commence par `for prenom in prenoms`. Le bloc indenté contient une instruction d’affichage.

</details>

<details><summary>Voir le corrigé expliqué</summary>

```python
prenoms = ["Lina", "Sam", "Noé"]

for prenom in prenoms:
    print(prenom)
```

À chaque passage, `prenom` reçoit l’élément suivant. Le `print` se trouve dans le bloc de la boucle pour être exécuté trois fois.

</details>

## Exercice 2 — calculer un total

La liste `ventes = [12, 8, 15, 5]` contient quatre montants entiers. Calculez leur somme avec une boucle et affichez le résultat une seule fois. Vous devez obtenir `40`.

<details><summary>Un indice</summary>

Créez `total = 0` avant la boucle. Ajoutez la vente courante au total à chaque passage. Placez l’affichage après la boucle.

</details>

<details><summary>Voir le corrigé expliqué</summary>

```python
ventes = [12, 8, 15, 5]
total = 0

for vente in ventes:
    total += vente

print(total)
assert total == 40
```

Le total évolue successivement vers `12`, `20`, `35`, puis `40`. Si vous créez `total = 0` à l’intérieur de la boucle, le cumul repart de zéro à chaque tour. Le programme ne conserverait que la dernière vente.

Essayez ensuite une liste vide. Le total doit rester égal à `0`.

</details>

## Exercice 3 — compter les unités d’un CSV

Le fichier de ventes contient deux carnets et trois stylos. Parcourez ses lignes pour calculer le nombre total d’unités vendues. Vous devez obtenir `5`.

Le corrigé utilise un fichier en mémoire pour être autonome. Vous pouvez aussi [télécharger le CSV](/exemples/ventes.csv) et utiliser le [tutoriel de lecture de fichiers](/tutoriels/lire-csv-point-virgule-python/).

<details><summary>Un indice</summary>

Utilisez `csv.DictReader` avec `delimiter=";"`. Convertissez le champ `quantite` avec `int` avant de l’ajouter à votre compteur.

</details>

<details><summary>Voir le corrigé expliqué</summary>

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

Chaque ligne devient un dictionnaire. Le champ `quantite` contient du texte, d’où la conversion. Le programme compte les unités vendues. Le fichier possède deux lignes de données et représente cinq unités au total.

</details>

## Vérifier votre compréhension

Ajoutez une troisième ligne au CSV avec une quantité égale à `4`. Le résultat doit devenir `9`. Modifiez ensuite la quantité en `0` et vérifiez le résultat.

Pour aller plus loin, écrivez une [fonction](/cours/fonctions-python/) qui reçoit une liste de quantités et renvoie leur somme. Testez le cas d’une liste vide et le cas d’une liste qui contient une seule valeur.
