---
title: "Python mini-project: analyse grades and export JSON"
description: "Build a complete Python mini-project: validate grades, calculate an average and export a JSON report with downloadable code and built-in checks."
category: tutoriels
label: "Tutorial · Guided mini-project"
minutes: 15
order: 13
published: 2026-12-09
updated: 2026-12-09
related: [fonctions-python, python-reference-complete]
locale: en
translationKey: mini-projet-notes-json-python
---
Connect lists, dictionaries, conditions, functions and files by generating a report from three grades and saving it as JSON. The program uses only the Python 3 standard library.

## Define the expected result

Grades `14`, `8` and `17` have a mean of `13`, minimum `8`, maximum `17`, and two passing grades at the threshold `10`. Each record has a text name and a numeric grade from `0` to `20`. Invalid input is rejected before a report is written.

## Prepare and run the project

Download the code using the button above and extract it into a dedicated working folder. Open a terminal there. Run `py exemple-01.py` on Windows or `python3 exemple-01.py` on macOS or Linux. Execution creates or replaces `resultats.json` beside the script, so use a folder where this output belongs with your project.

## The complete program

`analyser_notes` validates the records and returns the report. The main block supplies data, checks the result and writes the JSON.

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

## Understand the program's decisions

Validation precedes calculation so every grade belongs in a consistent report. Booleans are explicitly considered because `bool` is in Python's integer hierarchy. `math.isfinite` rejects values such as `NaN` that would spoil the statistics.

Names are cleaned with `strip`. Each record stays separate, so people with the same name are not merged. The function returns a dictionary independently of file writing, allowing the calculation to be reused with another output format. `ensure_ascii=False` preserves readable accented characters. Reading the file back verifies that the saved data matches the report.

## Extend the project

Add a fourth grade of `9`: the mean becomes `12` and the pass count remains `2`. Try a grade of `20`, an empty name and an empty record list. Next, read records from JSON, choose an output path through a command-line argument and add `unittest` tests. The [complete Python reference](/en/guides/python-reference-complete/) connects the concepts. See the [json](https://docs.python.org/3.13/library/json.html) and [statistics](https://docs.python.org/3.13/library/statistics.html) documentation.
