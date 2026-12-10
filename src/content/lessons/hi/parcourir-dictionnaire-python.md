---
title: "items से Python dictionary पर लूप"
description: "Python dictionary की कुंजियाँ और मान items से पढ़ें, डेटा चुनें और continue तथा break से लूप नियंत्रित करें।"
category: tutoriels
label: "ट्यूटोरियल · डिक्शनरी"
minutes: 7
order: 11
published: 2026-12-09
updated: 2026-12-09
related: [boucles-python, boucle-for-python]
locale: hi
translationKey: parcourir-dictionnaire-python
---
Dictionary कुंजी को मान से जोड़ती है, जैसे उत्पाद और स्टॉक। items दोनों एक साथ देता है।

## कुंजी और मान पढ़ें

परिणाम carnet = 8, stylo = 0, classeur = 3 है। हर जोड़ा produit और quantite में खुलता है। सीधा loop केवल कुंजी, values केवल मान देता है।

```python
stock = {"carnet": 8, "stylo": 0, "classeur": 3}

for produit, quantite in stock.items():
    print(f"{produit} = {quantite}")
```

## चलते समय फ़िल्टर करें

शर्त उपलब्ध उत्पाद चुनती है: carnet और classeur। खाली dictionary में कोई पुनरावृत्ति नहीं। शर्त को संबंधित क्रिया के पास रखें।

```python
stock = {"carnet": 8, "stylo": 0, "classeur": 3}

for produit, quantite in stock.items():
    if quantite > 0:
        print(produit)
```

## continue से अगला तत्व लें

continue वर्तमान पुनरावृत्ति छोड़कर अगली शुरू करता है। पेन मिलने पर उसे जोड़ने वाला हिस्सा नहीं चलता।

```python
stock = {"carnet": 8, "stylo": 0, "classeur": 3}
disponibles = []

for produit, quantite in stock.items():
    if quantite == 0:
        continue
    disponibles.append(produit)

print(disponibles)
assert disponibles == ["carnet", "classeur"]
```

## break से खोज रोकें

break निकटतम लूप से बाहर जाता है। शुरुआती None का अर्थ परिणाम नहीं मिला। कई उत्पाद खत्म हों तो प्रविष्टि क्रम में पहला मिलता है।

```python
stock = {"carnet": 8, "stylo": 0, "classeur": 3}
produit_epuise = None

for produit, quantite in stock.items():
    if quantite == 0:
        produit_epuise = produit
        break

print(produit_epuise)
assert produit_epuise == "stylo"
```

## चलते समय कुंजी न बदलें

कुंजी जोड़ने/हटाने से त्रुटि आ सकती है। पहले कुंजियाँ इकट्ठी करें, फिर दूसरे लूप में हटाएँ। [लूप तकनीकें](https://docs.python.org/3.13/tutorial/datastructures.html#looping-techniques) और [for अभ्यास](/hi/exercices/boucle-for-python/) देखें।
