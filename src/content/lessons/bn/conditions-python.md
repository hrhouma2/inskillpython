---
title: "Python-এ if, elif ও else দিয়ে শর্ত"
description: "Python তুলনা, বুলিয়ান অপারেটর, if, elif ও else ব্যবহার করে সিদ্ধান্ত নিন এবং সীমার মান পরীক্ষা করুন।"
category: cours
label: "পাঠ ০৩ · শর্ত"
minutes: 7
order: 3
published: 2026-12-09
updated: 2026-12-09
related: [boucles-python, indentation-python]
locale: bn
translationKey: conditions-python
---
কোনো অভিব্যক্তি সত্য হলে সংশ্লিষ্ট নির্দেশ চালাতে শর্ত ব্যবহৃত হয়, যেমন নম্বর বা মজুত পরীক্ষা।

## if দিয়ে শর্ত লিখুন

score >= 50 সত্য, তাই print চলে। শর্তের শেষে কোলন এবং ব্লকে চারটি স্পেস দিন। তুলনার জন্য ==, !=, <, >, <=, >=; মান নির্ধারণের জন্য =।

```python
score = 75

if score >= 50:
    print("Exercice réussi")
```

## else যোগ করুন

ফল Produit épuisé। দুটি ব্লকের কেবল একটি চলে। else ও if একই স্তরে রাখুন।

```python
stock = 0

if stock > 0:
    print("Produit disponible")
else:
    print("Produit épuisé")
```

## elif দিয়ে একাধিক অবস্থা দেখুন

Python প্রথম সত্য শাখা বেছে নেয়। উদাহরণে Prenez une veste আসে। প্রথম শর্ত ব্যর্থ হলেই দ্বিতীয়টি দেখা হয়, তখন তাপমাত্রা অন্তত 10। সাধারণ শর্ত আগে দিলে বিশেষ শাখা আড়াল হতে পারে।

```python
temperature = 18

if temperature < 10:
    print("Prenez un manteau")
elif temperature < 20:
    print("Prenez une veste")
else:
    print("Une tenue légère suffit")
```

## শর্ত একত্র করুন

and-এ দুটিই সত্য, or-এ অন্তত একটি সত্য, not উল্টো মান দেয়। উদাহরণে Accès autorisé আসে। বুলিয়ান সরাসরি if inscription_validee দিয়ে দেখা যায়।

```python
age = 22
inscription_validee = True

if age >= 18 and inscription_validee:
    print("Accès autorisé")
```

## সীমা পরীক্ষা করুন

score >= 50-এর জন্য 49, 50, 51 পরীক্ষা করুন। অন্তত 50-এর কেনাকাটায় বিনা খরচে সরবরাহের নিয়ম লিখুন। [if নির্দেশনা](https://docs.python.org/3.13/tutorial/controlflow.html#if-statements) ও [লুপ](/bn/cours/boucles-python/) দেখুন।
