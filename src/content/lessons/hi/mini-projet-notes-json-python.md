---
title: "Python लघु परियोजना: अंक विश्लेषण और JSON"
description: "अंकों की जाँच, औसत और JSON रिपोर्ट बनाने वाली पूरी Python परियोजना बनाएँ। डाउनलोड कोड और परिणाम जाँच शामिल हैं।"
category: tutoriels
label: "ट्यूटोरियल · निर्देशित परियोजना"
minutes: 15
order: 13
published: 2026-12-09
updated: 2026-12-26
related: [fonctions-python, python-reference-complete]
locale: hi
translationKey: mini-projet-notes-json-python
---
तीन विद्यार्थियों के नतीजे आने के बाद एक और कॉपी मिली। आया को `20` में से `9` अंक मिले। प्रोग्राम चलाने से पहले सोचिए कि औसत, पास होने वालों की संख्या और पास होने के प्रतिशत पर क्या असर पड़ेगा। आपको केवल Python 3 की मानक लाइब्रेरी चाहिए।

## अपेक्षित परिणाम तय करें

14, 8, 17 का औसत 13, न्यूनतम 8, अधिकतम 17 और सीमा 10 पर पास संख्या 2 है। नाम टेक्स्ट और अंक 0–20 संख्या हो। लिखने से पहले गलत डेटा रोकें।

## तैयार करें और चलाएँ

कोड डाउनलोड करके अलग परियोजना फ़ोल्डर में खोलें। Windows पर py exemple-01.py और macOS/Linux पर python3 exemple-01.py चलाएँ। हर सफल रन में स्क्रिप्ट के साथ `resultats.json` और `variante.json` बनती हैं। अगर वे पहले से हैं तो उनकी सामग्री बदल जाती है। अलग फ़ोल्डर में इस उदाहरण के काल्पनिक आँकड़े इस्तेमाल करें।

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

## निर्णयों को समझें

पहले validation फिर गणना है। bool int का उपप्रकार है इसलिए स्पष्ट जाँच चाहिए। math.isfinite NaN रोकता है। strip नाम साफ करता है; समान नाम वाले रिकॉर्ड अलग रहते हैं। गणना फ़ंक्शन फ़ाइल लेखन से अलग है। ensure_ascii=False अक्षर पढ़ने योग्य रखता है; फ़ाइल दोबारा पढ़कर रिपोर्ट से तुलना होती है।

## परियोजना बढ़ाएँ

दोनों फ़ाइलें साथ खोलकर `apprenants` खोजें। `Aya` नाम सिर्फ़ `variante.json` में होना चाहिए। `dossiers + [...]` से नई सूची बनती है। अगर आप `dossiers.append(...)` इस्तेमाल करेंगे, तो मूल सूची बदल जाएगी और `len(dossiers) == 3` वाली जाँच विफल होगी।

**दोनों रिपोर्ट में दो विद्यार्थी पास हुए। क्या प्रतिशत भी वही है?** पहले तीन विद्यार्थियों के अंकों का योग `39` है। आया के अंक जोड़ने पर औसत `48 / 4 = 12` हो जाता है। पास होने वालों की संख्या दो ही रहती है, पर प्रतिशत `2 / 3 ≈ 66.7%` से घटकर `2 / 4 = 50%` हो जाता है। टर्मिनल के आखिरी कॉलम में दोनों समूहों के अनुपात देखें।

**अब आपकी बारी।** पहले तीन अंक वैसे ही रहने दें। `avec_aya` में आया के अंक `9` से बदलकर `10` करें। सही अंक देने पर भी प्रोग्राम क्यों रुकता है?

<details><summary>गलती समझें और नई रिपोर्ट जाँचें</summary>

यहाँ `AssertionError` बताता है कि जाँच में अब भी पुराना नतीजा अपेक्षित है। योग अब `49` है और `10` अंक मिलने पर विद्यार्थी पास होता है। `variante` की जाँच में `moyenne` का अपेक्षित मान `12.25` और `reussites` का `3` कर दें। `effectif` का मान `4` ही रखें। फिर से चलाएँ और आखिरी पंक्ति में `variante.json | 12.25 | 3/4` देखें।

दोनों बार `exporter` चलने से पहले ही जाँच पूरी होती है। किसी जाँच के विफल होने पर पुरानी फ़ाइल बची रह सकती है। JSON इस्तेमाल करने से पहले टर्मिनल देखें। `analyser_notes` में `ValueError` गलत इनपुट का संकेत है, जैसे नाम की जगह सिर्फ़ स्पेस देना। `cas_invalides` की जाँच में इस गलती को जानबूझकर पकड़ा जाता है।

</details>

JSON पढ़ना, आउटपुट पथ तर्क और unittest जोड़ें। [पूरी संदर्शिका](/hi/guides/python-reference-complete/), [json](https://docs.python.org/3.13/library/json.html) और [statistics](https://docs.python.org/3.13/library/statistics.html) देखें।
