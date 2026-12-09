---
title: Lire une saisie avec input en Python et convertir un nombre
description: Utilisez input en Python pour lire du texte, convertir un entier et valider une saisie. Exemples interactifs, boucle de nouvelle tentative et erreurs expliquées.
category: cours
label: Leçon 08 · Saisie utilisateur
minutes: 12
order: 8
published: 2026-12-09
updated: 2026-12-09
related: ["variables-types-python", "exceptions-python"]
exampleInputs: {"1": " Lina \n", "2": "4\n", "4": "abc\n-1\n3\n"}
---
`input()` lit une ligne saisie dans le terminal et renvoie une chaîne de caractères. Pour calculer avec cette saisie, vous devez la convertir puis vérifier qu’elle convient à votre programme. Cette leçon suppose que vous connaissez les [variables](/cours/variables-types-python/) et les [conditions](/cours/conditions-python/).

## Lire du texte avec input

Enregistrez cet exemple dans un fichier `.py` et lancez-le depuis un terminal. Le programme attend votre saisie après `Name:`. Tapez `Lina` puis appuyez sur Entrée.

```python
name = input("Name: ").strip()
print(f"Hello {name}!")
```

Le résultat final est `Hello Lina!`. `strip()` retire les espaces aux deux extrémités du texte. L’argument de `input` sert d’invite, tandis que sa valeur de retour contient la saisie sans le saut de ligne final. Une chaîne vide reste possible si vous appuyez directement sur Entrée.

## Convertir une saisie en entier

Entrez `4` dans cet exemple. La conversion a lieu avant la multiplication.

```python
quantity = int(input("Quantity: "))
print(f"Total = {quantity * 3}")
```

Le programme affiche `Total = 12`. Sans `int`, la valeur serait du texte. Multiplier la chaîne `"4"` par `3` donnerait `"444"`. Le texte `"4.5"` n’est pas accepté directement par `int`. Pour une quantité entière, signalez cette erreur plutôt que de supprimer silencieusement la partie décimale.

## Valider avant de calculer

Une conversion peut réussir tout en produisant une valeur interdite. Pour une quantité, un nombre négatif peut être invalide. Cette fonction sépare la lecture du terminal et la règle de validation, ce qui permet de la tester avec plusieurs valeurs.

```python
def read_positive_integer(text):
    try:
        value = int(text.strip())
    except ValueError as error:
        raise ValueError("Enter an integer") from error
    if value < 0:
        raise ValueError("Enter zero or a positive integer")
    return value

assert read_positive_integer(" 12 ") == 12
assert read_positive_integer("0") == 0
for invalid in ["abc", "3.5", "-1", ""]:
    try:
        read_positive_integer(invalid)
    except ValueError:
        pass
    else:
        raise AssertionError("Invalid input was accepted")
print("Validation OK")
```

L’exemple vérifie une valeur positive, zéro et quatre entrées invalides. Il affiche `Validation OK`. `ValueError` indique ici soit un texte incompatible, soit un nombre qui ne respecte pas la règle métier. Le [cours sur try et except](/cours/exceptions-python/) explique cette gestion d’erreur.

## Redemander une valeur après une erreur

Essayez successivement `abc`, `-1`, puis `3`. Une boucle peut proposer une nouvelle tentative sans arrêter tout le programme.

```python
while True:
    text = input("Quantity: ")
    try:
        quantity = int(text)
    except ValueError:
        print("An integer is required")
        continue
    if quantity < 0:
        print("The quantity must be zero or positive")
        continue
    break

print(f"Accepted = {quantity}")
```

Le programme explique les deux premiers refus, puis affiche `Accepted = 3`. `continue` recommence la boucle. `break` la termine après validation. L’utilisateur peut généralement interrompre le programme avec `Ctrl+C`. Une fin de flux sans ligne disponible provoque `EOFError`, qui demande une décision propre à votre application.

## Erreurs courantes et exercice

Si la fenêtre de votre programme se ferme immédiatement, exécutez le fichier depuis un terminal déjà ouvert. Si vous utilisez un environnement qui ne fournit pas d’entrée interactive, choisissez son terminal ou sa console adaptée.

N’utilisez pas `eval` pour transformer une saisie en nombre. `int` et `float` expriment directement la conversion attendue. Pour un nombre décimal avec une virgule, définissez d’abord la convention de saisie et validez-la.

Écrivez une fonction qui accepte un âge entier entre `0` et `120`. Testez les bornes, un texte vide et `121`. Reliez ensuite cette validation à `input`. La [documentation de input](https://docs.python.org/3.13/library/functions.html#input) précise son comportement.
