---
title: "Python ছোট প্রকল্প: নম্বর বিশ্লেষণ ও JSON"
description: "নম্বর যাচাই, গড় ও JSON প্রতিবেদন তৈরির সম্পূর্ণ Python প্রকল্প করুন; ডাউনলোড কোড ও ফল যাচাই আছে।"
category: tutoriels
label: "টিউটোরিয়াল · নির্দেশিত প্রকল্প"
minutes: 15
order: 13
published: 2026-12-09
updated: 2026-12-26
related: [fonctions-python, python-reference-complete]
locale: bn
translationKey: mini-projet-notes-json-python
---
তিনজনের ফল প্রকাশের পর আরও একটি খাতা এল। আয়া `20` নম্বরের মধ্যে পেল `9`। প্রোগ্রাম চালানোর আগে ভেবে দেখুন, গড় নম্বর, পাশ করা শিক্ষার্থীর সংখ্যা ও পাশের হারে কী পরিবর্তন হবে। শুধু Python 3-এর মানক লাইব্রেরি লাগবে।

## প্রত্যাশিত ফল ঠিক করুন

14, 8, 17-এর গড় 13, সর্বনিম্ন 8, সর্বোচ্চ 17 এবং 10 সীমায় পাশ 2। নাম লেখা, নম্বর 0–20 সংখ্যা হবে। প্রতিবেদন লেখার আগে ভুল তথ্য আটকান।

## প্রস্তুত করে চালান

কোড নামিয়ে আলাদা প্রকল্প ফোল্ডারে খুলুন। Windows-এ py exemple-01.py, macOS/Linux-এ python3 exemple-01.py। প্রোগ্রাম ঠিকমতো চললে স্ক্রিপ্টের পাশে `resultats.json` ও `variante.json` তৈরি হবে। ফাইল আগে থেকে থাকলে আগের তথ্য বদলে যাবে। আলাদা ফোল্ডারে উদাহরণের কাল্পনিক তথ্য ব্যবহার করুন।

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

## সিদ্ধান্তগুলো বুঝুন

আগে যাচাই, পরে হিসাব। bool int-এর উপধরন, তাই আলাদা করে বাদ দিতে হয়। math.isfinite NaN বাদ দেয়। strip নাম পরিষ্কার করে; একই নামের রেকর্ড আলাদা থাকে। হিসাব ফাংশন লেখা থেকে আলাদা। ensure_ascii=False অক্ষর পাঠযোগ্য রাখে; ফাইল আবার পড়ে ফল মেলানো হয়।

## প্রকল্প বাড়ান

দুটো ফাইল পাশাপাশি খুলে `apprenants` খুঁজুন। `Aya` নামটি শুধু `variante.json` ফাইলে থাকার কথা। `dossiers + [...]` দিয়ে নতুন তালিকা তৈরি হয়। `dossiers.append(...)` ব্যবহার করলে মূল তালিকাটিও বদলে যাবে এবং `len(dossiers) == 3` পরীক্ষাটি ব্যর্থ হবে।

**দুটো প্রতিবেদনেই দুজন পাশ করেছে। পাশের হার কি একই?** প্রথম তিনজনের মোট নম্বর `39`। আয়ার নম্বর যোগ করলে গড় হয় `48 / 4 = 12`। পাশ করেছে সেই দুজনই, কিন্তু পাশের হার `2 / 3 ≈ 66.7%` থেকে কমে `2 / 4 = 50%` হয়েছে। টার্মিনালের শেষ কলামে প্রতিটি দলের ভগ্নাংশটি দেখুন।

**এবার নিজে করুন।** প্রথম তিনটি নম্বর অপরিবর্তিত রাখুন। `avec_aya` লাইনে আয়ার নম্বর `9` থেকে `10` করুন। বৈধ নম্বর দেওয়ার পরও প্রোগ্রাম থেমে যায় কেন?

<details><summary>ভুল খুঁজে নতুন প্রতিবেদন যাচাই করুন</summary>

এখানে `AssertionError` বোঝায় যে পরীক্ষায় এখনও আগের ফলটি আশা করা হচ্ছে। এখন মোট নম্বর `49` এবং `10` পেলে পাশ। `variante` পরীক্ষায় `moyenne` এর প্রত্যাশিত মান `12.25` এবং `reussites` এর মান `3` করুন। `effectif` এর মান `4` রাখুন। আবার চালিয়ে শেষ লাইনে `variante.json | 12.25 | 3/4` দেখুন।

`exporter` দুবার চালানোর আগেই পরীক্ষাগুলো হয়। পরীক্ষা ব্যর্থ হলে পুরোনো ফাইল থেকে যেতে পারে। JSON ব্যবহার করার আগে টার্মিনাল দেখুন। `analyser_notes` থেকে `ValueError` এলে ইনপুটে ভুল আছে, যেমন নামের জায়গায় শুধু স্পেস। `cas_invalides` পরীক্ষায় এই ত্রুটিটি ইচ্ছা করেই ধরা হয়।

</details>

JSON পড়া, output path argument ও unittest যোগ করুন। [সম্পূর্ণ রেফারেন্স](/bn/guides/python-reference-complete/), [json](https://docs.python.org/3.13/library/json.html) ও [statistics](https://docs.python.org/3.13/library/statistics.html) দেখুন।
