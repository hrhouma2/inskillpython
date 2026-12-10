---
title: "items দিয়ে Python dictionary ঘুরুন"
description: "Python dictionary-এর key ও value একসঙ্গে পড়ুন, বাছাই করুন এবং continue ও break দিয়ে লুপ নিয়ন্ত্রণ করুন।"
category: tutoriels
label: "টিউটোরিয়াল · ডিকশনারি"
minutes: 7
order: 11
published: 2026-12-09
updated: 2026-12-09
related: [boucles-python, boucle-for-python]
locale: bn
translationKey: parcourir-dictionnaire-python
---
Dictionary key ও value যুক্ত করে, যেমন পণ্য ও মজুত। items দুটোই একসঙ্গে দেয়।

## Key ও value পড়ুন

ফল carnet = 8, stylo = 0, classeur = 3। জোড়া produit ও quantite-তে খোলে। সরাসরি লুপে শুধু key; values-এ শুধু মান।

```python
stock = {"carnet": 8, "stylo": 0, "classeur": 3}

for produit, quantite in stock.items():
    print(f"{produit} = {quantite}")
```

## চলার সময় বাছুন

শর্ত মজুত পণ্য carnet ও classeur বেছে নেয়। খালি dictionary-তে কোনো ধাপ হয় না। শর্ত সংশ্লিষ্ট কাজের কাছে রাখুন।

```python
stock = {"carnet": 8, "stylo": 0, "classeur": 3}

for produit, quantite in stock.items():
    if quantite > 0:
        print(produit)
```

## continue দিয়ে পরেরটি নিন

continue বর্তমান ধাপ শেষ করে পরেরটি শুরু করে। কলম পেলে সরাসরি পরের পণ্যে যায়, তাই সেটি যোগ হয় না।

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

## break দিয়ে খোঁজা থামান

break কাছের লুপ ছাড়ে। শুরুর None মানে ফল মেলেনি। একাধিক পণ্য শেষ হলে ঢোকানোর ক্রমে প্রথমটি ফেরে।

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

## চলার সময় key বদলাবেন না

যোগ বা বাদে ভুল হতে পারে। আগে key জড়ো করুন, পরে দ্বিতীয় লুপে মুছুন। [লুপ কৌশল](https://docs.python.org/3.13/tutorial/datastructures.html#looping-techniques) ও [for অনুশীলন](/bn/exercices/boucle-for-python/) দেখুন।
