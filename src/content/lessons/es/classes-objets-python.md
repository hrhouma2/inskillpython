---
title: "Clases y objetos Python con un ejemplo práctico"
description: "Crea una clase Python con class, __init__ y self. Comprende atributos, métodos e instancias independientes construyendo un registro de aprendizaje."
category: tutoriels
label: "Tutorial · Programación orientada a objetos"
minutes: 10
order: 10
published: 2026-12-09
updated: 2026-12-09
related: [fonctions-python, listes-python]
locale: es
translationKey: classes-objets-python
---
Una clase define un tipo de objeto y reúne datos, llamados atributos, y operaciones, llamadas métodos. Una instancia es un objeto creado a partir de la clase. `Progression` guardará el nombre y las lecciones terminadas. Repasa [funciones](/es/cours/fonctions-python/) y [listas](/es/cours/listes-python/).

## Crear una clase y una instancia

```python
class Progression:
    def __init__(self, prenom):
        self.prenom = prenom
        self.lecons_terminees = []

progression = Progression("Lina")
print(progression.prenom)
print(progression.lecons_terminees)
```

El resultado es `Lina` y `[]`. `class` define la clase y `Progression("Lina")` crea una instancia. Python llama a `__init__` para inicializarla. `self` representa el objeto actual: tú proporcionas el nombre y Python la instancia. `self.prenom` guarda el nombre de ese objeto.

## Añadir un método

Un método es una función definida en la clase que recibe la instancia y puede modificar su estado.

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

Muestra `2`. `terminer` evita títulos duplicados y `nombre_lecons` cuenta los registrados. En `progression.terminer("Variables")` solo pasas el título; Python entrega automáticamente la instancia como primer argumento.

## Mantener datos independientes

Como `self.lecons_terminees = []` está en `__init__`, cada persona recibe una lista propia. Una lista situada directamente en el cuerpo de la clase podría compartirse entre instancias. Crea dos objetos, termina una lección en el primero y comprueba que el segundo conserve su lista vacía.

## Elegir función o clase

Una función es adecuada si proporcionas todas las entradas de un procesamiento. Una clase ayuda cuando varias operaciones usan y hacen evolucionar los mismos datos. Aquí registrar y contar lecciones se refieren a la misma persona. Empieza con un modelo simple y estudia encapsulación, composición o herencia cuando exista una necesidad concreta.

## Ampliar el ejercicio

Añade `recommencer` para vaciar la lista. Prueba el estado vacío, dos lecciones y añadir una repetida. El [curso de Vincent Archambault-Bouffard](https://archambaultv.github.io/programmation-python/docs/category/classes) es un recurso adicional en francés. Consulta también las [clases en Python](https://docs.python.org/es/3.13/tutorial/classes.html).
