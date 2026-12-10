---
title: "input en Python: leer texto, convertir y validar números"
description: "Lee datos con input en Python, convierte enteros y valida entradas. Ejemplos interactivos, reintentos y errores de conversión explicados."
category: cours
label: "Lección 08 · Entrada del usuario"
minutes: 12
order: 8
published: 2026-12-09
updated: 2026-12-09
related: ["variables-types-python", "exceptions-python"]
exampleInputs: {"1": " Lina \n", "2": "4\n", "4": "abc\n-1\n3\n"}
locale: es
translationKey: input-python
---
`input()` lee una línea de la terminal y devuelve una cadena. Antes de calcular, convierte y valida el valor. Repasa [variables](/es/cours/variables-types-python/) y [condiciones](/es/cours/conditions-python/).

## Leer texto con input

Guarda el ejemplo como `.py` y ejecútalo en una terminal. Cuando aparezca `Name:`, escribe `Lina` y pulsa Enter.

```python
name = input("Name: ").strip()
print(f"Hello {name}!")
```

El resultado final es `Hello Lina!`. `strip()` quita espacios de los extremos. El argumento de `input` es el mensaje; el valor devuelto no incluye el salto de línea final. Pulsar Enter directamente puede producir una cadena vacía.

## Convertir una entrada en entero

Introduce `4`. La conversión ocurre antes de multiplicar.

```python
quantity = int(input("Quantity: "))
print(f"Total = {quantity * 3}")
```

El resultado es `Total = 12`. Sin `int`, la entrada sería texto: `"4" * 3` da `"444"`. `int` no acepta directamente `"4.5"`. Si se exige una cantidad entera, informa del error en vez de eliminar silenciosamente los decimales.

## Validar antes de calcular

Una conversión correcta puede producir un valor prohibido, como una cantidad negativa. Separa la regla de validación de la lectura para probarla por sí sola.

```python
def read_positive_integer(text):
    try:
        value = int(text.strip())
    except ValueError as error:
        raise ValueError("Enter an integer") from error
    if value < 0:
        raise ValueError("Enter zero or a positive integer")
    return value

assert read_positive_integer(" 12 ") == 12
assert read_positive_integer("0") == 0
for invalid in ["abc", "3.5", "-1", ""]:
    try:
        read_positive_integer(invalid)
    except ValueError:
        pass
    else:
        raise AssertionError("Invalid input was accepted")
print("Validation OK")
```

Comprueba un positivo, cero y cuatro entradas inválidas y muestra `Validation OK`. `ValueError` representa texto incompatible o incumplimiento de la regla. La [lección de excepciones](/es/cours/exceptions-python/) explica cómo tratarla.

## Pedir otro valor después de un error

Prueba `abc`, después `-1` y finalmente `3`.

```python
while True:
    text = input("Quantity: ")
    try:
        quantity = int(text)
    except ValueError:
        print("An integer is required")
        continue
    if quantity < 0:
        print("The quantity must be zero or positive")
        continue
    break

print(f"Accepted = {quantity}")
```

Rechaza los dos primeros y muestra `Accepted = 3`. `continue` reinicia la vuelta; `break` sale tras validar. `Ctrl+C` suele interrumpir el programa. El fin de la entrada sin una línea produce `EOFError`, que debes tratar según tu aplicación.

## Errores habituales y ejercicio

Si la ventana se cierra enseguida, ejecuta desde una terminal ya abierta. Si el entorno no ofrece entrada interactiva, usa su terminal o consola adecuada. Convierte con `int` o `float`, no con `eval`. Define y valida la convención si usas coma decimal.

Acepta una edad entera de `0` a `120`. Prueba ambos extremos, texto vacío y `121`, y después conecta la función con `input`. Consulta la [documentación](https://docs.python.org/es/3.13/library/functions.html#input).
