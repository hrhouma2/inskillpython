---
title: "Python लघु परियोजना: अंक विश्लेषण और JSON"
description: "अंकों की जाँच, औसत और JSON रिपोर्ट बनाने वाली पूरी Python परियोजना बनाएँ। डाउनलोड कोड और परिणाम जाँच शामिल हैं।"
category: tutoriels
label: "ट्यूटोरियल · निर्देशित परियोजना"
minutes: 15
order: 13
published: 2026-12-09
updated: 2026-12-09
related: [fonctions-python, python-reference-complete]
locale: hi
translationKey: mini-projet-notes-json-python
---
सूची, dict, शर्त, फ़ंक्शन और फ़ाइल को जोड़कर तीन अंकों की रिपोर्ट बनाएँ। केवल Python 3 की मानक लाइब्रेरी चाहिए।

## अपेक्षित परिणाम तय करें

14, 8, 17 का औसत 13, न्यूनतम 8, अधिकतम 17 और सीमा 10 पर पास संख्या 2 है। नाम टेक्स्ट और अंक 0–20 संख्या हो। लिखने से पहले गलत डेटा रोकें।


## तैयार करें और चलाएँ

कोड डाउनलोड करके अलग परियोजना फ़ोल्डर में खोलें। Windows पर py exemple-01.py और macOS/Linux पर python3 exemple-01.py चलाएँ। resultats.json स्क्रिप्ट के पास बनती या बदली जाती है; उपयुक्त फ़ोल्डर लें।


## पूरा प्रोग्राम

analyser_notes रिकॉर्ड जाँचकर रिपोर्ट लौटाता है। मुख्य ब्लॉक डेटा देता, परिणाम जाँचता और JSON लिखता है। अगला ब्लॉक अपेक्षित आउटपुट दिखाता है।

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

## निर्णयों को समझें

पहले validation फिर गणना है। bool int का उपप्रकार है इसलिए स्पष्ट जाँच चाहिए। math.isfinite NaN रोकता है। strip नाम साफ करता है; समान नाम वाले रिकॉर्ड अलग रहते हैं। गणना फ़ंक्शन फ़ाइल लेखन से अलग है। ensure_ascii=False अक्षर पढ़ने योग्य रखता है; फ़ाइल दोबारा पढ़कर रिपोर्ट से तुलना होती है।


## परियोजना बढ़ाएँ

9 जोड़ने पर औसत 12 और पास 2 रहते हैं। अंक 20, खाली नाम और खाली रिकॉर्ड सूची जाँचें। JSON पढ़ना, आउटपुट पथ तर्क और unittest जोड़ें। [पूरी संदर्शिका](/hi/guides/python-reference-complete/), [json](https://docs.python.org/3.13/library/json.html) और [statistics](https://docs.python.org/3.13/library/statistics.html) देखें।
