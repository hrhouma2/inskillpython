---
title: "Python-এ for ও while লুপ"
description: "Python for, while, range ও সঞ্চয়কারী দিয়ে তালিকা ঘোরা, নির্দেশ পুনরাবৃত্তি এবং মোট হিসাব করা শিখুন।"
category: cours
label: "পাঠ ০৪ · লুপ"
minutes: 8
order: 4
published: 2026-12-09
updated: 2026-12-09
related: [boucle-for-python, listes-python, exercices-python-debutant]
locale: bn
translationKey: boucles-python
---
for কোনো iterable-এর প্রতিটি উপাদান দেখে। while শর্ত সত্য থাকা পর্যন্ত ব্লক চালায়।

## for দিয়ে তালিকা ঘুরুন

প্রতিবার পরের উপাদান prenom-এ আসে। ভেতরের ব্লক Lina, Sam ও Noé-এর সম্ভাষণ আলাদা লাইনে দেখায়। in নামটিকে সংগ্রহের সঙ্গে যুক্ত করে।

```python
prenoms = ["Lina", "Sam", "Noé"]

for prenom in prenoms:
    print(f"Bonjour {prenom}")
```

## range দিয়ে পুনরাবৃত্তি

range শেষ সীমা অন্তর্ভুক্ত করে না। উদাহরণে 1, 2, 3; range(3)-এ 0, 1, 2 পাওয়া যায়। তৃতীয় আর্গুমেন্ট ধাপ: range(0, 10, 2) থেকে 0, 2, 4, 6, 8।

```python
for nombre in range(1, 4):
    print(nombre)
```

## মোট হিসাব করুন

লুপের আগে সঞ্চয়কারী শূন্য করুন। total += vente প্রতিটি বিক্রি যোগ করে; শেষ মোট 40। পরের print একবার ফল দেখায় এবং assert যাচাই করে। sum(ventes) সরাসরি যোগ করতে পারে।

```python
ventes = [12, 8, 15, 5]
total = 0

for vente in ventes:
    total += vente

print(total)
assert total == 40
```

## শর্ত সত্য থাকা পর্যন্ত চলুন

কাউন্টার 3, 2, 1 দেখিয়ে শূন্য হয়, তারপর Départ ! আসে। while যেন থামতে পারে তা নিশ্চিত করুন। কাউন্টার না বদলালে অসীম লুপ হবে; টার্মিনালে Ctrl+C সাধারণত থামায়।

```python
compteur = 3

while compteur > 0:
    print(compteur)
    compteur -= 1

print("Départ !")
```

## তিনটি চ্যালেঞ্জ

[for অনুশীলন](/bn/exercices/boucle-for-python/) করুন, [অফিশিয়াল ব্যাখ্যা](https://docs.python.org/3.13/tutorial/controlflow.html#for-statements) পড়ুন এবং [তালিকা](/bn/cours/listes-python/) শিখুন।
