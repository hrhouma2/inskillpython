---
title: "Caza errores de Python con tres contraejemplos"
description: "Encuentra una entrada que haga fallar una función de Python, redúcela a unos pocos valores y usa assert para detectar si el fallo vuelve a aparecer."
category: exercices
label: "Taller · Depuración"
minutes: 18
order: 25
published: 2026-12-27
updated: 2026-12-27
related: ["conditions-python", "boucle-for-python", "fonctions-python"]
locale: es
translationKey: chasse-aux-bugs-python
---
Un sensor envía dos lecturas. El contador indica una lectura válida, justo lo previsto. Sin embargo, se ha equivocado **dos veces**. ¿En qué paso puedes detectar el primer error?

Un **contraejemplo** es una entrada cuyo resultado contradice la regla esperada. Cada contador empieza en cero. Elige entre uno y seis valores del conjunto `-1`, `0` y `1`. Antes de cada intento, anota lo que debería ocurrir. Ejecuta los tres programas por separado con Python 3.

## 1. Descubrir los dos errores del sensor

Solo `-1` indica que falta una lectura. El cero es una medida válida. Con `[-1, 0]`, ¿cuántas lecturas válidas deberías tener en cada paso? Compara tu respuesta con las dos últimas columnas, que muestran el recuento obtenido y el esperado, en ese orden.

```python
def readings(xs):
    return sum(1 for x in xs if x)


xs = [-1, 0]
for end in range(1, len(xs) + 1):
    part = xs[:end]
    print(part, readings(part), sum(x >= 0 for x in part))
```

```text
[-1] 1 0
[-1, 0] 1 1
```

La condición `if x` acepta `-1` porque es distinto de cero y luego ignora `0`. Los errores se compensan. La primera fila basta para detectar el fallo. Prueba con `[0]` para aislar el segundo error. Sustituye `if x` por `if x >= 0` y verifica ambas entradas. En Python, sumar comparaciones cuenta las que son verdaderas.

## 2. Reducir un fallo de batería

La batería está vacía. La orden `-1` consume una unidad si queda energía, `1` añade una y `0` deja el nivel igual. Intentar descargar una batería vacía no genera deuda. Alguien suma todas las órdenes y aplica el límite inferior de cero solo al final. ¿Qué órdenes puedes borrar sin que desaparezca el fallo?

```python
from itertools import combinations


def charge(xs):
    level = 0
    for x in xs:
        level = max(0, level + x)
    return level


def reduce_case(xs):
    if max(0, sum(xs)) == charge(xs):
        return []
    for size in range(1, len(xs) + 1):
        for part in combinations(xs, size):
            if max(0, sum(part)) != charge(part):
                return list(part)
    return []


xs = [-1, -1, 1, 1, 0]
for case in (xs, reduce_case(xs)):
    print(case, max(0, sum(case)), charge(case))
```

```text
[-1, -1, 1, 1, 0] 0 2
[-1, 1] 0 1
```

La suma global da cero. Al aplicar el límite en cada paso, se conservan las dos unidades de carga. La función prueba cada orden por separado y después cada pareja. `combinations` respeta el orden original de las posiciones, aunque no sean consecutivas.

Basta la pareja `[-1, 1]`. La diferencia baja de dos a uno. Encontraste una de las secuencias más cortas que fallan **al borrar elementos de esta entrada**. La búsqueda no garantiza la misma diferencia ni el mínimo entre todas las entradas posibles. Invierte la pareja. ¿Por qué ahora ambos cálculos dan cero?

## 3. Hacer que falle una versión anterior

Durante un entrenamiento, solo `1` prolonga una racha de aciertos. Tanto `0` como `-1` la interrumpen. Buscamos la racha más larga. Con `[1, 0, 1]`, contar todos los aciertos daría dos. La primera prueba conserva este caso para detectar una regresión.

```python
def longest(xs):
    run = best = 0
    for x in xs:
        run = run + 1 if x == 1 else 0
        best = max(best, run)
    return best


assert longest([1, 0, 1]) == 1
assert longest([1, 1, -1]) == 2
assert longest([0, -1]) == 0
print(longest([1, 1, 0, 1]))
```

```text
2
```

Cambia `return best` por `return xs.count(1)`. Ejecuta el archivo sin optimización y verás un `AssertionError` en la primera prueba. Ahora intenta con `return run`. ¿Qué prueba detecta que se ha olvidado el récord? La segunda, porque la última orden corta una racha de dos. Recupera `return best` y añade una prueba donde la mejor racha termine en el último turno.

Repasa las [condiciones](/es/cours/conditions-python/) y consulta la [documentación de Python sobre assert](https://docs.python.org/3/reference/simple_stmts.html#the-assert-statement).
