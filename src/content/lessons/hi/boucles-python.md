---
title: "Python में for और while लूप"
description: "Python में for, while, range और संचयी योग सीखें। सूची पर चलने और निर्देश दोहराने के परीक्षण किए गए उदाहरण देखें।"
category: cours
label: "पाठ 04 · लूप"
minutes: 8
order: 4
published: 2026-12-09
updated: 2026-12-09
related: [boucle-for-python, listes-python, exercices-python-debutant]
locale: hi
translationKey: boucles-python
---
for किसी iterable के तत्वों पर चलता है। while शर्त सही रहने तक ब्लॉक दोहराता है।

## for से सूची पर चलें

हर तत्व बारी-बारी prenom को मिलता है। ब्लॉक Lina, Sam और Noé के अभिवादन अलग पंक्तियों में छापता है। in नाम को संग्रह से जोड़ता है।

```python
prenoms = ["Lina", "Sam", "Noé"]

for prenom in prenoms:
    print(f"Bonjour {prenom}")
```

## range से दोहराएँ

range अंतिम सीमा शामिल नहीं करता। उदाहरण 1, 2, 3 छापता है; range(3) से 0, 1, 2 मिलते हैं। तीसरा तर्क कदम है: range(0, 10, 2) से 0, 2, 4, 6, 8 मिलते हैं।

```python
for nombre in range(1, 4):
    print(nombre)
```

## कुल निकालें

संचायक को लूप से पहले शून्य करें। total += vente हर बिक्री जोड़ता है; अंतिम कुल 40 है। बाद का print एक बार छापता है और assert परिणाम जाँचता है। sum(ventes) सीधे योग कर सकता है।

```python
ventes = [12, 8, 15, 5]
total = 0

for vente in ventes:
    total += vente

print(total)
assert total == 40
```

## शर्त सही रहने तक दोहराएँ

काउंटर 3, 2, 1 छापकर शून्य होता है और `Départ !` आता है। सुनिश्चित करें कि while समाप्त हो सकता है। काउंटर न बदले तो अनंत लूप बनेगा; टर्मिनल में Ctrl+C आमतौर पर रोकता है।

```python
compteur = 3

while compteur > 0:
    print(compteur)
    compteur -= 1

print("Départ !")
```

## तीन चुनौतियाँ हल करें

[for अभ्यास](/hi/exercices/boucle-for-python/) करें, [आधिकारिक विवरण](https://docs.python.org/3.13/tutorial/controlflow.html#for-statements) देखें और [सूचियाँ](/hi/cours/listes-python/) सीखें।
