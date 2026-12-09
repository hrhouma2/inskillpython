---
title: Fonctions Python avec def et return
description: Écrivez vos premières fonctions Python avec def, des paramètres et return. Comprenez la différence entre afficher et renvoyer un résultat.
category: cours
label: Leçon 06 · Fonctions
minutes: 8
order: 6
published: 2026-12-09
updated: 2026-12-09
related: [lire-csv-point-virgule-python, boucle-for-python]
---
Une fonction regroupe des instructions sous un nom. Vous pouvez l’appeler plusieurs fois avec différentes valeurs. Elle rend un programme plus facile à relire et vous évite de recopier le même traitement.

## Définir et appeler une fonction

```python
def saluer(prenom):
    return f"Bonjour {prenom} !"

message = saluer("Lina")
print(message)
```

Le mot-clé `def` commence la définition. Le nom `saluer` décrit l’action. Le paramètre `prenom` reçoit la valeur fournie lors de l’appel. L’instruction `return` renvoie le résultat à l’endroit où la fonction a été appelée.

La définition seule n’exécute pas le corps. L’appel `saluer("Lina")` déclenche son exécution. Le programme affiche `Bonjour Lina !`.

## Distinguer print et return

`print` affiche une valeur. `return` transmet une valeur à la suite de votre programme et termine l’appel de fonction. Pour réutiliser un calcul, renvoyez son résultat.

```python
def calculer_total(quantite, prix_unitaire):
    return quantite * prix_unitaire

total = calculer_total(3, 4)
total_avec_livraison = total + 5

print(total_avec_livraison)
assert total_avec_livraison == 17
```

Si la fonction affichait seulement le calcul avec `print`, l’appel renverrait implicitement `None`. L’addition suivante échouerait.

## Choisir des paramètres explicites

Vous pouvez fournir les arguments par leur nom. Cette écriture rend l’appel plus lisible lorsque plusieurs valeurs se ressemblent.

```python
def prix_remise(prix, taux=0.10):
    return prix * (1 - taux)

print(prix_remise(prix=100))
print(prix_remise(prix=100, taux=0.20))
```

Le résultat contient `90.0` puis `80.0`. Le paramètre `taux` possède une valeur par défaut. L’appel peut utiliser cette valeur ou en fournir une autre. Dans cet exemple, le taux est exprimé entre `0` et `1`.

## Tester une fonction

Des exemples d’entrée et de sortie vous aident à vérifier le comportement. Pensez au cas vide ou à une valeur limite.

```python
def compter_reussites(notes):
    total = 0
    for note in notes:
        if note >= 10:
            total += 1
    return total

assert compter_reussites([8, 10, 15]) == 2
assert compter_reussites([]) == 0
print("Les deux vérifications passent")
```

Le compteur est créé à l’intérieur de la fonction. Chaque appel commence donc avec un nouveau total. Cette fonction suppose que la liste contient des nombres comparables à `10`.

## Construire votre prochain programme

Vous connaissez maintenant les variables, les conditions, les boucles, les listes et les fonctions. Essayez de créer une fonction qui reçoit une liste de ventes et renvoie leur somme. Vérifiez son résultat avec `[12, 8, 15, 5]`, puis avec une liste vide.

La [documentation Python sur les fonctions](https://docs.python.org/fr/3/tutorial/controlflow.html#defining-functions) explique les paramètres plus en détail. Pour travailler avec des données réelles, poursuivez avec la [lecture d’un fichier CSV](/tutoriels/lire-csv-point-virgule-python/).
