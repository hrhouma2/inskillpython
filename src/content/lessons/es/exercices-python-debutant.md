---
title: "15 ejercicios de Python para principiantes con pistas y soluciones"
description: "Practica con 15 ejercicios resueltos de Python: cálculos, condiciones, cadenas, bucles, listas, diccionarios, funciones y JSON, con resultados comprobados."
category: exercices
label: "Taller · Fundamentos"
minutes: 50
order: 22
published: 2026-12-09
updated: 2026-12-09
related: ["boucle-for-python", "mini-projet-notes-json-python"]
locale: es
translationKey: exercices-python-debutant
---
Avanza desde cálculos sencillos hasta colecciones y funciones. Intenta cada problema antes de abrir la solución. Los programas son independientes y usan la biblioteca estándar. Descarga todos los archivos con el botón superior.

## Antes de empezar

Aprende a [ejecutar un archivo](/es/cours/installer-python/) y usar [variables](/es/cours/variables-types-python/). Después necesitarás [bucles](/es/cours/boucles-python/), [listas](/es/cours/listes-python/) y [funciones](/es/cours/fonctions-python/). Predice el resultado, cambia las entradas y prueba los límites. Las aserciones explicitan las suposiciones de cada solución.

## Ejercicio 1 — calcular una duración

Calcula los minutos totales de practicar 20 minutos diarios durante 7 días.

<details><summary>Pista</summary>

Multiplica la duración diaria por la cantidad de días.

</details>

<details><summary>Ver la solución explicada</summary>

```python
minutes = 20 * 7
assert minutes == 140
print(minutes)
```

```text
140
```

Conserva el resultado numérico hasta mostrarlo. Prueba después 15 minutos durante 4 días.

</details>

## Ejercicio 2 — convertir una temperatura

Convierte 25 grados Celsius a Fahrenheit con C × 9 / 5 + 32.

<details><summary>Pista</summary>

Guarda el cálculo en una variable y aplica formato solo al mostrarlo.

</details>

<details><summary>Ver la solución explicada</summary>

```python
celsius = 25
fahrenheit = celsius * 9 / 5 + 32
assert fahrenheit == 77
print(f"{fahrenheit:.1f}")
```

```text
77.0
```

Comprueba también cero Celsius: debe dar 32 Fahrenheit.

</details>

## Ejercicio 3 — identificar un número par

Devuelve True para enteros pares, incluidos cero y los enteros negativos.

<details><summary>Pista</summary>

Usa el resto de dividir por dos.

</details>

<details><summary>Ver la solución explicada</summary>

```python
def is_even(number):
    return number % 2 == 0

assert is_even(0)
assert is_even(-4)
assert not is_even(7)
print(is_even(12))
```

```text
True
```

El booleano devuelto puede reutilizarse en una condición.

</details>

## Ejercicio 4 — encontrar el máximo

Encuentra el mayor entre 8, 3 y 12 mediante condiciones.

<details><summary>Pista</summary>

Conserva el mejor candidato y compara los siguientes valores.

</details>

<details><summary>Ver la solución explicada</summary>

```python
values = [8, 3, 12]
largest = values[0]
for value in values[1:]:
    if value > largest:
        largest = value
assert largest == 12
print(largest)
```

```text
12
```

La inicialización supone una lista no vacía. La función incorporada max también calcula el máximo.

</details>

## Ejercicio 5 — contar vocales

Cuenta a, e, i, o y u en Programming, sin distinguir mayúsculas.

<details><summary>Pista</summary>

Convierte a minúsculas y comprueba la pertenencia a esas letras.

</details>

<details><summary>Ver la solución explicada</summary>

```python
text = "Programming"
count = 0
for letter in text.lower():
    if letter in "aeiou":
        count += 1
assert count == 3
print(count)
```

```text
3
```

La definición solo incluye esas cinco letras; adapta la regla para otro alfabeto.

</details>

## Ejercicio 6 — comprobar un palíndromo

Comprueba si Kayak se lee igual en ambos sentidos, ignorando mayúsculas y espacios exteriores.

<details><summary>Pista</summary>

Compara la cadena limpia con su segmento invertido.

</details>

<details><summary>Ver la solución explicada</summary>

```python
def is_palindrome(text):
    normalized = text.strip().casefold()
    return normalized == normalized[::-1]

assert is_palindrome(" Kayak ")
assert not is_palindrome("Python")
print(is_palindrome("Kayak"))
```

```text
True
```

Los espacios interiores y la puntuación permanecen. Define otra normalización para frases completas.

</details>

## Ejercicio 7 — sumar valores positivos

Suma únicamente los valores estrictamente positivos de [3, -2, 0, 5].

<details><summary>Pista</summary>

Inicia un total y añade un valor solo si es positivo.

</details>

<details><summary>Ver la solución explicada</summary>

```python
values = [3, -2, 0, 5]
total = 0
for value in values:
    if value > 0:
        total += value
assert total == 8
print(total)
```

```text
8
```

Una lista vacía o totalmente negativa debe dejar el total en cero.

</details>

## Ejercicio 8 — filtrar números pares

Construye una nueva lista de pares a partir de [1, 2, 3, 4, 5, 6].

