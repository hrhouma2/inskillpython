---
title: "Python ছোট প্রকল্প: নম্বর বিশ্লেষণ ও JSON"
description: "নম্বর যাচাই, গড় ও JSON প্রতিবেদন তৈরির সম্পূর্ণ Python প্রকল্প করুন; ডাউনলোড কোড ও ফল যাচাই আছে।"
category: tutoriels
label: "টিউটোরিয়াল · নির্দেশিত প্রকল্প"
minutes: 15
order: 13
published: 2026-12-09
updated: 2026-12-09
related: [fonctions-python, python-reference-complete]
locale: bn
translationKey: mini-projet-notes-json-python
---
তালিকা, dictionary, শর্ত, ফাংশন ও ফাইল মিলিয়ে তিন নম্বরের JSON প্রতিবেদন বানান। শুধু Python 3 মানক লাইব্রেরি লাগে।

## প্রত্যাশিত ফল ঠিক করুন

14, 8, 17-এর গড় 13, সর্বনিম্ন 8, সর্বোচ্চ 17 এবং 10 সীমায় পাশ 2। নাম লেখা, নম্বর 0–20 সংখ্যা হবে। প্রতিবেদন লেখার আগে ভুল তথ্য আটকান।


## প্রস্তুত করে চালান

কোড নামিয়ে আলাদা প্রকল্প ফোল্ডারে খুলুন। Windows-এ py exemple-01.py, macOS/Linux-এ python3 exemple-01.py। স্ক্রিপ্টের পাশে resultats.json তৈরি বা বদলাবে; উপযুক্ত ফোল্ডার নিন।


## সম্পূর্ণ প্রোগ্রাম

analyser_notes রেকর্ড যাচাই করে প্রতিবেদন দেয়। মূল ব্লক তথ্য দেয়, ফল পরীক্ষা করে JSON লেখে। পরের ব্লকে প্রত্যাশিত আউটপুট আছে।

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

## সিদ্ধান্তগুলো বুঝুন

আগে যাচাই, পরে হিসাব। bool int-এর উপধরন, তাই আলাদা করে বাদ দিতে হয়। math.isfinite NaN বাদ দেয়। strip নাম পরিষ্কার করে; একই নামের রেকর্ড আলাদা থাকে। হিসাব ফাংশন লেখা থেকে আলাদা। ensure_ascii=False অক্ষর পাঠযোগ্য রাখে; ফাইল আবার পড়ে ফল মেলানো হয়।


## প্রকল্প বাড়ান

9 যোগ করলে গড় 12, পাশ 2 থাকে। 20, খালি নাম ও খালি তালিকা পরীক্ষা করুন। JSON পড়া, output path argument ও unittest যোগ করুন। [সম্পূর্ণ রেফারেন্স](/bn/guides/python-reference-complete/), [json](https://docs.python.org/3.13/library/json.html) ও [statistics](https://docs.python.org/3.13/library/statistics.html) দেখুন।
