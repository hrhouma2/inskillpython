---
title: "Python फ़ंक्शन: def और return"
description: "Python में def, पैरामीटर, return, नामित तर्क और छोटे परीक्षण सीखें। परिणाम दिखाने और लौटाने में अंतर समझें।"
category: cours
label: "पाठ 06 · फ़ंक्शन"
minutes: 8
order: 6
published: 2026-12-09
updated: 2026-12-09
related: [lire-csv-point-virgule-python, boucle-for-python]
locale: hi
translationKey: fonctions-python
---
फ़ंक्शन निर्देशों को नाम देता है ताकि अलग मानों के साथ वही तर्क फिर बुलाया जा सके।

## फ़ंक्शन परिभाषित और कॉल करें

def परिभाषा शुरू करता है, prenom तर्क लेता है और return परिणाम देता है। परिभाषा शरीर नहीं चलाती; saluer("Lina") कॉल करता है और `Bonjour Lina !` मिलता है।

```python
def saluer(prenom):
    return f"Bonjour {prenom} !"

message = saluer("Lina")
print(message)
```

## print और return का अंतर

print स्क्रीन पर दिखाता है। return कॉल समाप्त करके वस्तु वापस देता है। केवल छापने वाला फ़ंक्शन अप्रत्यक्ष रूप से None लौटाता है; उसके परिणाम पर अगला जोड़ असफल होगा।

```python
def calculer_total(quantite, prix_unitaire):
    return quantite * prix_unitaire

total = calculer_total(3, 4)
total_avec_livraison = total + 5

print(total_avec_livraison)
assert total_avec_livraison == 17
```

## स्पष्ट पैरामीटर चुनें

नामित तर्क समान दिखने वाले मानों का अर्थ स्पष्ट करते हैं। taux का डिफ़ॉल्ट बदला जा सकता है। उदाहरण 90.0 और 80.0 देता है; दर 0 से 1 के बीच है।

```python
def prix_remise(prix, taux=0.10):
    return prix * (1 - taux)

print(prix_remise(prix=100))
print(prix_remise(prix=100, taux=0.20))
```

## फ़ंक्शन जाँचें

सामान्य और सीमा इनपुट जाँचें। काउंटर फ़ंक्शन में बनता है, इसलिए हर कॉल नया कुल शुरू करता है। उदाहरण संख्याओं की ऐसी सूची मानता है जिनकी तुलना 10 से हो सके।

```python
def compter_reussites(notes):
    total = 0
    for note in notes:
        if note >= 10:
            total += 1
    return total

assert compter_reussites([8, 10, 15]) == 2
assert compter_reussites([]) == 0
print("Les deux vérifications passent")
```

## अगला प्रोग्राम बनाएँ

बिक्री सूची का योग लौटाने वाला फ़ंक्शन बनाएँ। [12, 8, 15, 5] और खाली सूची जाँचें। [आधिकारिक फ़ंक्शन विवरण](https://docs.python.org/3.13/tutorial/controlflow.html#defining-functions) तथा [CSV पाठ](/hi/tutoriels/lire-csv-point-virgule-python/) देखें।
