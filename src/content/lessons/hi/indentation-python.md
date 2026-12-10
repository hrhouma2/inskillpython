---
title: "Python इंडेंटेशन त्रुटियाँ ठीक करें"
description: "Python IndentationError, TabError, असमान ब्लॉक और tab तथा space के मिश्रण को उदाहरणों से समझें और ठीक करें।"
category: tutoriels
label: "ट्यूटोरियल · डीबगिंग"
minutes: 6
order: 8
published: 2026-12-09
updated: 2026-12-09
related: [conditions-python, boucles-python]
locale: hi
translationKey: indentation-python
---
इंडेंटेशन Python ब्लॉक तय करता है। गलत स्थिति चलना रोक सकती है या प्रोग्राम का अर्थ बदल सकती है।

## त्रुटि संदेश समझें

IndentationError का अर्थ अपेक्षित ब्लॉक संरचना नहीं मिली। TabError में tab और space का अस्पष्ट मिश्रण है। बताई पंक्ति के साथ पिछली पंक्ति भी देखें।


## कोलन के बाद ब्लॉक बनाएँ

if, for या def के बाद अंदर की पंक्तियों को चार स्पेस आगे करें। पहले उदाहरण में सही ब्लॉक दिखाया गया है।

```python
score = 12

if score >= 10:
    print("Validé")
    print("Vous pouvez continuer")

print("Fin du programme")
```

## शाखाएँ सीध में रखें

if और else एक स्तर पर, दोनों के भीतर निर्देश एक स्तर आगे। उदाहरण À réapprovisionner छापता है। print के स्तर पर else होने से वह सही if से नहीं जुड़ता।

```python
stock = 0

if stock > 0:
    print("En stock")
else:
    print("À réapprovisionner")
```

## एडिटर में खाली स्थान देखें

Whitespace दिखाएँ, Tab को चार space में बदलें और पुराने tabs परिवर्तित करें। प्रभावित ब्लॉक चुनकर सीधा करें। अनजान फ़ाइल की प्रति रखें और हर सुधार के बाद चलाएँ।


## सही सिंटैक्स वाला गलत ब्लॉक

लूप के बाद print अंतिम कुल एक बार दिखाता है। अंदर करने पर 2, 5, 10 दिखेंगे। दोनों वैध हैं लेकिन उद्देश्य अलग है। [PEP 8](https://peps.python.org/pep-0008/#indentation) और [लूप](/hi/cours/boucles-python/) देखें।

```python
valeurs = [2, 3, 5]
total = 0

for valeur in valeurs:
    total += valeur

print(total)
assert total == 10
```
