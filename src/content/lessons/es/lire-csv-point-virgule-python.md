---
title: "Leer un CSV separado por punto y coma en Python"
description: "Lee archivos CSV con csv.DictReader y un delimitador de punto y coma. Descarga los datos y calcula un total decimal exacto sin dependencias externas."
category: tutoriels
label: "Tutorial · Archivos CSV"
minutes: 9
order: 7
published: 2026-12-09
updated: 2026-12-09
related: [boucle-for-python, fonctions-python]
locale: es
translationKey: lire-csv-point-virgule-python
---
Si un CSV muestra todos sus valores en una columna, puede usar punto y coma mientras el lector espera comas. El módulo estándar `csv` permite elegir el separador.

## Preparar los datos

[Descarga ventes.csv](/exemples/ventes.csv) y ponlo junto al programa. Contiene un encabezado y dos ventas.

```text
produit;quantite;prix_unitaire
carnet;2;4.50
stylo;3;1.20
```

Cada fila tiene tres campos y los precios usan punto decimal. Las ventas valen `9.00` y `3.60` euros: el total esperado es `12.60`.

## Leer con DictReader

Define `delimiter=";"`. `DictReader` usa la primera fila para nombrar las columnas y crea un diccionario por fila siguiente.

```python file
import csv
from pathlib import Path

chemin = Path(__file__).with_name("ventes.csv")

with chemin.open(encoding="utf-8-sig", newline="") as fichier:
    lecteur = csv.DictReader(fichier, delimiter=";")
    for ligne in lecteur:
        print(ligne["produit"], ligne["quantite"])
```

Muestra `carnet 2` y `stylo 3`. La ruta parte del archivo Python para localizar el CSV vecino. Guarda el código como `.py` y ejecútalo desde una terminal. `utf-8-sig` admite el BOM de algunos archivos UTF-8 y `newline=""` deja que `csv` gestione los saltos de línea. Si el archivo usa otra codificación, elige la real.

## Convertir números y calcular

Los campos llegan como cadenas. Convierte cantidades y precios antes de multiplicar. El ejemplo autónomo usa un archivo en memoria.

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

El resultado es `Total = 12.60 euros`. `Decimal` conserva una representación decimal exacta de esos importes.

## Resolver errores habituales

Un `KeyError` de `produit` indica una clave ausente. Revisa `lecteur.fieldnames`, el delimitador, la ortografía, los espacios y la codificación. `FileNotFoundError` indica una ruta incorrecta; con `Path(__file__)`, coloca el CSV junto al script.

`Decimal` no convierte directamente `4,50`. Si conoces el formato, cambia la coma decimal antes de convertir. Valida campos ausentes o incorrectos cuando el origen de los datos varíe.

## Reutilizar la lectura

Adapta los nombres de columnas a tu exportación. Empieza con dos filas cuyo total puedas calcular a mano. Consulta [csv](https://docs.python.org/es/3.13/library/csv.html) y practica con [los ejercicios de for](/es/exercices/boucle-for-python/).
