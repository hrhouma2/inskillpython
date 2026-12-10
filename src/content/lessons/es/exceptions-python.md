---
title: "Excepciones Python: try, except, else y finally"
description: "Lee errores de Python y trata excepciones esperadas con try y except. Comprende ValueError, raise, else, finally y el encadenamiento de causas."
category: cours
label: "Lección 10 · Excepciones"
minutes: 12
order: 10
published: 2026-12-09
updated: 2026-12-09
related: ["input-python", "indentation-python"]
locale: es
translationKey: exceptions-python
---
Una excepción indica que una operación no terminó normalmente: una clave ausente, una conversión inválida o un archivo inaccesible. Usa `try` y un `except` específico cuando sepas cómo responder.

## Leer el error antes de corregirlo

La última línea del traceback suele indicar el tipo y el mensaje. Las anteriores muestran las llamadas y sus ubicaciones. Busca la operación que falló. `ValueError` señala un valor inadecuado, `TypeError` un tipo incorrecto, `KeyError` una clave ausente y `FileNotFoundError` un archivo no encontrado. Los errores de sintaxis o [indentación](/es/tutoriels/indentation-python/) pueden impedir empezar la ejecución.

## Tratar una conversión esperada

Pon en `try` la operación que puede fallar y captura el caso que sabes tratar.

```python
text = "twelve"
try:
    quantity = int(text)
except ValueError:
    print("The quantity must be an integer")
```

Muestra `The quantity must be an integer` y continúa. Mantén corto el bloque para localizar la causa. Evita `except:` sin tipo, que también atraparía eventos que quizá no quieras ocultar.

## Comprender else y finally

`else` se ejecuta si `try` termina sin excepción. `finally` se ejecuta al salir de la construcción, tanto si hay éxito como error.

```python
events = []
try:
    number = int("12")
except ValueError:
    events.append("invalid")
else:
    events.append(number * 2)
finally:
    events.append("finished")

assert events == [24, "finished"]
print(events)
```

El resultado es `[24, 'finished']`. Si falla `int`, `except` sustituye el cálculo, pero la operación final ocurre igual. Para cerrar archivos suele ser preferible `with`, que expresa la duración del recurso.

## Rechazar una entrada con raise

Un valor puede tener el tipo correcto y estar fuera del intervalo permitido. Comunica el rechazo al llamante.

```python
def validate_score(score):
    if isinstance(score, bool) or not isinstance(score, (int, float)):
        raise TypeError("A numeric score is required")
    if not 0 <= score <= 20:
        raise ValueError("The score must be between 0 and 20")
    return score

assert validate_score(14) == 14
for invalid in [-1, 21, float("nan")]:
    try:
        validate_score(invalid)
    except ValueError:
        pass
    else:
        raise AssertionError("An invalid score was accepted")
print("Scores checked")
```

Muestra `Scores checked`. Se rechazan explícitamente los booleanos porque `bool` es un subtipo de `int`; la comprobación también descarta `NaN`. Para validar entradas usa condiciones y `raise`, no solo afirmaciones que podrían desactivarse.

## Conservar la causa original

Al convertir un error técnico en uno útil para el llamante, `raise ... from ...` conserva la causa.

```python
def read_record(record):
    try:
        return int(record["quantity"])
    except KeyError as error:
        raise ValueError("The quantity field is missing") from error
    except ValueError as error:
        raise ValueError("The quantity field is not an integer") from error

assert read_record({"quantity": "3"}) == 3
try:
    read_record({})
except ValueError as error:
    assert isinstance(error.__cause__, KeyError)
    print(error)
```

Muestra `The quantity field is missing` y conserva el `KeyError` original. Otra rama trata la conversión inválida. Un tipo inesperado puede seguir propagando `TypeError`: capturar solo casos previstos deja claro el contrato.

## Ejercicio y buenas prácticas

Convierte texto en un entero entre `1` y `5`. Prueba `1`, `5`, `0`, `6`, texto vacío y `abc`. Mantén la validación separada de la interfaz y muestra mensajes en el llamante. Tras un error, pide de nuevo o detén la operación; evita seguir con datos incoherentes. Consulta [input](/es/cours/input-python/) y el [tutorial oficial](https://docs.python.org/es/3.13/tutorial/errors.html).
