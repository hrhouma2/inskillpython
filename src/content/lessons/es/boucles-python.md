---
title: "Bucles for y while en Python"
description: "Comprende los bucles for y while de Python. Recorre listas, utiliza range y calcula totales con ejemplos explicados y retos de práctica."
category: cours
label: "Lección 04 · Bucles"
minutes: 8
order: 4
published: 2026-12-09
updated: 2026-12-09
related: [boucle-for-python, listes-python, exercices-python-debutant]
locale: es
translationKey: boucles-python
---
Un bucle repite un bloque de instrucciones. `for` recorre los elementos de un iterable, como una lista. `while` repite mientras su condición sea verdadera.

## Recorrer una lista con for

```python
prenoms = ["Lina", "Sam", "Noé"]

for prenom in prenoms:
    print(f"Bonjour {prenom}")
```

Python asigna cada elemento a `prenom`. El bloque se ejecuta tres veces y muestra `Bonjour Lina`, `Bonjour Sam` y `Bonjour Noé`, uno por línea. Puedes cambiar `prenom` por otro nombre válido. `in` lo relaciona con la colección.

## Repetir con range

`range` proporciona enteros y excluye el límite final.

```python
for nombre in range(1, 4):
    print(nombre)
```

Muestra `1`, `2`, `3`. `range(3)` daría `0`, `1`, `2`. El tercer argumento define el paso: `range(0, 10, 2)` produce `0`, `2`, `4`, `6`, `8`.

## Calcular un total

Un acumulador conserva un resultado que cambia en cada vuelta. Inicialízalo antes del bucle.

```python
ventes = [12, 8, 15, 5]
total = 0

for vente in ventes:
    total += vente

print(total)
assert total == 40
```

El total es `40`. `total += vente` añade la venta actual. El `print` situado después muestra el resultado una vez y `assert` lo verifica. En otros programas puedes usar `sum(ventes)` directamente; el acumulador explica el proceso.

## Repetir mientras una condición sea verdadera

```python
compteur = 3

while compteur > 0:
    print(compteur)
    compteur -= 1

print("Départ !")
```

Se muestran `3`, `2`, `1` y `Départ !`. El contador baja hasta cero y la condición pasa a falsa. Comprueba siempre que `while` pueda terminar. Si el contador no cambia, este bucle es infinito; normalmente `Ctrl+C` interrumpe el programa en la terminal.

## Practicar con tres retos

Resuelve los [ejercicios de for](/es/exercices/boucle-for-python/). La [documentación de for y range](https://docs.python.org/es/3.13/tutorial/controlflow.html#for-statements) amplía los conceptos. Después estudia las [listas](/es/cours/listes-python/).
