---
title: "Python variables and data types"
description: "Create Python variables and use str, int, float and bool. Perform calculations, convert text to numbers and practise with a simple exercise and tested examples."
category: cours
label: "Lesson 02 · Variables"
minutes: 7
order: 2
published: 2026-12-09
updated: 2026-12-09
related: [conditions-python, listes-python, input-python]
locale: en
translationKey: variables-types-python
---
A variable is a name associated with a value. It lets you reuse that value and make calculations easier to understand. In Python, `=` performs an assignment.

## Create and read a variable

```python
prenom = "Lina"
age = 24
print(prenom)
print(age)
```

This prints `Lina`, then `24`, one value per line. Variable names are written without quotation marks; quotes delimit a string. Choose descriptive names such as `prix_unitaire` and `nombre_articles`. Names may contain letters, digits and underscores, but cannot start with a digit. Case matters: `prix` and `Prix` are different names.

## Recognise common types

`str` represents text, `int` a whole number, and `float` a floating-point number, written with a decimal point in code. `bool` has two values: `True` and `False`. Inspect a value's type with `type`:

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

The output identifies `str`, `int`, `float` and `bool` in that order.

## Calculate with variables

```python
quantite = 2
prix_unitaire = 4.5
total = quantite * prix_unitaire

print(f"Total à payer = {total:.2f} euros")
```

The result is `Total à payer = 9.00 euros`. Braces insert an expression into the text; `.2f` displays two digits after the decimal point. The operators `+`, `-`, `*` and `/` add, subtract, multiply and divide. Use parentheses to make the intended calculation order clear.

## Convert a value

The text `"12"` and the number `12` have different types. Files and user input often provide text, so convert it before calculating.

```python
quantite_texte = "12"
quantite = int(quantite_texte)
print(quantite + 3)
```

The result is `15`. `int("douze")` would raise `ValueError` because the text does not represent an integer. `float("4.50")` accepts a decimal point. For exact decimal arithmetic, the standard library offers `decimal`; these small calculations introduce the basic types.

## Your first exercise

Create `minutes_par_jour = 20` and `nombre_jours = 7`. Calculate and display the total number of minutes: `140`. See the [official introduction to numbers and strings](https://docs.python.org/3.13/tutorial/introduction.html), then learn [conditions](/en/cours/conditions-python/).
