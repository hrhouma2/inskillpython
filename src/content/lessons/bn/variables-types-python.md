---
title: "Python ভেরিয়েবল ও ডেটার ধরন"
description: "Python ভেরিয়েবল, str, int, float, bool, হিসাব এবং লেখা থেকে সংখ্যায় রূপান্তর পরীক্ষিত উদাহরণে শিখুন।"
category: cours
label: "পাঠ ০২ · ভেরিয়েবল"
minutes: 7
order: 2
published: 2026-12-09
updated: 2026-12-09
related: [conditions-python, listes-python, input-python]
locale: bn
translationKey: variables-types-python
---
ভেরিয়েবল হলো কোনো মানের সঙ্গে যুক্ত নাম। = দিয়ে মান নির্ধারণ করলে সেটি পরে ব্যবহার করা যায়।

## ভেরিয়েবল তৈরি ও পড়ুন

উদাহরণে Lina ও 24 আলাদা লাইনে আসে। উদ্ধৃতি লেখা চিহ্নিত করে, ভেরিয়েবলের নাম নয়। অর্থপূর্ণ নাম বেছে নিন। অক্ষর, সংখ্যা ও আন্ডারস্কোর চললেও সংখ্যা দিয়ে শুরু করা যায় না। prix এবং Prix আলাদা।

```python
prenom = "Lina"
age = 24
print(prenom)
print(age)
```

## সাধারণ ধরন চিনুন

str লেখা, int পূর্ণসংখ্যা, float ভাসমান দশমিক এবং bool True বা False রাখে। কোডে দশমিকের জন্য বিন্দু দিন। type দিয়ে বস্তুর ধরন দেখুন।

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

## ভেরিয়েবল দিয়ে হিসাব করুন

+, -, *, / যোগ, বিয়োগ, গুণ, ভাগ করে। বন্ধনী হিসাবের ক্রম স্পষ্ট করে। উদাহরণে Total à payer = 9.00 euros আসে। F-string অভিব্যক্তি বসায়; .2f দুই ঘর দশমিক দেখায়।

```python
quantite = 2
prix_unitaire = 4.5
total = quantite * prix_unitaire

print(f"Total à payer = {total:.2f} euros")
```

## মান রূপান্তর করুন

"12" লেখা আর 12 সংখ্যা এক নয়। int দিয়ে বদলে যোগ করলে 15 হয়। int("douze") ValueError দেয়; float("4.50") দশমিক বিন্দু গ্রহণ করে। নির্ভুল দশমিকের প্রয়োজনে decimal ব্যবহার করা যায়।

```python
quantite_texte = "12"
quantite = int(quantite_texte)
print(quantite + 3)
```

## প্রথম অনুশীলন

প্রতিদিন 20 মিনিট, 7 দিনে মোট 140 মিনিট হিসাব করুন। [অফিশিয়াল পরিচিতি](https://docs.python.org/3.13/tutorial/introduction.html) পড়ে [শর্ত](/bn/cours/conditions-python/) শিখুন।
