---
title: "Python सूची बनाना और तत्व पढ़ना"
description: "Python list, इंडेक्स, append, len, slicing और enumerate को उदाहरण और अभ्यास से समझें।"
category: cours
label: "पाठ 05 · सूचियाँ"
minutes: 7
order: 5
published: 2026-12-09
updated: 2026-12-09
related: [fonctions-python, boucle-for-python, dictionnaires-python]
locale: hi
translationKey: listes-python
---
सूची क्रमबद्ध तत्व रखती है जिन्हें पढ़, जोड़, बदल और हटा सकते हैं। इसे वर्ग कोष्ठक से बनाएँ।

## सूची बनाएँ और तत्व पढ़ें

पहला इंडेक्स 0 और अंतिम -1 है। उदाहरण Python, Rust और लंबाई 3 दिखाता है। मान्य धनात्मक इंडेक्स 0, 1, 2 हैं; 3 पर IndexError आता है।

```python
langages = ["Python", "JavaScript", "Rust"]

print(langages[0])
print(langages[-1])
print(len(langages))
```

## तत्व जोड़ें और बदलें

append अंत में एक तत्व जोड़ता है; इंडेक्स असाइनमेंट मौजूदा तत्व बदलता है। append सूची बदलकर None देता है, इसलिए उसका परिणाम सूची वाले नाम में असाइन न करें।

```python
taches = ["installer Python", "lire la leçon"]
taches.append("écrire un programme")
taches[1] = "pratiquer les listes"

print(taches)
assert len(taches) == 3
```

## सूची का हिस्सा लें

[आरंभ:अंत] स्लाइस में अंत शामिल नहीं है। notes[:2] पहले दो और notes[2:] बाकी देता है। नई सूची उथली प्रति है; अंदर की परिवर्तनशील वस्तुएँ साझा रह सकती हैं।

```python
notes = [12, 15, 9, 18]
premieres_notes = notes[0:2]

print(premieres_notes)
assert premieres_notes == [12, 15]
```

## क्रमांक सहित चलें

enumerate(..., start=1) हर तत्व के साथ संख्या देता है। तीन चरण 1 से 3 तक बिना अलग काउंटर के दिखते हैं।

```python
etapes = ["Comprendre", "Essayer", "Construire"]

for numero, etape in enumerate(etapes, start=1):
    print(f"{numero}. {etape}")
```

## खुद आज़माएँ

तीन नाम बनाएँ, चौथा जोड़ें और पहले दो दिखाएँ। पूरी सूची की len अभी भी 4 होनी चाहिए। [डेटा संरचनाएँ](https://docs.python.org/3.13/tutorial/datastructures.html) और [फ़ंक्शन](/hi/cours/fonctions-python/) पढ़ें।
