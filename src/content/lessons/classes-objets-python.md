---
title: Classes et objets Python avec un exemple concret
description: Créez une classe Python avec class, __init__ et self. Distinguez les attributs et les méthodes en construisant un petit suivi de progression.
category: tutoriels
label: Tutoriel · Programmation objet
minutes: 10
order: 10
published: 2026-12-09
updated: 2026-12-09
related: [fonctions-python, listes-python]
---
Une classe décrit un type d’objet que vous définissez. Elle regroupe des données, appelées attributs, et des opérations, appelées méthodes. Une instance est un objet créé à partir de cette classe.

Pour suivre la progression d’un apprenant, nous allons créer une classe `Progression`. Chaque instance conservera son prénom et la liste des leçons terminées. Vous devez déjà connaître les [fonctions](/cours/fonctions-python/) et les [listes](/cours/listes-python/).

## Créer une classe et une instance

```python
class Progression:
    def __init__(self, prenom):
        self.prenom = prenom
        self.lecons_terminees = []

progression = Progression("Lina")
print(progression.prenom)
print(progression.lecons_terminees)
```

Le résultat contient `Lina` puis `[]`. Le mot-clé `class` définit la classe. L’appel `Progression("Lina")` crée une instance. Python appelle sa méthode `__init__` pour initialiser ses données.

Le paramètre `self` désigne l’instance courante. Lorsque vous appelez la classe, vous fournissez le prénom. Python transmet l’instance à `__init__`. L’expression `self.prenom` associe le prénom à cette instance.

## Ajouter une méthode

Une méthode est une fonction définie dans la classe. Elle reçoit l’instance et peut modifier son état.

```python
class Progression:
    def __init__(self, prenom):
        self.prenom = prenom
        self.lecons_terminees = []

    def terminer(self, lecon):
        if lecon not in self.lecons_terminees:
            self.lecons_terminees.append(lecon)

    def nombre_lecons(self):
        return len(self.lecons_terminees)

progression = Progression("Lina")
progression.terminer("Variables")
progression.terminer("Boucles")
progression.terminer("Variables")

print(progression.nombre_lecons())
assert progression.nombre_lecons() == 2
```

Le programme affiche `2`. La méthode `terminer` évite d’ajouter deux fois le même titre. La méthode `nombre_lecons` renvoie le nombre de titres enregistrés.

À l’appel `progression.terminer("Variables")`, vous transmettez uniquement le titre. Python fournit automatiquement l’instance comme premier argument de la méthode.

## Garder les données propres à chaque instance

Dans les exemples précédents, `self.lecons_terminees = []` se trouve dans `__init__`. Chaque nouvel apprenant reçoit donc sa propre liste.

Si vous placiez une liste directement dans le corps de la classe, elle pourrait être partagée par les instances. Cela conviendrait à une donnée commune, mais fausserait ce suivi individuel.

Pour vérifier l’indépendance, créez deux instances. Terminez une leçon sur la première et vérifiez que la seconde possède toujours une liste vide.

## Choisir entre une fonction et une classe

Une fonction convient à un traitement dont vous fournissez toutes les entrées. Une classe devient pertinente lorsque plusieurs opérations utilisent et font évoluer les mêmes données. Ici, enregistrer une leçon et compter les leçons concernent la progression d’une même personne.

Commencez avec un modèle simple. Vous pourrez ensuite explorer l’encapsulation, la composition et l’héritage lorsque votre programme présentera un besoin concret.

## Prolonger l’exercice

Ajoutez une méthode `recommencer` qui vide la liste des leçons terminées. Testez une progression vide, une progression avec deux leçons et l’ajout répété du même titre.

Le [cours de Vincent Archambault-Bouffard sur les classes](https://archambaultv.github.io/programmation-python/docs/category/classes) propose une progression vers l’encapsulation, les méthodes spéciales, l’héritage et la composition. La [documentation Python sur les classes](https://docs.python.org/fr/3/tutorial/classes.html) détaille les mécanismes du langage.
