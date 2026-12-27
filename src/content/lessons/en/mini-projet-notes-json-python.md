---
title: "Python mini-project: analyse grades and export JSON"
description: "Build a complete Python mini-project: validate grades, calculate an average and export a JSON report with downloadable code and built-in checks."
category: tutoriels
label: "Tutorial · Guided mini-project"
minutes: 15
order: 13
published: 2026-12-09
updated: 2026-12-26
related: [fonctions-python, python-reference-complete]
locale: en
translationKey: mini-projet-notes-json-python
---
A fourth student hands in a paper after three grades have been reported. Aya scores `9` out of `20`. Before running the program, predict what will happen to the mean, the number of passes and the pass rate. You only need the Python 3 standard library.

## Define the expected result

Grades `14`, `8` and `17` have a mean of `13`, minimum `8`, maximum `17`, and two passing grades at the threshold `10`. Each record has a text name and a numeric grade from `0` to `20`. Invalid input is rejected before a report is written.

## Prepare and run the project

Download the code using the button above and extract it into a dedicated working folder. Open a terminal there. Run `py exemple-01.py` on Windows or `python3 exemple-01.py` on macOS or Linux. Each successful run creates or replaces `resultats.json` and `variante.json` beside the script. Use a dedicated folder and the fictional grades in this example.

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

## Understand the program's decisions

Validation precedes calculation so every grade belongs in a consistent report. Booleans are explicitly considered because `bool` is in Python's integer hierarchy. `math.isfinite` rejects values such as `NaN` that would spoil the statistics.

Names are cleaned with `strip`. Each record stays separate, so people with the same name are not merged. The function returns a dictionary independently of file writing, allowing the calculation to be reused with another output format. `ensure_ascii=False` preserves readable accented characters. Reading the file back verifies that the saved data matches the report.

## Extend the project

Open the two files side by side. Under `apprenants`, Aya should appear only in `variante.json`. The expression `dossiers + [...]` builds a new list. Using `dossiers.append(...)` would change the original and fail the check `len(dossiers) == 3`.

**Two passes in both reports. What about the percentage?** The first three grades add up to `39`. With Aya, the mean becomes `48 / 4 = 12`. The number of passes stays at two while the pass rate falls from `2 / 3 ≈ 66.7%` to `2 / 4 = 50%`. The last column in the terminal gives you the fraction for each report.

**Try it.** Leave the first three grades alone. In `avec_aya`, change Aya’s `9` to `10`. Why does the program stop even though the new grade is valid?

<details><summary>Diagnose the error and check the new report</summary>

An `AssertionError` here means the test still expects the previous result. The grades now total `49` and `10` counts as a pass. Update the `variante` checks to expect `12.25` for `moyenne` and `3` for `reussites`. Keep `effectif` at `4`. Run the script again. The final line should read `variante.json | 12.25 | 3/4`.

The checks run before both calls to `exporter`, so a failed test can leave an old file on disk. Check the terminal before trusting the JSON. A `ValueError` from `analyser_notes` signals invalid input, such as a name made up of spaces. The `cas_invalides` tests catch that error deliberately.

</details>

Next, read records from JSON, choose an output path through a command-line argument and add `unittest` tests. The [complete Python reference](/en/guides/python-reference-complete/) connects the concepts. See the [json](https://docs.python.org/3.13/library/json.html) and [statistics](https://docs.python.org/3.13/library/statistics.html) documentation.
