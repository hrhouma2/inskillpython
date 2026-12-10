---
title: "Python में if, elif और else"
description: "Python में तुलना, बूलियन ऑपरेटर, if, elif, else और सीमा मानों की जाँच से निर्णय लेना सीखें।"
category: cours
label: "पाठ 03 · शर्तें"
minutes: 7
order: 3
published: 2026-12-09
updated: 2026-12-09
related: [boucles-python, indentation-python]
locale: hi
translationKey: conditions-python
---
शर्त किसी अभिव्यक्ति के सही होने पर संबंधित निर्देश चलाती है, जैसे अंक या उपलब्ध मात्रा जाँचना।

## if से शर्त लिखें

score >= 50 सही है, इसलिए print चलता है। शर्त के बाद कोलन और ब्लॉक में चार स्पेस दें। तुलना के लिए ==, !=, <, >, <=, >= हैं; असाइनमेंट के लिए = है।

```python
score = 75

if score >= 50:
    print("Exercice réussi")
```

## else जोड़ें

परिणाम `Produit épuisé` है। दो में से केवल एक ब्लॉक चलता है। else को if के साथ सीध में रखें।

```python
stock = 0

if stock > 0:
    print("Produit disponible")
else:
    print("Produit épuisé")
```

## elif से कई स्थितियाँ जाँचें

Python पहली सही शाखा चुनता है। उदाहरण `Prenez une veste` छापता है। पहली शर्त असफल होने के बाद ही दूसरी जँचती है, इसलिए तापमान पहले से कम से कम 10 है। व्यापक शर्त को पहले रखने से विशेष शाखा छिप सकती है।

```python
temperature = 18

if temperature < 10:
    print("Prenez un manteau")
elif temperature < 20:
    print("Prenez une veste")
else:
    print("Une tenue légère suffit")
```

## शर्तें जोड़ें

and में दोनों सही, or में कम से कम एक सही और not में उलटा परिणाम मिलता है। उदाहरण `Accès autorisé` छापता है। बूलियन को सीधे `if inscription_validee` से जाँच सकते हैं।

```python
age = 22
inscription_validee = True

if age >= 18 and inscription_validee:
    print("Accès autorisé")
```

## सीमाएँ जाँचें

score >= 50 के लिए 49, 50, 51 जाँचें। कम से कम 50 की खरीद पर मुफ्त डिलीवरी वाला प्रोग्राम बनाएँ। [if दस्तावेज़](https://docs.python.org/3.13/tutorial/controlflow.html#if-statements) और [लूप](/hi/cours/boucles-python/) पढ़ें।
