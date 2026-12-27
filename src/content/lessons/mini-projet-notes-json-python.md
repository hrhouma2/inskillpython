---
title: Mini-projet Python — analyser des notes et exporter en JSON
description: Construisez un mini-projet Python complet. Validez des notes, calculez une moyenne et exportez un bilan JSON avec le code téléchargeable et des tests.
category: tutoriels
label: Tutoriel · Mini-projet guidé
minutes: 15
order: 13
published: 2026-12-09
updated: 2026-12-26
related: [fonctions-python, python-reference-complete]
---
Une copie arrive après la publication des résultats de trois élèves. Sa note est de `9` sur `20`. Avant de lancer le programme, prédisez ce qui changera dans la moyenne, le nombre de réussites et le taux de réussite. Vous utiliserez uniquement la bibliothèque standard de Python 3.

## Définir le résultat attendu

Nos trois apprenants possèdent les notes `14`, `8` et `17`. La moyenne attendue est `13`. La note minimale est `8`, la maximale est `17` et deux personnes atteignent le seuil de réussite fixé à `10`.

Chaque entrée possède un prénom textuel et une note numérique entre `0` et `20`. Le programme signale une entrée invalide avant d’écrire le bilan.

## Préparer et lancer le projet

Téléchargez le code avec le bouton en haut de cette page, puis décompressez l’archive dans un dossier de travail. Ouvrez un terminal dans ce dossier. Sous Windows, lancez `py exemple-01.py`. Sous macOS et Linux, utilisez `python3 exemple-01.py`.

Chaque exécution réussie crée ou remplace `resultats.json` et `variante.json` dans le dossier du script. Utilisez un dossier dédié avec les données fictives de cet exemple.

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

## Comprendre les décisions du programme

La validation précède le calcul pour que chaque note participe à un bilan cohérent. Un booléen est traité explicitement, car `bool` appartient à la hiérarchie des entiers en Python. `math.isfinite` écarte notamment une valeur `NaN`, qui pourrait fausser les statistiques.

Le prénom est nettoyé avec `strip`. Le programme conserve chaque dossier comme une entrée distincte. Deux personnes peuvent donc porter le même prénom sans que leurs notes soient fusionnées.

La fonction renvoie un dictionnaire indépendant de l’écriture du fichier. Vous pouvez réutiliser ce calcul dans un autre programme, puis choisir un autre format de sortie. `ensure_ascii=False` garde les accents lisibles dans le JSON. La relecture finale vérifie que les données enregistrées correspondent au bilan.

## Faire évoluer le mini-projet

Ouvrez les deux fichiers côte à côte. Cherchez `apprenants` dans chacun. Le prénom d’Aya doit apparaître uniquement dans `variante.json`. L’opération `dossiers + [...]` construit une nouvelle liste. Un appel à `dossiers.append(...)` modifierait la liste d’origine et ferait échouer le contrôle `len(dossiers) == 3`.

**Deux réussites dans chaque fichier, mais quel pourcentage ?** Au départ, les notes totalisent `39` points. Avec Aya, on passe à `48 / 4 = 12` de moyenne. Le nombre de réussites reste à deux, alors que le taux passe de `2 / 3 ≈ 66,7 %` à `2 / 4 = 50 %`. Comparez le champ `taux_reussite_pct` dans les deux fichiers. Il vaut 66,67 puis 50. La dernière colonne du terminal donne les fractions de départ.

**À vous de jouer.** Gardez les trois notes de départ. Dans `avec_aya`, remplacez le `9` d’Aya par `10`. Pourquoi le programme s’arrête-t-il alors que la note est valide ?

<details><summary>Diagnostiquer l’erreur et vérifier le nouveau bilan</summary>

Une `AssertionError` indique ici que le résultat attendu est resté celui du cas précédent. La somme atteint `49` et la note `10` compte comme une réussite. Dans les tests de `variante`, attendez `12.25` pour `moyenne`, `3` pour `reussites` et toujours `4` pour `effectif`. Relancez le script. La dernière ligne doit afficher `variante.json | 12.25 | 3/4`.

Les vérifications ont lieu avant les deux appels à `exporter`. Si un test échoue, un ancien fichier peut donc rester sur le disque. Contrôlez la sortie du terminal avant de lire le JSON. Une `ValueError` déclenchée par `analyser_notes` signale une entrée invalide, par exemple un prénom composé d’espaces. Les tests de `cas_invalides` interceptent précisément cette erreur.

</details>

Vous pouvez ensuite lire les dossiers depuis un fichier JSON, ajouter un argument de ligne de commande pour sélectionner la sortie et créer des tests avec `unittest`. La [grande fiche Python](/guides/python-reference-complete/) regroupe les notions correspondantes.

La [documentation de json](https://docs.python.org/3/library/json.html) explique la sérialisation. La [documentation de statistics](https://docs.python.org/3/library/statistics.html) présente d’autres calculs statistiques que vous pourrez ajouter au bilan.
