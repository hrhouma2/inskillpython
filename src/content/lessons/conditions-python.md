---
title: Conditions Python avec if, elif et else
description: Utilisez if, elif et else en Python pour prendre une décision. Découvrez les comparaisons, les booléens et les erreurs fréquentes avec des exemples.
category: cours
label: Leçon 03 · Conditions
minutes: 7
order: 3
published: 2026-12-09
updated: 2026-12-09
related: [boucles-python, indentation-python]
---
Une condition permet d’exécuter une partie du programme quand une expression est vraie. Vous pouvez ainsi vérifier un score, contrôler une quantité ou afficher un message adapté.

## Écrire une condition avec if

```python
score = 75

if score >= 50:
    print("Exercice réussi")
```

La comparaison `score >= 50` vaut `True`. Python exécute donc le `print`. Les deux-points terminent la ligne de condition. Les quatre espaces qui précèdent le `print` indiquent qu’il appartient au bloc.

Les comparaisons courantes sont `==` pour l’égalité, `!=` pour la différence, `<` et `>` pour l’infériorité et la supériorité, puis `<=` et `>=` pour les comparaisons inclusives. Le signe `=` sert à affecter une valeur.

## Ajouter un autre cas avec else

```python
stock = 0

if stock > 0:
    print("Produit disponible")
else:
    print("Produit épuisé")
```

Le résultat est `Produit épuisé`. Un seul des deux blocs est exécuté. Le `else` se place au même niveau d’indentation que le `if`.

## Tester plusieurs possibilités avec elif

Python vérifie les conditions dans l’ordre et s’arrête au premier cas vrai.

```python
temperature = 18

if temperature < 10:
    print("Prenez un manteau")
elif temperature < 20:
    print("Prenez une veste")
else:
    print("Une tenue légère suffit")
```

Le programme affiche `Prenez une veste`. La deuxième condition est évaluée après l’échec de la première. À ce moment, la température est donc déjà supérieure ou égale à `10`.

L’ordre compte. Si vous testez d’abord une condition très générale, un cas plus précis placé ensuite peut devenir inaccessible.

## Combiner des conditions

Utilisez `and` lorsque deux conditions doivent être vraies ensemble. Utilisez `or` lorsqu’au moins une des deux doit être vraie. L’opérateur `not` inverse une valeur booléenne.

```python
age = 22
inscription_validee = True

if age >= 18 and inscription_validee:
    print("Accès autorisé")
```

Le programme affiche `Accès autorisé`. Vous pouvez également écrire `if inscription_validee` pour tester directement un booléen.

## Tester les limites

Pour vérifier une condition, essayez une valeur située juste en dessous de la limite, la limite exacte et une valeur juste au-dessus. Pour `score >= 50`, testez `49`, `50` et `51`. Cette habitude permet de repérer les erreurs de comparaison.

Construisez ensuite un petit programme qui affiche `Livraison offerte` pour un panier supérieur ou égal à `50`, et `Frais de livraison` dans les autres cas.

La [documentation Python sur les instructions conditionnelles](https://docs.python.org/fr/3/tutorial/controlflow.html#if-statements) explique le fonctionnement de `if`. Pour exécuter un même bloc plusieurs fois, poursuivez avec les [boucles Python](/cours/boucles-python/).
