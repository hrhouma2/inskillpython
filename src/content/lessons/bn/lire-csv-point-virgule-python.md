---
title: "Python দিয়ে সেমিকোলন CSV পড়ুন"
description: "csv.DictReader, সেমিকোলন delimiter ও Decimal ব্যবহার করে CSV পড়া, সংখ্যা রূপান্তর এবং নির্ভুল মোট শিখুন।"
category: tutoriels
label: "টিউটোরিয়াল · CSV ফাইল"
minutes: 9
order: 7
published: 2026-12-09
updated: 2026-12-09
related: [boucle-for-python, fonctions-python]
locale: bn
translationKey: lire-csv-point-virgule-python
---
সব তথ্য এক কলামে এলে ফাইলে সেমিকোলন অথচ পাঠকে কমা থাকতে পারে। csv মডিউলে বিভাজক নির্দিষ্ট করা যায়।

## তথ্য প্রস্তুত করুন

[ventes.csv নিন](/exemples/ventes.csv) এবং স্ক্রিপ্টের পাশে রাখুন। একটি header ও দুই বিক্রির লাইন, প্রতিটিতে তিন field। দাম দশমিক বিন্দুতে। 9.00 ও 3.60 ইউরোর মোট 12.60।

```text
produit;quantite;prix_unitaire
carnet;2;4.50
stylo;3;1.20
```

## DictReader দিয়ে পড়ুন

delimiter=";" দিন। প্রথম header key হয়, পরের প্রতিটি লাইন dictionary। ফল carnet 2 ও stylo 3। পাথ স্ক্রিপ্টভিত্তিক। utf-8-sig BOM নেয়; newline="" দিয়ে csv লাইনশেষ সামলায়। ফাইলের আসল encoding বাছুন।

```python file
import csv
from pathlib import Path

chemin = Path(__file__).with_name("ventes.csv")

with chemin.open(encoding="utf-8-sig", newline="") as fichier:
    lecteur = csv.DictReader(fichier, delimiter=";")
    for ligne in lecteur:
        print(ligne["produit"], ligne["quantite"])
```

## সংখ্যায় বদলে হিসাব

Field প্রথমে string। গুণের আগে পরিমাণ ও দাম বদলান। স্বাধীন উদাহরণ মেমোরি ফাইল থেকে Total = 12.60 euros দেয়। Decimal এই দশমিক পরিমাণ নির্ভুল রাখে।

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

## সাধারণ ভুল সারান

produit-এ KeyError হলে fieldnames, delimiter, বানান, space ও encoding দেখুন। FileNotFoundError হলে পাথ ও স্থান দেখুন। Decimal সরাসরি 4,50 নেয় না; জানা রীতি হলে কমা বদলান। অনুপস্থিত ও ভুল field যাচাই করুন।


## আবার ব্যবহার করুন

নিজের export অনুযায়ী কলামের নাম বদলান। হাতে হিসাব করা যায় এমন দুই লাইন দিয়ে শুরু করুন। [csv নির্দেশনা](https://docs.python.org/3.13/library/csv.html) ও [for অনুশীলন](/bn/exercices/boucle-for-python/) দেখুন।
