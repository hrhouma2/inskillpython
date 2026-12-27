---
title: "Diccionario en Python — contar votos y resolver empates"
description: "Sigue cinco votos válidos en un diccionario de Python. Descubre por qué desaparecen tres, usa dict.get y comprueba los empates y los votos en blanco."
category: tutoriels
label: "Tutorial · Recuento de votos"
minutes: 14
order: 25
published: 2026-12-26
updated: 2026-12-26
related: [dictionnaires-python, parcourir-dictionnaire-python]
locale: es
translationKey: dictionnaire-compter-votes-python
---
El club elige el color de sus camisetas. Llegan seis respuestas y el primer programa anuncia un empate a un voto. Pero recuerdas haber visto Blue en la primera y la última papeleta. ¿Dónde están los demás votos?

## Decidir qué votos cuentan

Cada cadena de la lista representa una papeleta distinta. Dos personas pueden elegir el mismo color, así que conserva las repeticiones. Descarta las respuestas vacías y las que solo contienen espacios en blanco.

En el [diccionario de Python](/es/cours/dictionnaires-python/), la clave identifica el color y el valor guarda su número de votos. `strip()` quita los espacios de los extremos. `casefold()` permite comparar sin distinguir mayúsculas de minúsculas. Así, `" blue "` y `"Blue"` comparten la clave `"blue"`. La respuesta es libre y el programa no traduce los nombres. `"Blue"` y `"Bleu"` siguen siendo opciones distintas.

Los tres archivos del ZIP se ejecutan por separado. Antes de abrir el primero, cuenta a mano los votos válidos.

## Encontrar los tres votos perdidos

```python
votes = ["Blue", "Red", " blue ", "", "RED", "Blue"]
scores = {}

for vote in votes:
    cle = vote.strip().casefold()
    if not cle:
        continue
    scores[cle] = 1

print(scores)
print(sum(scores.values()))
```

```text
{'blue': 1, 'red': 1}
2
```

No aparece ningún error. Al leer la tercera papeleta, `scores[cle] = 1` reemplaza el 1 de `blue` por otro 1. Lo mismo ocurre con las papeletas quinta y sexta. Sabemos qué colores aparecen, pero hemos perdido su frecuencia.

`len(scores)` cuenta los colores distintos. En cambio, `sum(scores.values())` debería coincidir con el número de votos válidos, cinco en este caso. Una prueba en la que cada persona eligiera un color diferente no revelaría el fallo.

## Leer el valor anterior antes de sumar uno

```python
votes = ["Blue", "Red", " blue ", "", "RED", "Blue"]
scores = {}

for ligne, vote in enumerate(votes, start=1):
    cle = vote.strip().casefold()
    if not cle:
        continue
    avant = scores.get(cle, 0)
    scores[cle] = scores.get(cle, 0) + 1
    print(ligne, cle, avant, "->", scores[cle])

print(scores)
assert scores == {"blue": 3, "red": 2}
assert sum(scores.values()) == 5
```

```text
1 blue 0 -> 1
2 red 0 -> 1
3 blue 1 -> 2
5 red 1 -> 2
6 blue 2 -> 3
{'blue': 3, 'red': 2}
```

La línea `3 blue 1 -> 2` indica que la tercera papeleta eleva el contador azul de uno a dos. `enumerate` conserva la numeración original. Falta el 4 porque `continue` salta el voto en blanco.

Cuando llega un color nuevo, `scores.get(cle, 0)` devuelve cero sin insertar la clave. Python evalúa el lado derecho, suma uno y guarda el resultado. La variable `avant` conserva el valor anterior para mostrar el cambio. También puedes escribir `scores[cle] = avant + 1`. Si la clave aún no existe, `scores[cle] += 1` provoca un `KeyError`.

## Reto — ¿qué debe anunciar el club?

Llegan `" red "` y `"  "`. ¿Cuántos votos válidos hay ahora? El club quiere mostrar todos los colores que comparten el primer puesto en el mismo orden aunque se cuente primero el rojo. Decide también qué devolver si todas las papeletas están en blanco.

<details><summary>Ver el recuento, el programa completo y las pruebas</summary>

El rojo suma un voto. El blanco no cambia el total. Hay seis votos válidos, tres por color. Si todos votan en blanco, no hay ganador.

```python
def compter(votes):
    scores = {}
    for vote in votes:
        cle = vote.strip().casefold()
        if cle:
            scores[cle] = scores.get(cle, 0) + 1
    return scores


def gagnants(scores):
    if not scores:
        return []
    maximum = max(scores.values())
    return sorted(cle for cle, n in scores.items() if n == maximum)


votes = ["Blue", "Red", " blue ", "", "RED", "Blue"]
scores = compter(votes)
egalite = compter(votes + [" red ", "  "])
vide = compter(["", "   "])

for resultat in (scores, egalite, vide):
    print(resultat, gagnants(resultat))

assert gagnants(scores) == ["blue"]
assert egalite == {"blue": 3, "red": 3}
assert gagnants(egalite) == ["blue", "red"]
assert gagnants(compter(["Red"] + votes)) == ["blue", "red"]
assert gagnants(vide) == []
assert compter([]) == {}
assert compter(["Blue", "Blue", "BLUE"]) == {"blue": 3}
assert compter(["Blue", "Bleu"]) == {"blue": 1, "bleu": 1}
```

```text
{'blue': 3, 'red': 2} ['blue']
{'blue': 3, 'red': 3} ['blue', 'red']
{} []
```

`compter` crea un diccionario nuevo en cada llamada. Si está vacío, `gagnants` devuelve una lista vacía antes de llamar a `max`. En otro caso, busca la puntuación máxima y recorre `items()` para quedarse con todas las claves que la alcanzan. `sorted` fija el orden de presentación sin romper el empate.

Prueba `max(scores, key=scores.get)` en los dos recuentos empatados. Solo devuelve la primera clave encontrada con la puntuación máxima. La prueba que empieza por `["Red"]` muestra por qué ese atajo favorecería al primer color leído.

</details>

## Adaptar el programa a una lista cerrada

Si solo se permiten Blue y Red, añade un contador de respuestas desconocidas como `"Bleu"` después de descartar los blancos. Para `["Blue", "Bleu", " ", "RED"]`, debes obtener dos votos válidos, una respuesta desconocida y un voto en blanco. Las tres categorías deben sumar cuatro.

Practica cómo [recorrer el diccionario con items()](/es/tutoriels/parcourir-dictionnaire-python/) y consulta la documentación de Python sobre [casefold](https://docs.python.org/3.13/library/stdtypes.html#str.casefold), [dict.get](https://docs.python.org/3.13/library/stdtypes.html#dict.get) y [max](https://docs.python.org/3.13/library/functions.html#max).
