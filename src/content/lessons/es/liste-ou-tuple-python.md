---
title: "Lista o tupla en Python: qué estructura elegir"
description: "Compara listas y tuplas Python mediante modificación, desempaquetado, copias superficiales y claves de diccionario. Elige según las operaciones que necesitas."
category: tutoriels
label: "Tutorial · Elegir una colección"
minutes: 9
order: 12
published: 2026-12-09
updated: 2026-12-09
related: [tuples-python, listes-python]
locale: es
translationKey: liste-ou-tuple-python
---
Usa una **lista** cuando debas añadir, retirar o reemplazar elementos. Usa una **tupla** para valores relacionados con posiciones fijas, como coordenadas o medidas. Ambas conservan orden, admiten duplicados y permiten índices.

## Comparar las operaciones útiles

| Necesidad | Lista | Tupla |
| --- | --- | --- |
| Crear | `[3, 8]` | `(3, 8)` |
| Leer el primero | `valeurs[0]` | `valeurs[0]` |
| Reemplazar | `valeurs[0] = 5` | Crear otra tupla |
| Añadir al final | `valeurs.append(5)` | Construir otra tupla |
| Desempaquetar | `x, y = valeurs` | `x, y = valeurs` |
| Clave de diccionario | No puede ser una lista | Posible con elementos hashables |

La inmutabilidad afecta a las posiciones de la tupla, no necesariamente a los objetos internos.

## Una lista para una colección cambiante

En una cola de lecciones puedes añadir una y retirar la terminada.

```python
a_etudier = ["variables", "boucles"]
a_etudier.append("fonctions")
terminee = a_etudier.pop(0)

assert terminee == "variables"
assert a_etudier == ["boucles", "fonctions"]
```

`append` modifica la lista. `pop` la modifica y devuelve el elemento retirado. Copia antes si necesitas conservar la estructura original.

## Una tupla para valores agrupados

Las coordenadas forman una posición y el desempaquetado les da nombres claros.

```python
def deplacer(position, decalage):
    x, y = position
    dx, dy = decalage
    return x + dx, y + dy

depart = (3, 8)
arrivee = deplacer(depart, (2, -1))

assert arrivee == (5, 7)
assert depart == (3, 8)
```

La función devuelve otra tupla y `depart` no cambia. Para muchos componentes puede resultar más claro un modelo nombrado, como una dataclass.

## Inmutabilidad y objetos anidados

Una tupla puede contener una lista que sigue siendo modificable.

```python
profil = ("Lina", ["variables"])
profil[1].append("boucles")

assert profil == ("Lina", ["variables", "boucles"])
```

La tupla referencia los mismos objetos, pero cambia el contenido de la lista. Por eso una tupla con una lista no sirve como clave.

## Utilizar un par como clave

Las claves deben ser hashables. Un par de enteros puede identificar una casilla de cuadrícula.

```python
cases = {(2, 4): "départ", (5, 7): "arrivée"}
assert cases[(2, 4)] == "départ"

cle = ("cours", ["python"])
try:
    hash(cle)
except TypeError:
    print("La clé contient un élément non hachable")
```

Importa la capacidad de aplicar hash a los elementos, además del contenedor externo.

## Conversión y copia superficial

`tuple(liste)` crea una tupla y `list(tuple_existant)` una lista. Los elementos pueden seguir compartidos.

```python
liste = [[1, 2], [3, 4]]
tuple_converti = tuple(liste)
liste[0].append(5)

assert tuple_converti[0] == [1, 2, 5]
assert tuple_converti[0] is liste[0]
```

Cambiar de contenedor no copia independientemente todos los objetos internos. Una copia profunda puede ser adecuada si el modelo requiere independencia y los objetos la admiten.

## Elegir para tu programa

Empieza con listas para compras, colas de tareas o series que crecen. Las tuplas suelen servir para coordenadas, dimensiones y varios resultados. Decide por significado y operaciones. Si aparece un problema de rendimiento medido, prueba datos reales antes de cambiar. Consulta [secuencias](https://docs.python.org/es/3.13/library/stdtypes.html#sequence-types-list-tuple-range), [listas](/es/cours/listes-python/) y [tuplas](/es/cours/tuples-python/).
