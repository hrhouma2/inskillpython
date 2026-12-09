---
title: Lire un CSV avec un point-virgule en Python
description: Lisez un CSV séparé par des points-virgules avec csv.DictReader. Téléchargez le fichier d’exemple et calculez un total en Python sans dépendance.
category: tutoriels
label: Tutoriel · Fichiers CSV
minutes: 9
order: 7
published: 2026-12-09
updated: 2026-12-09
related: [boucle-for-python, fonctions-python]
---
Vous ouvrez un export CSV et toutes les valeurs semblent regroupées dans une seule colonne ? Votre fichier utilise peut-être un point-virgule alors que votre lecteur attend une virgule. Le module `csv` de la bibliothèque standard permet de choisir ce séparateur.

## Préparer les données

[Téléchargez le fichier ventes.csv](/exemples/ventes.csv) et placez-le à côté de votre programme. Il contient un en-tête et deux lignes de ventes.

```text
produit;quantite;prix_unitaire
carnet;2;4.50
stylo;3;1.20
```

Chaque ligne contient trois champs. Les prix utilisent un point décimal. La première vente vaut `9.00` euros et la seconde `3.60` euros. Le total attendu est donc `12.60` euros.

## Lire un fichier avec DictReader

Utilisez `delimiter=";"` pour définir le séparateur. `DictReader` utilise la première ligne pour nommer les colonnes. Chaque ligne suivante devient un dictionnaire.

```python file
import csv
from pathlib import Path

chemin = Path(__file__).with_name("ventes.csv")

with chemin.open(encoding="utf-8-sig", newline="") as fichier:
    lecteur = csv.DictReader(fichier, delimiter=";")
    for ligne in lecteur:
        print(ligne["produit"], ligne["quantite"])
```

Ce programme affiche `carnet 2` puis `stylo 3`. Le chemin est construit à partir du fichier Python pour retrouver le CSV placé dans le même dossier. Enregistrez ce programme dans un fichier `.py`, puis exécutez-le depuis le terminal.

L’encodage `utf-8-sig` accepte le marqueur BOM de certains exports UTF-8. L’option `newline=""` laisse le module `csv` gérer les fins de ligne. Si votre export utilise un autre encodage, choisissez celui qui correspond réellement au fichier.

## Convertir les nombres et calculer

Les champs lus par `DictReader` sont des chaînes. Convertissez la quantité et le prix avant la multiplication. Cet exemple autonome utilise un fichier en mémoire pour pouvoir être essayé directement.

```python
import csv
from decimal import Decimal
from io import StringIO

donnees = "produit;quantite;prix_unitaire\ncarnet;2;4.50\nstylo;3;1.20\n"
fichier = StringIO(donnees)
total = Decimal("0")

for ligne in csv.DictReader(fichier, delimiter=";"):
    quantite = int(ligne["quantite"])
    prix = Decimal(ligne["prix_unitaire"])
    total += quantite * prix

print(f"Total = {total:.2f} euros")
assert total == Decimal("12.60")
```

Le résultat est `Total = 12.60 euros`. Le type `Decimal` conserve ici une représentation décimale exacte pour les montants.

## Résoudre les erreurs courantes

Une erreur `KeyError` sur `produit` signifie que cette clé est absente. Inspectez les en-têtes avec `print(lecteur.fieldnames)`. Vérifiez le séparateur, l’orthographe, les espaces et l’encodage.

Une erreur `FileNotFoundError` indique que le chemin ne correspond pas à un fichier accessible. Vérifiez que `ventes.csv` se trouve à côté du script si vous utilisez l’exemple avec `Path(__file__)`.

Si le prix est écrit `4,50`, `Decimal` ne le convertira pas directement. Pour un format dont vous connaissez la convention, vous pouvez remplacer la virgule décimale par un point avant conversion. Validez aussi les champs manquants ou invalides si les fichiers proviennent d’une source variable.

## Réutiliser cette lecture

Adaptez les noms des colonnes et remplacez le fichier d’exemple par votre export. Testez d’abord avec deux lignes dont vous pouvez calculer le total à la main.

La [documentation officielle du module csv](https://docs.python.org/fr/3/library/csv.html) précise les options de lecture. Les [exercices sur les boucles for](/exercices/boucle-for-python/) reprennent ces données pour vous entraîner.
