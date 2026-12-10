---
title: "Tuplas Python: creación, acceso y desempaquetado"
description: "Comprende las tuplas Python con ejemplos probados: tuplas vacías y de un elemento, índices, desempaquetado, inmutabilidad y devolución de varios valores."
category: cours
label: "Lección 07 · Tuplas"
minutes: 9
order: 7
published: 2026-12-09
updated: 2026-12-09
related: [listes-python, python-reference-complete]
locale: es
translationKey: tuples-python
---
Una tupla es una secuencia ordenada cuyas posiciones no cambian después de crearla. Agrupa valores relacionados, como dimensiones de una imagen o varias medidas.

## Crear una tupla vacía o con elementos

```python
vide = ()
dimensions = (1280, 720)
une_valeur = (1280,)

assert isinstance(vide, tuple)
assert len(dimensions) == 2
assert isinstance(une_valeur, tuple)
```

La coma es imprescindible en una tupla de un elemento: `(1280)` es un entero entre paréntesis y `(1280,)` es una tupla. También puedes escribir `dimensions = 1280, 720`; los paréntesis suelen aclarar la agrupación.

## Leer elementos y extraer un corte

```python
mesures = (12, 18, 25, 31)

assert mesures[0] == 12
assert mesures[-1] == 31
assert mesures[1:3] == (18, 25)
assert len(mesures) == 4
assert 25 in mesures
```

Los índices empiezan en cero y los negativos cuentan desde el final. Un corte excluye el límite final y crea otra tupla. `count` cuenta apariciones; `index` devuelve la primera posición y produce `ValueError` si no encuentra el valor.

## Comprender la inmutabilidad

Asignar a `mesures[0]` produce `TypeError`. `mesures + (40,)` crea otra tupla que puedes asociar al mismo nombre. Una tupla sí puede contener un objeto modificable:

```python
commande = ("carnet", ["bleu"])
commande[1].append("vert")

assert commande[1] == ["bleu", "vert"]
```

Las posiciones siguen apuntando a los mismos objetos, aunque la lista interna haya cambiado. Para ser clave de un diccionario, todos sus elementos deben ser hashables. Una tupla de números sirve; una que contiene una lista no.

## Desempaquetar valores

```python
dimensions = (1280, 720)
largeur, hauteur = dimensions
assert largeur == 1280
assert hauteur == 720

premier, *milieu, dernier = (3, 6, 9, 12)
assert premier == 3
assert milieu == [6, 9]
assert dernier == 12
```

La cantidad de nombres debe coincidir con la de elementos, salvo cuando un nombre con `*` recoge el resto en una lista. También puedes intercambiar valores con `largeur, hauteur = hauteur, largeur`.

## Devolver varios resultados

```python
def analyser(notes):
    if not notes:
        raise ValueError("Au moins une note est nécessaire")
    return min(notes), max(notes)

minimum, maximum = analyser([13, 8, 17])
assert (minimum, maximum) == (8, 17)
```

La expresión después de `return` construye una tupla. El llamante puede conservarla entera o desempaquetarla. Si hay muchos valores, una clase o estructura con campos nombrados puede aclarar su significado.

## Convertir entre lista y tupla

```python
initial = (2, 4)
modifiable = list(initial)
modifiable.append(6)
final = tuple(modifiable)

assert initial == (2, 4)
assert final == (2, 4, 6)
```

La conversión copia superficialmente la estructura externa; los objetos modificables internos pueden seguir compartidos.

## Practicar

Consulta la [comparación de lista y tupla](/es/tutoriels/liste-ou-tuple-python/). Escribe una función que reciba `(1, 4)` y `(5, 9)` y devuelva el desplazamiento `(4, 5)`. Prueba también puntos iguales. Amplía con [Python Doctor](https://python.doctor/page-apprendre-tuples-tuple-python) y la [documentación oficial](https://docs.python.org/es/3.13/tutorial/datastructures.html#tuples-and-sequences).
