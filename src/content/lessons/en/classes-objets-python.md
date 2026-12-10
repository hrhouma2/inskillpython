---
title: "Python classes and objects with a practical example"
description: "Create a Python class with class, __init__ and self. Understand attributes, methods and independent instances by building a small learning-progress tracker."
category: tutoriels
label: "Tutorial · Object-oriented programming"
minutes: 10
order: 10
published: 2026-12-09
updated: 2026-12-09
related: [fonctions-python, listes-python]
locale: en
translationKey: classes-objets-python
---
A class describes a type of object you define, grouping data called attributes and operations called methods. An instance is an object created from the class. Our `Progression` class tracks a learner's name and completed lessons. First review [functions](/en/cours/fonctions-python/) and [lists](/en/cours/listes-python/).

## Create a class and an instance

```python
class Progression:
    def __init__(self, prenom):
        self.prenom = prenom
        self.lecons_terminees = []

progression = Progression("Lina")
print(progression.prenom)
print(progression.lecons_terminees)
```

The output is `Lina`, then `[]`. `class` defines the class and `Progression("Lina")` creates an instance. Python calls `__init__` to initialise its data. `self` refers to the current instance: you supply the name, while Python supplies the instance. `self.prenom` associates that name with this particular object.

## Add a method

A method is a function defined in the class. It receives the instance and can change its state.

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

The result is `2`. `terminer` avoids adding a title twice; `nombre_lecons` counts the recorded titles. In `progression.terminer("Variables")`, you provide only the title. Python automatically passes the instance as the first argument.

## Keep instance data independent

`self.lecons_terminees = []` is inside `__init__`, so each learner receives a fresh list. A list placed directly in the class body could be shared between instances, which would undermine individual progress tracking. Create two instances, complete a lesson on the first, and verify that the second still has an empty list.

## Choose a function or a class

A function suits processing where you provide all the inputs. A class helps when several operations use and evolve the same data: here, recording and counting lessons both concern one learner's progress. Start simple and explore encapsulation, composition and inheritance when a concrete need appears.

## Extend the exercise

Add `recommencer` to clear the completed-lesson list. Test empty progress, two completed lessons and repeated addition of one title. The [Vincent Archambault-Bouffard class course](https://archambaultv.github.io/programmation-python/docs/category/classes) is an additional French-language resource. The [official class tutorial](https://docs.python.org/3.13/tutorial/classes.html) explains Python's object model.
