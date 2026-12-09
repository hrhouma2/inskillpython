---
title: Corriger une erreur d’indentation en Python
description: Comprenez IndentationError et TabError en Python. Repérez les espaces manquants, les blocs mal alignés et le mélange des tabulations et espaces.
category: tutoriels
label: Tutoriel · Débogage
minutes: 6
order: 8
published: 2026-12-09
updated: 2026-12-09
related: [conditions-python, boucles-python]
---
En Python, l’indentation définit les blocs de code. Les instructions placées sous une condition, une boucle ou une fonction commencent plus à droite. Une erreur d’alignement peut empêcher le programme de démarrer ou changer son comportement.

## Comprendre le message d’erreur

`IndentationError` signifie que la structure des blocs ne correspond pas à ce que Python attend. Le message peut indiquer un bloc attendu après une instruction ou un décalage inattendu.

`TabError` concerne un mélange incohérent de tabulations et d’espaces. Ces caractères peuvent sembler identiques dans l’éditeur tout en étant interprétés différemment.

Lisez le numéro de ligne du message, puis examinez aussi la ligne précédente. Une ligne qui termine par deux-points annonce généralement un bloc indenté.

## Indenter après les deux-points

La ligne qui suit `if`, `for`, `while` ou `def` doit appartenir à un bloc. La convention habituelle consiste à ajouter quatre espaces par niveau.

```python
score = 12

if score >= 10:
    print("Validé")
    print("Vous pouvez continuer")

print("Fin du programme")
```

Les deux premiers `print` dépendent de la condition. Le dernier est revenu au niveau initial et s’exécute dans tous les cas. Ce programme affiche les trois messages.

## Aligner les branches

`else` et `elif` doivent être alignés avec leur `if`. Leurs instructions sont décalées d’un niveau supplémentaire.

```python
stock = 0

if stock > 0:
    print("En stock")
else:
    print("À réapprovisionner")
```

Le programme affiche `À réapprovisionner`. Si le `else` est placé au même niveau que le premier `print`, Python ne peut pas le rattacher correctement au `if`.

## Vérifier les espaces dans l’éditeur

Activez l’affichage des caractères d’espacement. Configurez la touche Tab pour insérer quatre espaces et utilisez la commande de conversion des tabulations en espaces lorsque votre éditeur la propose.

Sélectionnez ensuite le bloc concerné et réalignez-le. Une seule ligne décalée peut suffire à provoquer l’erreur. Pour un fichier récupéré ailleurs, travaillez sur une copie et relancez le programme après la correction.

## Repérer un bloc valide mais mal placé

Un programme peut être valide tout en plaçant une instruction dans le mauvais bloc. Regardez ce calcul de total.

```python
valeurs = [2, 3, 5]
total = 0

for valeur in valeurs:
    total += valeur

print(total)
assert total == 10
```

Le résultat final s’affiche une fois. Si vous déplacez `print(total)` à l’intérieur de la boucle, Python affichera les totaux intermédiaires `2`, `5` et `10`. Les deux versions sont valides, mais répondent à des intentions différentes.

La [convention PEP 8 sur l’indentation](https://peps.python.org/pep-0008/#indentation) recommande quatre espaces par niveau. Retournez aux [boucles Python](/cours/boucles-python/) pour pratiquer avec plusieurs blocs.
