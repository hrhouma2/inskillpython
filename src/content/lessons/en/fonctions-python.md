---
title: "Python functions with def and return"
description: "Write Python functions using def, parameters and return. Understand printing versus returning a result, named arguments and simple function tests."
category: cours
label: "Lesson 06 · Functions"
minutes: 8
order: 6
published: 2026-12-09
updated: 2026-12-09
related: [lire-csv-point-virgule-python, boucle-for-python]
locale: en
translationKey: fonctions-python
---
A function groups instructions under a name. Call it repeatedly with different values to avoid copying logic and make your program easier to read.

## Define and call a function

```python
def saluer(prenom):
    return f"Bonjour {prenom} !"

message = saluer("Lina")
print(message)
```

`def` starts the definition. `saluer` names the action, `prenom` receives the argument, and `return` sends a result back to the caller. Defining the function does not run its body; `saluer("Lina")` calls it. The output is `Bonjour Lina !`.

## Distinguish print and return

`print` displays a value. `return` passes a value to the rest of the program and ends the function call. Return a calculation when you want to reuse it.

```python
def calculer_total(quantite, prix_unitaire):
    return quantite * prix_unitaire

total = calculer_total(3, 4)
total_avec_livraison = total + 5

print(total_avec_livraison)
assert total_avec_livraison == 17
```

If the function only printed the calculation, its call would implicitly return `None`, and the following addition would fail.

## Choose explicit parameters

Named arguments make a call clearer when several values look alike.

```python
def prix_remise(prix, taux=0.10):
    return prix * (1 - taux)

print(prix_remise(prix=100))
print(prix_remise(prix=100, taux=0.20))
```

The results are `90.0` and `80.0`. `taux` has a default value, which a call can keep or replace. This example represents the rate as a number between `0` and `1`.

## Test a function

Input-output examples help verify behaviour. Include an empty input or a boundary case.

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

The counter is created inside the function, so every call starts with a fresh total. The function assumes a list of numbers comparable with `10`.

## Build your next program

Write a function that receives a list of sales and returns their sum. Test `[12, 8, 15, 5]` and an empty list. The [official function tutorial](https://docs.python.org/3.13/tutorial/controlflow.html#defining-functions) explains parameters further. Continue with [reading a CSV file](/en/tutoriels/lire-csv-point-virgule-python/).
