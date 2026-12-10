---
title: "Read a semicolon-separated CSV in Python"
description: "Read CSV files using csv.DictReader and a semicolon delimiter. Download the sample data and calculate an exact decimal total with Python's standard library."
category: tutoriels
label: "Tutorial · CSV files"
minutes: 9
order: 7
published: 2026-12-09
updated: 2026-12-09
related: [boucle-for-python, fonctions-python]
locale: en
translationKey: lire-csv-point-virgule-python
---
If a CSV export appears to put every value in one column, its separator may be a semicolon while the reader expects a comma. Python's standard-library `csv` module lets you choose the delimiter.

## Prepare the data

[Download ventes.csv](/exemples/ventes.csv) and put it beside your program. It contains a header and two sales rows.

```text
produit;quantite;prix_unitaire
carnet;2;4.50
stylo;3;1.20
```

Each row has three fields, and prices use a decimal point. The sales are worth `9.00` and `3.60` euros, giving an expected total of `12.60`.

## Read a file with DictReader

Set `delimiter=";"`. `DictReader` uses the first row as column names and creates a dictionary for every following row.

```python file
import csv
from pathlib import Path

chemin = Path(__file__).with_name("ventes.csv")

with chemin.open(encoding="utf-8-sig", newline="") as fichier:
    lecteur = csv.DictReader(fichier, delimiter=";")
    for ligne in lecteur:
        print(ligne["produit"], ligne["quantite"])
```

The result is `carnet 2`, then `stylo 3`. The path is based on the Python script so the adjacent CSV can be found. Save the program as a `.py` file and run it from a terminal. `utf-8-sig` accepts the BOM included in some UTF-8 exports; `newline=""` lets `csv` handle line endings. If the file uses another encoding, choose the one that actually matches it.

## Convert numbers and calculate

Fields are strings. Convert quantities and prices before multiplying. This standalone example uses an in-memory file.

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

The result is `Total = 12.60 euros`. `Decimal` keeps an exact decimal representation of these amounts.

## Fix common errors

`KeyError` for `produit` means that key is missing. Inspect `lecteur.fieldnames` and check the delimiter, spelling, spaces and encoding. `FileNotFoundError` means the chosen path does not identify an accessible file; with `Path(__file__)`, put the CSV beside the script.

`Decimal` does not directly accept a price written as `4,50`. If you know the file's convention, replace its decimal comma before conversion. Validate missing or malformed fields when data comes from variable sources.

## Reuse the reader

Adapt the column names to your export. Begin with two rows whose total you can calculate by hand. See the [csv documentation](https://docs.python.org/3.13/library/csv.html) and practise with the [for-loop exercises](/en/exercices/boucle-for-python/).
