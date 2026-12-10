---
title: "Corregir errores de indentación en Python"
description: "Comprende IndentationError y TabError en Python. Localiza espacios que faltan, ramas desalineadas y mezclas de tabulaciones con espacios."
category: tutoriels
label: "Tutorial · Depuración"
minutes: 6
order: 8
published: 2026-12-09
updated: 2026-12-09
related: [conditions-python, boucles-python]
locale: es
translationKey: indentation-python
---
La indentación define los bloques Python. Las instrucciones de una condición, bucle o función empiezan más a la derecha. Un error puede impedir ejecutar o cambiar el comportamiento.

## Comprender el mensaje

`IndentationError` indica una estructura inesperada: quizá falta un bloque o sobra un desplazamiento. `TabError` señala tabulaciones y espacios incoherentes que pueden parecer iguales en el editor. Lee la línea indicada y la anterior; una línea terminada en dos puntos suele introducir un bloque.

## Indentar después de los dos puntos

Después de `if`, `for`, `while` o `def` debe haber un bloque. La convención habitual usa cuatro espacios por nivel.

```python
score = 12

if score >= 10:
    print("Validé")
    print("Vous pouvez continuer")

print("Fin du programme")
```

Los dos primeros `print` dependen de la condición. El último vuelve al nivel externo y siempre se ejecuta. Se muestran los tres mensajes.

## Alinear las ramas

`else` y `elif` se alinean con su `if`, mientras sus instrucciones llevan un nivel adicional.

```python
stock = 0

if stock > 0:
    print("En stock")
else:
    print("À réapprovisionner")
```

Muestra `À réapprovisionner`. Si `else` se alineara con el primer `print`, Python no podría asociarlo correctamente al `if`.

## Revisar los espacios del editor

Activa la visualización del espacio en blanco, configura Tab para insertar cuatro espacios y convierte tabulaciones si el editor lo permite. Selecciona y realinea el bloque. Una sola línea mal situada puede causar el error. Conserva una copia de los archivos desconocidos y vuelve a ejecutar después de corregir.

## Detectar un bloque válido mal situado

Un código válido puede situar una instrucción en el bloque equivocado.

```python
valeurs = [2, 3, 5]
total = 0

for valeur in valeurs:
    total += valeur

print(total)
assert total == 10
```

El total final se muestra una vez. Mover `print(total)` dentro mostraría `2`, `5` y `10`. Ambas versiones son válidas, pero expresan intenciones distintas. [PEP 8 recomienda cuatro espacios](https://peps.python.org/pep-0008/#indentation). Practica con [los bucles](/es/cours/boucles-python/).