<details><summary>Pista</summary>

Una comprensión combina la iteración y una condición.

</details>

<details><summary>Ver la solución explicada</summary>

```python
values = [1, 2, 3, 4, 5, 6]
even = [value for value in values if value % 2 == 0]
assert even == [2, 4, 6]
assert len(values) == 6
print(even)
```

```text
[2, 4, 6]
```

La lista original no cambia. Prueba también una lista vacía.

</details>

## Ejercicio 9 — quitar duplicados en orden

Quita los duplicados de [3, 1, 3, 2, 1], conservando la primera aparición.

<details><summary>Pista</summary>

Las claves de diccionario son únicas y mantienen el orden de inserción.

</details>

<details><summary>Ver la solución explicada</summary>

```python
values = [3, 1, 3, 2, 1]
unique = list(dict.fromkeys(values))
assert unique == [3, 1, 2]
print(unique)
```

```text
[3, 1, 2]
```

Los elementos deben ser hashables. Las listas anidadas requieren otro método.

</details>

## Ejercicio 10 — contar palabras

Cuenta los grupos separados por espacios en Python rend les idées concrètes.

<details><summary>Pista</summary>

split sin argumento agrupa los espacios consecutivos.

</details>

<details><summary>Ver la solución explicada</summary>

```python
text = "Python rend les idées concrètes"
words = text.split()
assert len(words) == 5
assert "   ".split() == []
print(len(words))
```

```text
5
```

Son grupos delimitados por espacios; no es un análisis lingüístico de la puntuación.

</details>

## Ejercicio 11 — contar cada palabra

Construye un diccionario de frecuencias para code test code python test code.

<details><summary>Pista</summary>

Usa get con valor predeterminado cero antes de incrementar.

</details>

<details><summary>Ver la solución explicada</summary>

```python
counts = {}
for word in "code test code python test code".split():
    counts[word] = counts.get(word, 0) + 1
assert counts == {"code": 3, "test": 2, "python": 1}
print(counts)
```

```text
{'code': 3, 'test': 2, 'python': 1}
```

El orden mostrado sigue la primera aparición de cada clave. Prueba una cadena vacía.

</details>

## Ejercicio 12 — calcular una media

Escribe una función de media que rechace una lista vacía.

<details><summary>Pista</summary>

Comprueba si está vacía antes de dividir la suma por la cantidad de elementos.

</details>

<details><summary>Ver la solución explicada</summary>

```python
def average(values):
    if not values:
        raise ValueError("At least one value is required")
    return sum(values) / len(values)

assert average([10, 14, 18]) == 14
assert average([7]) == 7
try:
    average([])
except ValueError:
    pass
else:
    raise AssertionError("An empty list was accepted")
print(average([10, 14, 18]))
```

```text
14.0
```

La excepción hace explícito el caso vacío; inventar un cero cambiaría el significado de los datos.

</details>

## Ejercicio 13 — devolver mínimo y máximo

Devuelve los dos extremos de [8, 3, 12] y desempaqueta el resultado.

<details><summary>Pista</summary>

Una función puede devolver una tupla de dos elementos.

</details>

<details><summary>Ver la solución explicada</summary>

```python
def extremes(values):
    if not values:
        raise ValueError("At least one value is required")
    return min(values), max(values)

low, high = extremes([8, 3, 12])
assert (low, high) == (3, 12)
print(low, high)
```

```text
3 12
```

Los nombres corresponden a las posiciones de la tupla. Prueba también un solo elemento.

</details>

## Ejercicio 14 — filtrar registros

De tres registros de notas, muestra los nombres cuya nota sea al menos 10.

<details><summary>Pista</summary>

Recorre los diccionarios y comprueba el campo de la nota.

</details>

<details><summary>Ver la solución explicada</summary>

```python
records = [
    {"name": "Lina", "score": 14},
    {"name": "Sam", "score": 8},
    {"name": "Noe", "score": 10},
]
passed = [row["name"] for row in records if row["score"] >= 10]
assert passed == ["Lina", "Noe"]
print(passed)
```

```text
['Lina', 'Noe']
```

La comparación incluye 10. Una lista de registros conserva personas con nombres iguales.

</details>

## Ejercicio 15 — intercambiar datos JSON

Convierte a JSON un informe con un nombre árabe y notas, y vuelve a interpretarlo.

<details><summary>Pista</summary>

Usa json.dumps y json.loads, conservando los caracteres Unicode legibles.

</details>

<details><summary>Ver la solución explicada</summary>

```python
import json

report = {"name": "لينا", "scores": [14, 17]}
text = json.dumps(report, ensure_ascii=False)
restored = json.loads(text)
assert restored == report
assert "لينا" in text
print(restored["name"])
```

```text
لينا
```

El programa trabaja en memoria; el proyecto guiado enseña después a escribir archivos.

</details>

## Tu siguiente programa

Combina tres ejercicios en funciones. Construye un programa que lea registros, calcule un informe y conserve los resultados. Sigue el [proyecto de notas y JSON](/es/tutoriels/mini-projet-notes-json-python/) o practica con [40 patrones](/es/exercices/motifs-python/).
