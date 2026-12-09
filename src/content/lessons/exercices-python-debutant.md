---
title: 15 exercices Python débutant avec indices et corrigés
description: Pratiquez Python avec 15 exercices débutants corrigés. Calculs, conditions, chaînes, boucles, listes, dictionnaires, fonctions et JSON avec résultats testés.
category: exercices
label: Atelier · Fondamentaux
minutes: 50
order: 22
published: 2026-12-09
updated: 2026-12-09
related: ["boucle-for-python", "mini-projet-notes-json-python"]
---
Ces 15 exercices Python progressent du calcul simple aux listes, aux dictionnaires et aux fonctions. Essayez chaque problème avant d’ouvrir son corrigé. Les programmes sont indépendants et utilisent seulement la bibliothèque standard. Vous pouvez télécharger tous les fichiers avec le bouton en haut de la page.

## Avant de commencer

Vous devez savoir [lancer un fichier Python](/cours/installer-python/) et reconnaître une [variable](/cours/variables-types-python/). Les premiers exercices utilisent les conditions. Les suivants demandent les [boucles](/cours/boucles-python/), les [listes](/cours/listes-python/) et les [fonctions](/cours/fonctions-python/). Revenez au cours concerné lorsque vous découvrez un mot-clé.

Écrivez vos résultats attendus avant de lancer le programme. Après un succès, changez une valeur et testez un cas limite. Les assertions des corrigés rendent les hypothèses visibles.

## Exercice 1 — Calculer une durée

Calculez le total de minutes pour 20 minutes par jour pendant 7 jours.

<details><summary>Un indice</summary>

Multipliez la durée quotidienne par le nombre de jours.

</details>

<details><summary>Voir le corrigé expliqué</summary>

```python
minutes = 20 * 7
assert minutes == 140
print(minutes)
```

```text
140
```

Le résultat reste numérique jusqu’à son affichage. Essayez ensuite 15 minutes pendant 4 jours.

</details>

## Exercice 2 — Convertir une température

Convertissez 25 degrés Celsius en Fahrenheit avec la formule C × 9 / 5 + 32.

<details><summary>Un indice</summary>

Conservez le calcul dans une variable et formatez seulement l’affichage.

</details>

<details><summary>Voir le corrigé expliqué</summary>

```python
celsius = 25
fahrenheit = celsius * 9 / 5 + 32
assert fahrenheit == 77
print(f"{fahrenheit:.1f}")
```

```text
77.0
```

Testez aussi 0 degré Celsius, qui doit donner 32 degrés Fahrenheit.

</details>

## Exercice 3 — Reconnaître un nombre pair

Écrivez une fonction qui renvoie True si un entier est pair, y compris zéro et les entiers négatifs.

<details><summary>Un indice</summary>

Utilisez le reste de la division par 2.

</details>

<details><summary>Voir le corrigé expliqué</summary>

```python
def is_even(number):
    return number % 2 == 0

assert is_even(0)
assert is_even(-4)
assert not is_even(7)
print(is_even(12))
```

```text
True
```

La fonction renvoie un booléen qui peut être réutilisé dans une condition.

</details>

## Exercice 4 — Trouver le maximum

Trouvez la plus grande des valeurs 8, 3 et 12 en utilisant des conditions.

<details><summary>Un indice</summary>

Conservez le meilleur candidat puis comparez chaque valeur suivante.

</details>

<details><summary>Voir le corrigé expliqué</summary>

```python
values = [8, 3, 12]
largest = values[0]
for value in values[1:]:
    if value > largest:
        largest = value
assert largest == 12
print(largest)
```

```text
12
```

L’initialisation suppose une liste non vide. Pour un usage direct, max fournit aussi ce calcul.

</details>

## Exercice 5 — Compter les voyelles

Comptez les lettres a, e, i, o et u dans le texte Programming, sans distinguer les majuscules.

<details><summary>Un indice</summary>

Passez le texte en minuscules et testez l’appartenance à un ensemble de lettres.

</details>

<details><summary>Voir le corrigé expliqué</summary>

```python
text = "Programming"
count = 0
for letter in text.lower():
    if letter in "aeiou":
        count += 1
assert count == 3
print(count)
```

```text
3
```

La définition est volontairement limitée aux cinq lettres indiquées. Pour un autre alphabet, changez la règle.

</details>

## Exercice 6 — Vérifier un palindrome

Vérifiez que Kayak se lit de la même façon dans les deux sens en ignorant la casse et les espaces aux extrémités.

<details><summary>Un indice</summary>

Comparez le texte nettoyé à sa tranche inversée.

</details>

<details><summary>Voir le corrigé expliqué</summary>

```python
def is_palindrome(text):
    normalized = text.strip().casefold()
    return normalized == normalized[::-1]

assert is_palindrome(" Kayak ")
assert not is_palindrome("Python")
print(is_palindrome("Kayak"))
```

```text
True
```

Cette règle conserve les espaces internes et la ponctuation. Définissez un autre nettoyage si vous voulez comparer des phrases.

</details>

## Exercice 7 — Additionner les valeurs positives

Additionnez seulement les valeurs strictement positives dans [3, -2, 0, 5].

<details><summary>Un indice</summary>

Initialisez un total et ajoutez la valeur seulement si elle est positive.

</details>

<details><summary>Voir le corrigé expliqué</summary>

```python
values = [3, -2, 0, 5]
total = 0
for value in values:
    if value > 0:
        total += value
assert total == 8
print(total)
```

```text
8
```

Avec une liste vide ou uniquement des valeurs négatives, le total doit rester nul.

</details>

## Exercice 8 — Filtrer les nombres pairs

