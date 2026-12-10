---
title: "Variables y tipos de datos en Python"
description: "Crea variables Python y utiliza str, int, float y bool. Aprende a calcular, convertir texto en números y resolver un primer ejercicio con ejemplos probados."
category: cours
label: "Lección 02 · Variables"
minutes: 7
order: 2
published: 2026-12-09
updated: 2026-12-09
related: [conditions-python, listes-python, input-python]
locale: es
translationKey: variables-types-python
---
Una variable es un nombre asociado a un valor. Permite reutilizarlo y entender mejor los cálculos. En Python, `=` realiza una asignación.

## Crear y leer una variable

```python
prenom = "Lina"
age = 24
print(prenom)
print(age)
```

Muestra `Lina` y después `24`, uno por línea. Los nombres de variables se escriben sin comillas; las comillas delimitan cadenas. Usa nombres descriptivos como `prix_unitaire` o `nombre_articles`. Pueden contener letras, números y guiones bajos, pero no empezar por un número. `prix` y `Prix` son diferentes.

## Reconocer los tipos habituales

`str` representa texto, `int` números enteros y `float` números en coma flotante, escritos con punto decimal en el código. `bool` tiene los valores `True` y `False`. Consulta el tipo con `type`:

```python
produit = "carnet"
quantite = 2
prix = 4.5
disponible = True

print(type(produit).__name__)
print(type(quantite).__name__)
print(type(prix).__name__)
print(type(disponible).__name__)
```

El resultado identifica `str`, `int`, `float` y `bool`, en ese orden.

## Calcular con variables

```python
quantite = 2
prix_unitaire = 4.5
total = quantite * prix_unitaire

print(f"Total à payer = {total:.2f} euros")
```

El resultado es `Total à payer = 9.00 euros`. Las llaves insertan una expresión en el texto; `.2f` muestra dos decimales. `+`, `-`, `*` y `/` suman, restan, multiplican y dividen. Usa paréntesis para expresar claramente el orden.

## Convertir un valor

El texto `"12"` y el número `12` tienen tipos distintos. Los archivos y la entrada del usuario suelen proporcionar texto: conviértelo antes de calcular.

```python
quantite_texte = "12"
quantite = int(quantite_texte)
print(quantite + 3)
```

El resultado es `15`. `int("douze")` produce `ValueError` porque ese texto no representa un entero. `float("4.50")` acepta un punto decimal. Para cálculos decimales exactos existe `decimal`; estos ejemplos introducen los tipos básicos.

## Tu primer ejercicio

Crea `minutes_par_jour = 20` y `nombre_jours = 7`. Calcula y muestra el total: `140`. Consulta la [introducción oficial](https://docs.python.org/es/3.13/tutorial/introduction.html) y continúa con [las condiciones](/es/cours/conditions-python/).
