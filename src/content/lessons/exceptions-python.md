---
title: Exceptions Python — comprendre try, except, else et finally
description: Lisez une erreur Python et traitez les exceptions attendues avec try et except. Exemples de ValueError, raise, else, finally et chaînage des erreurs.
category: cours
label: Leçon 10 · Exceptions
minutes: 12
order: 10
published: 2026-12-09
updated: 2026-12-09
related: ["input-python", "indentation-python"]
---
Une exception signale qu’une opération n’a pas pu se terminer normalement. Lire une clé absente, convertir un texte invalide ou ouvrir un fichier introuvable peut déclencher une exception. Utilisez `try` et un `except` ciblé lorsque votre programme sait comment réagir.

## Lire le message avant de corriger

La dernière ligne d’un traceback contient généralement le type d’exception et son message. Les lignes précédentes indiquent le chemin des appels et les emplacements concernés. Cherchez d’abord l’opération qui a échoué.

`ValueError` indique souvent une valeur incompatible avec l’opération. `TypeError` concerne un type inadapté. `KeyError` indique une clé absente et `FileNotFoundError` un fichier introuvable. Une erreur de syntaxe ou d’[indentation](/tutoriels/indentation-python/) peut empêcher l’exécution avant ce traitement.

## Traiter une conversion attendue

Placez dans le `try` l’opération qui peut échouer, puis décrivez le cas que vous savez gérer.

```python
text = "twelve"
try:
    quantity = int(text)
except ValueError:
    print("The quantity must be an integer")
```

Le programme affiche `The quantity must be an integer` puis continue après la construction. Gardez le bloc `try` court pour identifier l’origine d’une erreur. Évitez `except:` sans type, qui attraperait aussi des événements que vous ne souhaitez probablement pas masquer.

## Comprendre else et finally

`else` s’exécute quand le bloc `try` se termine sans exception. `finally` s’exécute à la sortie de la construction, que l’opération réussisse ou échoue.

```python
events = []
try:
    number = int("12")
except ValueError:
    events.append("invalid")
else:
    events.append(number * 2)
finally:
    events.append("finished")

assert events == [24, "finished"]
print(events)
```

Le résultat est `[24, 'finished']`. Si `int` échoue, la branche `except` remplace le calcul, mais l’ajout final a toujours lieu. Pour fermer un fichier, préférez généralement le gestionnaire de contexte `with`. Il exprime directement la durée d’utilisation de la ressource.

## Signaler une entrée invalide avec raise

Une valeur peut avoir un type correct mais se trouver hors de l’intervalle autorisé. La fonction doit alors signaler le refus à son appelant.

```python
def validate_score(score):
    if isinstance(score, bool) or not isinstance(score, (int, float)):
        raise TypeError("A numeric score is required")
    if not 0 <= score <= 20:
        raise ValueError("The score must be between 0 and 20")
    return score

assert validate_score(14) == 14
for invalid in [-1, 21, float("nan")]:
    try:
        validate_score(invalid)
    except ValueError:
        pass
    else:
        raise AssertionError("An invalid score was accepted")
print("Scores checked")
```

Le programme affiche `Scores checked`. Il écarte explicitement les booléens, car `bool` est un sous-type de `int`. Le test d’intervalle rejette aussi `NaN`. Une validation d’entrée doit rester active, donc utilisez une condition et `raise` plutôt qu’une assertion seule.

## Conserver la cause d’une erreur

Lorsqu’une fonction traduit une erreur technique en erreur compréhensible pour son appelant, `raise ... from ...` conserve la cause d’origine.

```python
def read_record(record):
    try:
        return int(record["quantity"])
    except KeyError as error:
        raise ValueError("The quantity field is missing") from error
    except ValueError as error:
        raise ValueError("The quantity field is not an integer") from error

assert read_record({"quantity": "3"}) == 3
try:
    read_record({})
except ValueError as error:
    assert isinstance(error.__cause__, KeyError)
    print(error)
```

Le résultat est `The quantity field is missing`. Le `KeyError` initial reste accessible comme cause. L’autre branche traite une conversion invalide. Si la valeur reçue avait un type que la fonction ne prévoit pas, un `TypeError` pourrait encore se propager. Attraper seulement les cas pris en charge rend ce contrat visible.

## Exercice et bonnes habitudes

Écrivez une fonction qui convertit une chaîne en entier compris entre `1` et `5`. Testez `1`, `5`, `0`, `6`, un texte vide et `abc`. Affichez un message dans la partie qui appelle la fonction, tout en gardant la validation indépendante de l’interface.

Après une erreur, choisissez une action réelle, comme demander une nouvelle saisie ou arrêter une opération. Évitez de capturer une exception puis de continuer avec une valeur incohérente. Le [cours sur input](/cours/input-python/) montre une nouvelle tentative. Le [tutoriel officiel sur les exceptions](https://docs.python.org/3.13/tutorial/errors.html) approfondit ces constructions.
