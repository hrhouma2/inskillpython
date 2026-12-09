---
title: Listes Python et accès aux éléments
description: Créez une liste Python, accédez à ses éléments et utilisez append, len et les tranches. Apprenez à éviter les erreurs d’indice.
category: cours
label: Leçon 05 · Listes
minutes: 7
order: 5
published: 2026-12-09
updated: 2026-12-09
related: [fonctions-python, boucle-for-python, dictionnaires-python]
---
Une liste regroupe plusieurs éléments dans un ordre précis. Vous pouvez ajouter, lire, modifier ou supprimer ces éléments. Les listes s’écrivent entre crochets.

## Créer une liste et lire un élément

```python
langages = ["Python", "JavaScript", "Rust"]

print(langages[0])
print(langages[-1])
print(len(langages))
```

Le résultat est `Python`, puis `Rust`, puis `3`. Le premier élément porte l’indice `0`. Un indice de `-1` accède au dernier élément. La fonction `len` renvoie le nombre d’éléments.

Dans cette liste, les indices positifs valides sont `0`, `1` et `2`. L’expression `langages[3]` déclencherait une erreur `IndexError`, car aucun quatrième élément n’existe.

## Ajouter et modifier des éléments

```python
taches = ["installer Python", "lire la leçon"]
taches.append("écrire un programme")
taches[1] = "pratiquer les listes"

print(taches)
assert len(taches) == 3
```

La méthode `append` ajoute un élément à la fin. L’affectation `taches[1] = ...` remplace le deuxième élément. La liste contient ensuite trois tâches.

Écrivez `taches.append(...)` sur sa propre ligne. Cette méthode modifie la liste et renvoie `None`. Si vous écrivez `taches = taches.append(...)`, vous remplacez votre variable par `None`.

## Extraire une partie de la liste

Une tranche s’écrit avec une borne de début et une borne de fin séparées par deux-points. La borne de fin est exclue.

```python
notes = [12, 15, 9, 18]
premieres_notes = notes[0:2]

print(premieres_notes)
assert premieres_notes == [12, 15]
```

Vous pouvez écrire `notes[:2]` pour partir du début, ou `notes[2:]` pour aller jusqu’à la fin. Une tranche crée une nouvelle liste. Lorsque la liste contient elle-même des objets modifiables, ces objets restent partagés entre les deux listes.

## Parcourir avec un numéro

La fonction `enumerate` fournit à la fois un compteur et chaque élément.

```python
etapes = ["Comprendre", "Essayer", "Construire"]

for numero, etape in enumerate(etapes, start=1):
    print(f"{numero}. {etape}")
```

Le programme affiche les trois étapes numérotées de `1` à `3`. Cette écriture vous évite de gérer vous-même un compteur.

## Essayer par vous-même

Créez une liste de trois prénoms. Ajoutez un quatrième prénom avec `append`, puis affichez uniquement les deux premiers. Utilisez ensuite `len` pour vérifier que la liste complète contient toujours quatre éléments.

La [documentation sur les structures de données](https://docs.python.org/fr/3/tutorial/datastructures.html) détaille les méthodes des listes. Vous pouvez maintenant regrouper vos traitements dans des [fonctions Python](/cours/fonctions-python/).
