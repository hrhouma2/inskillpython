---
title: "Miniproyecto Python: analizar notas y exportar JSON"
description: "Construye un proyecto Python completo: valida notas, calcula una media y exporta un informe JSON con código descargable y comprobaciones integradas."
category: tutoriels
label: "Tutorial · Miniproyecto guiado"
minutes: 15
order: 13
published: 2026-12-09
updated: 2026-12-09
related: [fonctions-python, python-reference-complete]
locale: es
translationKey: mini-projet-notes-json-python
---
Combina listas, diccionarios, condiciones, funciones y archivos creando un informe de tres notas y guardándolo en JSON. Solo necesitas la biblioteca estándar.

## Definir el resultado esperado

Las notas `14`, `8` y `17` tienen media `13`, mínimo `8`, máximo `17` y dos aprobados con el umbral `10`. Cada ficha tiene un nombre textual y una nota de `0` a `20`. Las entradas inválidas se rechazan antes de guardar.

## Preparar y ejecutar el proyecto

Descarga el código con el botón superior y descomprímelo en una carpeta de trabajo dedicada. Desde allí, ejecuta `py exemple-01.py` en Windows o `python3 exemple-01.py` en macOS o Linux. Crea o reemplaza `resultats.json` junto al script; utiliza una carpeta adecuada para ese resultado.

## El programa completo

`analyser_notes` valida las fichas y devuelve el informe. El bloque principal proporciona datos, comprueba el resultado y escribe JSON.

```python
import json
import math
from pathlib import Path


def analyser_notes(dossiers):
    """Valide les dossiers et calcule un bilan de notes sur vingt."""
    if not dossiers:
        raise ValueError("Ajoutez au moins une note")

    notes = []
    apprenants = []
    for dossier in dossiers:
        if not isinstance(dossier, dict):
            raise ValueError("Chaque dossier doit être un dictionnaire")

        prenom = dossier.get("prenom")
        note = dossier.get("note")
        if not isinstance(prenom, str) or not prenom.strip():
            raise ValueError("Le prénom doit contenir du texte")
        if (
            isinstance(note, bool)
            or not isinstance(note, (int, float))
            or not math.isfinite(note)
            or not 0 <= note <= 20
        ):
            raise ValueError("La note doit être un nombre fini entre 0 et 20")

        notes.append(note)
        apprenants.append({"prenom": prenom.strip(), "note": note})

    return {
        "effectif": len(notes),
        "moyenne": round(sum(notes) / len(notes), 2),
        "minimum": min(notes),
        "maximum": max(notes),
        "reussites": sum(note >= 10 for note in notes),
        "apprenants": apprenants,
    }


if __name__ == "__main__":
    dossiers = [
        {"prenom": "Lina", "note": 14},
        {"prenom": "Sam", "note": 8},
        {"prenom": "Noé", "note": 17},
    ]
    bilan = analyser_notes(dossiers)
    assert bilan["moyenne"] == 13
    assert bilan["effectif"] == 3
    assert bilan["reussites"] == 2
    assert analyser_notes([{"prenom": "Test", "note": 0}])["minimum"] == 0

    for note_invalide in (-1, 21, True, float("nan")):
        try:
            analyser_notes([{"prenom": "Test", "note": note_invalide}])
        except ValueError:
            pass
        else:
            raise AssertionError("Une note invalide a été acceptée")

    chemin = Path(__file__).with_name("resultats.json")
    chemin.write_text(
        json.dumps(bilan, ensure_ascii=False, indent=2, allow_nan=False),
        encoding="utf-8",
    )
    bilan_relu = json.loads(chemin.read_text(encoding="utf-8"))
    assert bilan_relu == bilan
    print(f"Moyenne = {bilan['moyenne']:.2f}")
    print(f"Réussites = {bilan['reussites']}/{bilan['effectif']}")
```

```text
Moyenne = 13.00
Réussites = 2/3
```

## Comprender las decisiones

La validación precede al cálculo para obtener un informe coherente. Los booleanos se tratan explícitamente porque `bool` forma parte de la jerarquía de enteros. `math.isfinite` descarta `NaN` y otros valores no finitos.

`strip` limpia los nombres y cada ficha sigue siendo independiente, incluso con nombres iguales. La función devuelve un diccionario sin depender de escribir archivos, así puedes reutilizar el cálculo. `ensure_ascii=False` mantiene legibles los caracteres. La lectura final verifica que los datos guardados coincidan.

## Ampliar el proyecto

Añade una nota de `9`: la media pasa a `12` y los aprobados siguen siendo `2`. Prueba `20`, nombre vacío y lista vacía. Después lee fichas de JSON, elige la ruta de salida mediante argumentos y añade pruebas con `unittest`. Repasa la [referencia completa](/es/guides/python-reference-complete/), [json](https://docs.python.org/es/3.13/library/json.html) y [statistics](https://docs.python.org/es/3.13/library/statistics.html).
