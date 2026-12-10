---
title: "Python वेरिएबल और डेटा प्रकार"
description: "Python में वेरिएबल, str, int, float, bool, गणना और टेक्स्ट से संख्या में रूपांतरण उदाहरणों के साथ सीखें।"
category: cours
label: "पाठ 02 · वेरिएबल"
minutes: 7
order: 2
published: 2026-12-09
updated: 2026-12-09
related: [conditions-python, listes-python, input-python]
locale: hi
translationKey: variables-types-python
---
वेरिएबल किसी मान से जुड़ा नाम है। `=` असाइनमेंट करता है, जिससे मान दोबारा उपयोग किया जा सकता है।

## वेरिएबल बनाएँ और पढ़ें

उदाहरण Lina और 24 अलग पंक्तियों में छापता है। उद्धरण टेक्स्ट को घेरते हैं, वेरिएबल के नाम को नहीं। स्पष्ट नाम चुनें। अक्षर, अंक और अंडरस्कोर मान्य हैं, लेकिन नाम अंक से शुरू नहीं होता। prix और Prix अलग हैं।

```python
prenom = "Lina"
age = 24
print(prenom)
print(age)
```

## सामान्य प्रकार पहचानें

str टेक्स्ट, int पूर्णांक, float दशमलव वाली निकटतम संख्या और bool True या False दर्शाता है। कोड में दशमलव बिंदु लिखें। type से वस्तु का प्रकार जाँचें।

```python
produit = "carnet"
quantite = 2
prix = 4.5
disponible = True

print(type(produit).__name__)
print(type(quantite).__name__)
print(type(prix).__name__)
print(type(disponible).__name__)
```

## वेरिएबल से गणना करें

+, -, *, / जोड़, घटाव, गुणा और भाग करते हैं। कोष्ठक क्रम स्पष्ट करते हैं। उदाहरण `Total à payer = 9.00 euros` छापता है। F-string में अभिव्यक्ति जुड़ती है; .2f दो दशमलव अंक दिखाता है।

```python
quantite = 2
prix_unitaire = 4.5
total = quantite * prix_unitaire

print(f"Total à payer = {total:.2f} euros")
```

## मान बदलें

टेक्स्ट "12" और संख्या 12 अलग हैं। int से रूपांतरण के बाद योग 15 होता है। int("douze") से ValueError आता है; float("4.50") बिंदु स्वीकार करता है। सटीक दशमलव गणना के लिए decimal उपयोगी है।

```python
quantite_texte = "12"
quantite = int(quantite_texte)
print(quantite + 3)
```

## पहला अभ्यास

प्रतिदिन 20 मिनट, 7 दिनों तक: कुल 140 मिनट निकालें। [आधिकारिक परिचय](https://docs.python.org/3.13/tutorial/introduction.html) पढ़ें और [शर्तों](/hi/cours/conditions-python/) पर जाएँ।
