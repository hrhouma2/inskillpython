---
title: "Miniproyecto Python: analizar notas y exportar JSON"
description: "Construye un proyecto Python completo: valida notas, calcula una media y exporta un informe JSON con código descargable y comprobaciones integradas."
category: tutoriels
label: "Tutorial · Miniproyecto guiado"
minutes: 15
order: 13
published: 2026-12-09
updated: 2026-12-26
related: [fonctions-python, python-reference-complete]
locale: es
translationKey: mini-projet-notes-json-python
---
Tras publicar las notas de tres estudiantes, llega un cuarto examen. Aya obtiene un `9` sobre `20`. Antes de ejecutar el programa, predice qué ocurrirá con la media, el número de aprobados y el porcentaje de aprobados. Solo necesitas la biblioteca estándar de Python 3.

## Definir el resultado esperado

Las notas `14`, `8` y `17` tienen media `13`, mínimo `8`, máximo `17` y dos aprobados con el umbral `10`. Cada ficha tiene un nombre textual y una nota de `0` a `20`. Las entradas inválidas se rechazan antes de guardar.

## Preparar y ejecutar el proyecto

Descarga el código con el botón superior y descomprímelo en una carpeta de trabajo dedicada. Desde allí, ejecuta `py exemple-01.py` en Windows o `python3 exemple-01.py` en macOS o Linux. Cada ejecución correcta crea o reemplaza `resultats.json` y `variante.json` junto al script. Usa una carpeta dedicada y los datos ficticios del ejemplo.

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
            or (isinstance(note, float) and not math.isfinite(note))
            or not 0 <= note <= 20
        ):
            raise ValueError("La note doit être un nombre fini entre 0 et 20")

        notes.append(note)
        apprenants.append({"prenom": prenom.strip(), "note": note})

    reussites = sum(note >= 10 for note in notes)
    return {
        "effectif": len(notes),
        "moyenne": round(sum(notes) / len(notes), 2),
        "minimum": min(notes),
        "maximum": max(notes),
        "reussites": reussites,
        "taux_reussite_pct": round(100 * reussites / len(notes), 2),
        "apprenants": apprenants,
    }


def exporter(bilan, fichier):
    chemin = Path(__file__).with_name(fichier)
    chemin.write_text(
        json.dumps(bilan, ensure_ascii=False, indent=2, allow_nan=False),
        encoding="utf-8",
    )
    if json.loads(chemin.read_text(encoding="utf-8")) != bilan:
        raise ValueError(f"JSON != bilan ({fichier})")
    print(f"{fichier} | {bilan['moyenne']:.2f} | "
          f"{bilan['reussites']}/{bilan['effectif']}")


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
    assert bilan["taux_reussite_pct"] == 66.67

    avec_aya = dossiers + [{"prenom": "Aya", "note": 9}]
    variante = analyser_notes(avec_aya)
    assert variante["moyenne"] == 12
    assert variante["effectif"] == 4
    assert variante["reussites"] == 2
    assert len(dossiers) == 3

    for note, reussites in [(0, 0), (9, 0), (10, 1), (20, 1)]:
        essai = analyser_notes([{"prenom": "Test", "note": note}])
        assert essai["reussites"] == reussites

    cas_invalides = [
        [],
        [{"prenom": "  ", "note": 10}],
        [{"prenom": "Test", "note": -1}],
        [{"prenom": "Test", "note": 21}],
        [{"prenom": "Test", "note": True}],
        [{"prenom": "Test", "note": float("nan")}],
    ]
    for cas in cas_invalides:
        try:
            analyser_notes(cas)
        except ValueError:
            pass
        else:
            raise AssertionError(f"Données invalides acceptées : {cas}")

    exporter(bilan, "resultats.json")
    exporter(variante, "variante.json")
```

```text
resultats.json | 13.00 | 2/3
variante.json | 12.00 | 2/4
```

## Comprender las decisiones

La validación precede al cálculo para obtener un informe coherente. Los booleanos se tratan explícitamente porque `bool` forma parte de la jerarquía de enteros. `math.isfinite` descarta `NaN` y otros valores no finitos.

`strip` limpia los nombres y cada ficha sigue siendo independiente, incluso con nombres iguales. La función devuelve un diccionario sin depender de escribir archivos, así puedes reutilizar el cálculo. `ensure_ascii=False` mantiene legibles los caracteres. La lectura final verifica que los datos guardados coincidan.

## Ampliar el proyecto

Abre los dos archivos y busca `apprenants`. Aya solo debe aparecer en `variante.json`. La expresión `dossiers + [...]` crea otra lista. Con `dossiers.append(...)` cambiarías la original y fallaría la comprobación `len(dossiers) == 3`.

**Dos aprobados en ambos informes. ¿Y el porcentaje?** Las tres primeras notas suman `39`. Con Aya, la media pasa a `48 / 4 = 12`. Siguen aprobando dos personas, pero el porcentaje baja del `66,7 %` (`2/3`) al `50 %` (`2/4`). La última columna del terminal muestra la fracción de cada grupo.

**Tu turno.** Conserva las tres primeras notas. En `avec_aya`, cambia el `9` de Aya por un `10`. ¿Por qué se detiene el programa si la nota es válida?

<details><summary>Diagnosticar el error y comprobar el informe</summary>

Aquí `AssertionError` indica que la prueba sigue esperando el resultado anterior. La suma es `49` y un `10` ya cuenta como aprobado. En las pruebas de `variante`, cambia el valor esperado de `moyenne` a `12.25` y el de `reussites` a `3`. Mantén `effectif` en `4`. Vuelve a ejecutar el programa. La última línea debe mostrar `variante.json | 12.25 | 3/4`.

Las pruebas se ejecutan antes de las dos llamadas a `exporter`. Si fallan, puede quedar un archivo antiguo. Comprueba el terminal antes de usar el JSON. Un `ValueError` de `analyser_notes` señala una entrada inválida, como un nombre con solo espacios. Las pruebas de `cas_invalides` capturan ese error a propósito.

</details>

Después lee fichas de JSON, elige la ruta de salida mediante argumentos y añade pruebas con `unittest`. Repasa la [referencia completa](/es/guides/python-reference-complete/), [json](https://docs.python.org/es/3.13/library/json.html) y [statistics](https://docs.python.org/es/3.13/library/statistics.html).
