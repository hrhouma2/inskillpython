---
title: Variables et types en Python
description: Apprenez à créer des variables Python et à utiliser les types str, int, float et bool avec des exemples simples et un premier calcul.
category: cours
label: Leçon 02 · Variables
minutes: 7
order: 2
published: 2026-12-09
updated: 2026-12-09
related: [conditions-python, listes-python, input-python]
---
Une variable est un nom associé à une valeur. Elle vous permet de réutiliser cette valeur et de rendre vos calculs compréhensibles. En Python, le signe `=` réalise une affectation.

## Créer et lire une variable

```python
prenom = "Lina"
age = 24
print(prenom)
print(age)
```

Ce programme affiche `Lina` puis `24`, chacun sur une ligne. Le nom de la variable s’écrit sans guillemets. Les guillemets délimitent une chaîne de caractères.

Choisissez des noms qui décrivent vos données. Écrivez par exemple `prix_unitaire` et `nombre_articles`. Un nom peut contenir des lettres, des chiffres et des traits de soulignement, mais il ne peut pas commencer par un chiffre. Les majuscules comptent, donc `prix` et `Prix` désignent deux noms différents.

## Reconnaître les types courants

Le type `str` représente du texte. Le type `int` représente un entier. Le type `float` représente un nombre à virgule flottante, écrit avec un point dans le code. Le type `bool` possède deux valeurs possibles, `True` et `False`.

La fonction `type` permet d’inspecter le type d’une valeur.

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

Le résultat contient successivement `str`, `int`, `float` et `bool`.

## Calculer avec des variables

```python
quantite = 2
prix_unitaire = 4.5
total = quantite * prix_unitaire

print(f"Total à payer = {total:.2f} euros")
```

Le programme affiche `Total à payer = 9.00 euros`. L’expression entre accolades insère la valeur dans le texte. Le format `.2f` affiche deux chiffres après le point décimal.

Les opérateurs `+`, `-`, `*` et `/` effectuent une addition, une soustraction, une multiplication et une division. Utilisez des parenthèses pour rendre explicite l’ordre de vos calculs.

## Convertir une valeur

Le texte `"12"` et le nombre `12` ont des types différents. Un fichier ou une saisie utilisateur fournit souvent du texte. Convertissez la valeur avant de calculer.

```python
quantite_texte = "12"
quantite = int(quantite_texte)
print(quantite + 3)
```

Le résultat est `15`. La conversion `int("douze")` déclencherait une erreur `ValueError`, car ce texte ne représente pas un entier. La fonction `float` accepte un point décimal, comme dans `float("4.50")`.

Pour des montants financiers exigeant une précision décimale exacte, la bibliothèque standard propose le module `decimal`. Les petits calculs de cette leçon servent à comprendre les types.

## Votre premier exercice

Créez deux variables, `minutes_par_jour` égale à `20` et `nombre_jours` égale à `7`. Calculez le nombre total de minutes et affichez-le. Vous devez obtenir `140`.

Consultez la [présentation officielle des nombres et des chaînes](https://docs.python.org/fr/3/tutorial/introduction.html) pour approfondir, puis apprenez à [prendre une décision avec les conditions](/cours/conditions-python/).