Construisez une nouvelle liste contenant les nombres pairs de [1, 2, 3, 4, 5, 6].

<details><summary>Un indice</summary>

Une compréhension peut associer parcours et condition.

</details>

<details><summary>Voir le corrigé expliqué</summary>

```python
values = [1, 2, 3, 4, 5, 6]
even = [value for value in values if value % 2 == 0]
assert even == [2, 4, 6]
assert len(values) == 6
print(even)
```

```text
[2, 4, 6]
```

La liste de départ reste inchangée. Essayez le même traitement avec une liste vide.

</details>

## Exercice 9 — Retirer les doublons dans l’ordre

Retirez les doublons de [3, 1, 3, 2, 1] en conservant la première occurrence.

<details><summary>Un indice</summary>

Les clés d’un dictionnaire sont uniques et conservent l’ordre d’insertion.

</details>

<details><summary>Voir le corrigé expliqué</summary>

```python
values = [3, 1, 3, 2, 1]
unique = list(dict.fromkeys(values))
assert unique == [3, 1, 2]
print(unique)
```

```text
[3, 1, 2]
```

Cette solution exige des éléments hachables. Une liste imbriquée demanderait une autre méthode.

</details>

## Exercice 10 — Compter les mots

Comptez les mots séparés par des espaces dans le texte Python rend les idées concrètes.

<details><summary>Un indice</summary>

split sans argument regroupe les espaces successifs.

</details>

<details><summary>Voir le corrigé expliqué</summary>

```python
text = "Python rend les idées concrètes"
words = text.split()
assert len(words) == 5
assert "   ".split() == []
print(len(words))
```

```text
5
```

Il s’agit ici de groupes séparés par des espaces, sans analyse linguistique de la ponctuation.

</details>

## Exercice 11 — Compter chaque mot

Construisez un dictionnaire de comptage pour code test code python test code.

<details><summary>Un indice</summary>

Utilisez get avec zéro par défaut avant d’incrémenter.

</details>

<details><summary>Voir le corrigé expliqué</summary>

```python
counts = {}
for word in "code test code python test code".split():
    counts[word] = counts.get(word, 0) + 1
assert counts == {"code": 3, "test": 2, "python": 1}
print(counts)
```

```text
{'code': 3, 'test': 2, 'python': 1}
```

L’ordre affiché correspond à la première apparition des clés. Essayez avec une chaîne vide.

</details>

## Exercice 12 — Calculer une moyenne

Écrivez une fonction qui calcule la moyenne et refuse une liste vide.

<details><summary>Un indice</summary>

Vérifiez le cas vide avant de diviser la somme par le nombre de valeurs.

</details>

<details><summary>Voir le corrigé expliqué</summary>

```python
def average(values):
    if not values:
        raise ValueError("At least one value is required")
    return sum(values) / len(values)

assert average([10, 14, 18]) == 14
assert average([7]) == 7
try:
    average([])
except ValueError:
    pass
else:
    raise AssertionError("An empty list was accepted")
print(average([10, 14, 18]))
```

```text
14.0
```

Le choix d’une exception rend le cas vide explicite. Un zéro inventé modifierait le sens des données.

</details>

## Exercice 13 — Renvoyer le minimum et le maximum

Renvoyez ensemble les extrêmes de [8, 3, 12] puis décomposez le résultat.

<details><summary>Un indice</summary>

Une fonction peut renvoyer un tuple de deux valeurs.

</details>

<details><summary>Voir le corrigé expliqué</summary>

```python
def extremes(values):
    if not values:
        raise ValueError("At least one value is required")
    return min(values), max(values)

low, high = extremes([8, 3, 12])
assert (low, high) == (3, 12)
print(low, high)
```

```text
3 12
```

Les deux noms correspondent aux deux positions du tuple. Testez aussi une seule valeur.

</details>

## Exercice 14 — Filtrer des fiches

À partir de trois fiches de notes, affichez les prénoms dont la note atteint 10.

<details><summary>Un indice</summary>

Parcourez les dictionnaires et testez le champ score.

</details>

<details><summary>Voir le corrigé expliqué</summary>

```python
records = [
    {"name": "Lina", "score": 14},
    {"name": "Sam", "score": 8},
    {"name": "Noe", "score": 10},
]
passed = [row["name"] for row in records if row["score"] >= 10]
assert passed == ["Lina", "Noe"]
print(passed)
```

```text
['Lina', 'Noe']
```

La comparaison inclut la limite 10. Une liste de fiches préserve les personnes qui portent le même prénom.

</details>

## Exercice 15 — Échanger des données JSON

Convertissez un bilan contenant un prénom arabe et une liste de notes en JSON, puis relisez-le.

<details><summary>Un indice</summary>

Utilisez json.dumps puis json.loads et conservez les caractères Unicode lisibles.

</details>

<details><summary>Voir le corrigé expliqué</summary>

```python
import json

report = {"name": "لينا", "scores": [14, 17]}
text = json.dumps(report, ensure_ascii=False)
restored = json.loads(text)
assert restored == report
assert "لينا" in text
print(restored["name"])
```

```text
لينا
```

Ce programme travaille en mémoire. Le mini-projet guidé montre ensuite l’écriture dans un fichier.

</details>

## Votre prochain programme

Choisissez trois exercices et regroupez leurs traitements dans des fonctions. Écrivez un petit programme qui lit des fiches, calcule un bilan et garde les résultats. Le [mini-projet de notes et JSON](/tutoriels/mini-projet-notes-json-python/) vous guide dans cette construction. Pour travailler la logique des boucles, essayez les [40 motifs corrigés](/exercices/motifs-python/).
