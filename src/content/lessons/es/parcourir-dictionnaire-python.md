---
title: "Recorrer un diccionario Python con items"
description: "Recorre claves y valores de diccionarios Python con items. Filtra entradas y utiliza continue y break mediante ejemplos autónomos y resultados explicados."
category: tutoriels
label: "Tutorial · Diccionarios"
minutes: 7
order: 11
published: 2026-12-09
updated: 2026-12-09
related: [boucles-python, boucle-for-python]
locale: es
translationKey: parcourir-dictionnaire-python
---
Un diccionario relaciona una clave con un valor, como el nombre de un producto con su cantidad. `items` permite recorrer ambos a la vez.

## Leer una clave y su valor

```python
stock = {"carnet": 8, "stylo": 0, "classeur": 3}

for produit, quantite in stock.items():
    print(f"{produit} = {quantite}")
```

Muestra `carnet = 8`, `stylo = 0` y `classeur = 3`. Cada vuelta proporciona un par que se desempaqueta en `produit` y `quantite`. `for produit in stock` recorre claves y `stock.values()` solo valores. Elige lo que necesites.

## Filtrar durante el recorrido

Una condición selecciona las entradas que quieres tratar.

```python
stock = {"carnet": 8, "stylo": 0, "classeur": 3}

for produit, quantite in stock.items():
    if quantite > 0:
        print(produit)
```

Muestra `carnet` y `classeur`. El filtro queda junto a la operación que controla. Un diccionario vacío no produce ninguna vuelta.

## Pasar a la siguiente entrada con continue

`continue` termina la vuelta actual y empieza la siguiente. Permite excluir pronto un caso dentro de un bloque largo.

```python
stock = {"carnet": 8, "stylo": 0, "classeur": 3}
disponibles = []

for produit, quantite in stock.items():
    if quantite == 0:
        continue
    disponibles.append(produit)

print(disponibles)
assert disponibles == ["carnet", "classeur"]
```

Al encontrar el bolígrafo, se pasa directamente al producto siguiente y no se añade ese elemento.

## Detener una búsqueda con break

`break` sale inmediatamente del bucle más cercano al encontrar el resultado.

```python
stock = {"carnet": 8, "stylo": 0, "classeur": 3}
produit_epuise = None

for produit, quantite in stock.items():
    if quantite == 0:
        produit_epuise = produit
        break

print(produit_epuise)
assert produit_epuise == "stylo"
```

El `None` inicial representa ausencia de resultado. Si varios productos están agotados, devuelve el primero en orden de inserción.

## Evitar cambiar claves durante el recorrido

Añadir o borrar claves al iterar puede producir un error. Reúne primero las claves y elimínalas en otra pasada. Consulta [técnicas de iteración](https://docs.python.org/es/3.13/tutorial/datastructures.html#looping-techniques) y practica con [for](/es/exercices/boucle-for-python/).
