---
title: Mini-projet Python — analyser des notes et exporter en JSON
description: Construisez un mini-projet Python complet. Validez des notes, calculez une moyenne et exportez un bilan JSON avec le code téléchargeable et des tests.
category: tutoriels
label: Tutoriel · Mini-projet guidé
minutes: 15
order: 13
published: 2026-12-09
updated: 2026-12-09
related: [fonctions-python, python-reference-complete]
---
Ce mini-projet relie les listes, les dictionnaires, les conditions, les fonctions et les fichiers. Vous allez construire un bilan à partir de trois notes, puis l’enregistrer en JSON. Le programme utilise uniquement la bibliothèque standard de Python 3.

## Définir le résultat attendu

Nos trois apprenants possèdent les notes `14`, `8` et `17`. La moyenne attendue est `13`. La note minimale est `8`, la maximale est `17` et deux personnes atteignent le seuil de réussite fixé à `10`.

Chaque entrée possède un prénom textuel et une note numérique entre `0` et `20`. Le programme signale une entrée invalide avant d’écrire le bilan.

## Préparer et lancer le projet

Téléchargez le code avec le bouton en haut de cette page, puis décompressez l’archive dans un dossier de travail. Ouvrez un terminal dans ce dossier. Sous Windows, lancez `py exemple-01.py`. Sous macOS et Linux, utilisez `python3 exemple-01.py`.

L’exécution crée ou remplace le fichier `resultats.json` dans le dossier du script. Utilisez un dossier de travail dédié pour garder ce résultat avec votre code.

## Le programme complet

La fonction `analyser_notes` valide les entrées et construit le bilan. Le bloc principal lui fournit des données, vérifie le résultat, puis écrit le JSON.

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

## Comprendre les décisions du programme

La validation précède le calcul pour que chaque note participe à un bilan cohérent. Un booléen est traité explicitement, car `bool` appartient à la hiérarchie des entiers en Python. `math.isfinite` écarte notamment une valeur `NaN`, qui pourrait fausser les statistiques.

Le prénom est nettoyé avec `strip`. Le programme conserve chaque dossier comme une entrée distincte. Deux personnes peuvent donc porter le même prénom sans que leurs notes soient fusionnées.

La fonction renvoie un dictionnaire indépendant de l’écriture du fichier. Vous pouvez réutiliser ce calcul dans un autre programme, puis choisir un autre format de sortie. `ensure_ascii=False` garde les accents lisibles dans le JSON. La relecture finale vérifie que les données enregistrées correspondent au bilan.

## Faire évoluer le mini-projet

Ajoutez une quatrième note égale à `9`. La nouvelle moyenne doit être `12` et le nombre de réussites doit rester égal à `2`. Essayez ensuite une note de `20`, un prénom vide et une liste de dossiers vide pour observer les validations.

Vous pouvez ensuite lire les dossiers depuis un fichier JSON, ajouter un argument de ligne de commande pour sélectionner la sortie et créer des tests avec `unittest`. La [grande fiche Python](/guides/python-reference-complete/) regroupe les notions correspondantes.

La [documentation de json](https://docs.python.org/3/library/json.html) explique la sérialisation. La [documentation de statistics](https://docs.python.org/3/library/statistics.html) présente d’autres calculs statistiques que vous pourrez ajouter au bilan.
