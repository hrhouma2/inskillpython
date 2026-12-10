---
title: "Diccionarios Python: crear, leer y modificar dict"
description: "Aprende dict, get, items y pop en Python. Crea un inventario, cuenta apariciones y organiza fichas con ejemplos verificados y ejercicios."
category: cours
label: "Lección 09 · Diccionarios"
minutes: 12
order: 9
published: 2026-12-09
updated: 2026-12-09
related: ["parcourir-dictionnaire-python", "listes-python"]
locale: es
translationKey: dictionnaires-python
---
Un diccionario `dict` relaciona claves con valores. Permite buscar información por nombre, como `name` o `score`, en lugar de por posición. Sus valores pueden tener tipos distintos.

## Crear un diccionario y leer un valor

Las llaves contienen pares separados por comas; dos puntos separan la clave del valor.

```python
profile = {"name": "Lina", "score": 14}
assert profile["name"] == "Lina"
assert profile.get("city", "unknown") == "unknown"
assert "city" not in profile
print(profile["score"])
```

Muestra `14`. Los corchetes producen `KeyError` si falta la clave. `get` devuelve un valor predeterminado sin añadirla; sin segundo argumento devuelve `None`. `in` comprueba la existencia de una clave.

## Añadir, reemplazar y eliminar

Asignar a una clave existente reemplaza su valor; una clave nueva añade una entrada.

```python
stock = {"notebook": 4, "pen": 8}
stock["notebook"] = 6
stock["eraser"] = 2
removed = stock.pop("pen")
assert removed == 8
assert stock == {"notebook": 6, "eraser": 2}
print(stock)
```

`pop` elimina y devuelve el valor. Los diccionarios conservan el orden de inserción; reemplazar no mueve la clave. Proporciona un valor predeterminado a `pop` para no generar una excepción si la clave falta.

## Recorrer claves y valores

Un bucle directo recorre claves. `items()` proporciona pares, `keys()` claves y `values()` valores.

```python
stock = {"notebook": 6, "eraser": 2}
for product, quantity in stock.items():
    print(f"{product}: {quantity}")

assert list(stock.keys()) == ["notebook", "eraser"]
assert sum(stock.values()) == 8
```

Muestra `notebook: 6` y `eraser: 2`. Las vistas reflejan los cambios del diccionario. Evita añadir o borrar claves durante el recorrido; guarda primero las claves que quieras eliminar.

## Contar apariciones

Cada palabra puede ser una clave cuyo contador aumenta al encontrarla.

```python
words = ["python", "code", "python", "test", "code", "python"]
counts = {}
for word in words:
    counts[word] = counts.get(word, 0) + 1

assert counts == {"python": 3, "code": 2, "test": 1}
print(counts)
```

`get(word, 0)` proporciona cero la primera vez. La asignación guarda el nuevo recuento. `collections.Counter` ofrece otra estructura de la biblioteca estándar para este trabajo.

## Organizar varias fichas

Una lista de diccionarios representa varias personas con los mismos campos. Cada diccionario es una ficha independiente.

```python
learners = [
    {"name": "Lina", "score": 14},
    {"name": "Sam", "score": 8},
]
passed = [record["name"] for record in learners if record["score"] >= 10]
assert passed == ["Lina"]
print(passed)
```

Personas con el mismo nombre siguen siendo entradas separadas. Si el nombre fuera la clave de un único diccionario, una nueva asignación reemplazaría la ficha anterior.

## Elegir claves y practicar

Las claves deben ser hashables: sirven cadenas, enteros y tuplas cuyos elementos también lo sean; no listas. `{}` crea un diccionario vacío y `set()` un conjunto vacío. Crea un inventario, añade un producto, aumenta una cantidad y muestra existencias inferiores a `3`. Prueba una clave ausente y un diccionario vacío. Continúa con [los recorridos](/es/tutoriels/parcourir-dictionnaire-python/) y la [documentación de dict](https://docs.python.org/es/3.13/library/stdtypes.html#mapping-types-dict).
