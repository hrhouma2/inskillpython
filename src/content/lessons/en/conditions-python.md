---
title: "Python conditions with if, elif and else"
description: "Use if, elif and else to make decisions in Python. Learn comparisons, Boolean operators and boundary testing with explained, tested examples."
category: cours
label: "Lesson 03 · Conditions"
minutes: 7
order: 3
published: 2026-12-09
updated: 2026-12-09
related: [boucles-python, indentation-python]
locale: en
translationKey: conditions-python
---
A condition runs part of a program when an expression is true. Use it to check a score, control a quantity or choose a suitable message.

## Write a condition with if

```python
score = 75

if score >= 50:
    print("Exercice réussi")
```

`score >= 50` is `True`, so Python executes `print`. A colon ends the condition line, and four spaces indicate the statement belongs to the block. Common comparisons are `==`, `!=`, `<`, `>`, `<=` and `>=`. Assignment uses `=`, not `==`.

## Add another case with else

```python
stock = 0

if stock > 0:
    print("Produit disponible")
else:
    print("Produit épuisé")
```

The result is `Produit épuisé`. Exactly one of the two blocks runs. Align `else` with its `if`.

## Test several possibilities with elif

Python checks conditions in order and stops at the first true branch.

```python
temperature = 18

if temperature < 10:
    print("Prenez un manteau")
elif temperature < 20:
    print("Prenez une veste")
else:
    print("Une tenue légère suffit")
```

This prints `Prenez une veste`. The second condition is checked only after the first fails, so the temperature is already at least `10`. Ordering matters: a broad condition tested first can make a more specific later branch unreachable.

## Combine conditions

Use `and` when both conditions must be true, `or` when at least one must be true, and `not` to invert a Boolean value.

```python
age = 22
inscription_validee = True

if age >= 18 and inscription_validee:
    print("Accès autorisé")
```

The result is `Accès autorisé`. You can test a Boolean directly with `if inscription_validee`.

## Test the boundaries

Try values just below, exactly at, and just above a boundary. For `score >= 50`, test `49`, `50` and `51`. Write a program that displays `Livraison offerte` for a basket of at least `50` and `Frais de livraison` otherwise. See the [official if documentation](https://docs.python.org/3.13/tutorial/controlflow.html#if-statements), then continue with [loops](/en/cours/boucles-python/).
