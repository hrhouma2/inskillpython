---
title: "Python से सेमीकोलन वाला CSV पढ़ें"
description: "csv.DictReader, delimiter और Decimal से सेमीकोलन CSV पढ़ना, संख्याएँ बदलना तथा सटीक कुल निकालना सीखें।"
category: tutoriels
label: "ट्यूटोरियल · CSV फ़ाइल"
minutes: 9
order: 7
published: 2026-12-09
updated: 2026-12-09
related: [boucle-for-python, fonctions-python]
locale: hi
translationKey: lire-csv-point-virgule-python
---
सभी मान एक कॉलम में दिखें तो फ़ाइल का विभाजक सेमीकोलन और पाठक का कॉमा हो सकता है। csv मॉड्यूल में delimiter चुन सकते हैं।

## डेटा तैयार करें

[ventes.csv डाउनलोड करें](/exemples/ventes.csv) और स्क्रिप्ट के पास रखें। एक header और बिक्री की दो पंक्तियाँ हैं, हर पंक्ति में तीन फ़ील्ड। दशमलव बिंदु है। 9.00 और 3.60 यूरो का कुल 12.60 है।

```text
produit;quantite;prix_unitaire
carnet;2;4.50
stylo;3;1.20
```

## DictReader से पढ़ें

delimiter=";" दें। पहला header कुंजियाँ बनाता है और हर अगली पंक्ति dict है। carnet 2 और stylo 3 मिलता है। पथ स्क्रिप्ट के आधार पर है। utf-8-sig BOM स्वीकारता और newline="" csv को पंक्ति अंत सँभालने देता है। फ़ाइल का वास्तविक encoding चुनें।

```python file
import csv
from pathlib import Path

chemin = Path(__file__).with_name("ventes.csv")

with chemin.open(encoding="utf-8-sig", newline="") as fichier:
    lecteur = csv.DictReader(fichier, delimiter=";")
    for ligne in lecteur:
        print(ligne["produit"], ligne["quantite"])
```

## संख्या में बदलकर गणना करें

फ़ील्ड string हैं; गुणा से पहले मात्रा और कीमत बदलें। स्वतंत्र उदाहरण मेमोरी फ़ाइल इस्तेमाल कर Total = 12.60 euros देता है। Decimal इन दशमलव राशियों को सटीक रखता है।

```python
import csv
from decimal import Decimal
from io import StringIO

donnees = "produit;quantite;prix_unitaire\ncarnet;2;4.50\nstylo;3;1.20\n"
fichier = StringIO(donnees)
total = Decimal("0")

for ligne in csv.DictReader(fichier, delimiter=";"):
    quantite = int(ligne["quantite"])
    prix = Decimal(ligne["prix_unitaire"])
    total += quantite * prix

print(f"Total = {total:.2f} euros")
assert total == Decimal("12.60")
```

## आम त्रुटियाँ ठीक करें

produit पर KeyError हो तो fieldnames, delimiter, वर्तनी, space और encoding जाँचें। FileNotFoundError में पथ और फ़ाइल का स्थान देखें। Decimal सीधे 4,50 नहीं लेता; ज्ञात परंपरा में कॉमा बदलें। गायब और बिगड़े फ़ील्ड सत्यापित करें।


## पाठक दोबारा उपयोग करें

अपने export के कॉलम नाम अपनाएँ। पहले हाथ से जोड़ सकने वाली दो पंक्तियाँ लें। [csv दस्तावेज़](https://docs.python.org/3.13/library/csv.html) और [for अभ्यास](/hi/exercices/boucle-for-python/) देखें।
