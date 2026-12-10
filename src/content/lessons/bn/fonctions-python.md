---
title: "Python ফাংশন: def ও return"
description: "Python def, প্যারামিটার, return, নামযুক্ত আর্গুমেন্ট ও ছোট পরীক্ষা শিখুন। দেখানো এবং মান ফেরানোর পার্থক্য বুঝুন।"
category: cours
label: "পাঠ ০৬ · ফাংশন"
minutes: 8
order: 6
published: 2026-12-09
updated: 2026-12-09
related: [lire-csv-point-virgule-python, boucle-for-python]
locale: bn
translationKey: fonctions-python
---
ফাংশন নির্দেশকে একটি নামে গুছিয়ে রাখে, যাতে ভিন্ন ইনপুটে একই যুক্তি বারবার ব্যবহার করা যায়।

## ফাংশন সংজ্ঞা ও কল করুন

def সংজ্ঞা শুরু করে, prenom আর্গুমেন্ট নেয় এবং return ফল ফেরায়। সংজ্ঞা নিজে কোড চালায় না; saluer("Lina") কল করলে Bonjour Lina ! পাওয়া যায়।

```python
def saluer(prenom):
    return f"Bonjour {prenom} !"

message = saluer("Lina")
print(message)
```

## print ও return আলাদা করুন

print পর্দায় দেখায়। return কল শেষ করে বস্তু ফেরায়। শুধু ছাপানো ফাংশন নিজে থেকে None ফেরায়, তাই তার ফল দিয়ে পরের যোগ ব্যর্থ হবে।

```python
def calculer_total(quantite, prix_unitaire):
    return quantite * prix_unitaire

total = calculer_total(3, 4)
total_avec_livraison = total + 5

print(total_avec_livraison)
assert total_avec_livraison == 17
```

## স্পষ্ট প্যারামিটার বাছুন

নামযুক্ত আর্গুমেন্ট একই রকম সংখ্যার অর্থ বোঝায়। taux-এর ডিফল্ট রাখা বা বদলানো যায়। উদাহরণে 90.0 ও 80.0 আসে; হার 0 থেকে 1-এর মধ্যে।

```python
def prix_remise(prix, taux=0.10):
    return prix * (1 - taux)

print(prix_remise(prix=100))
print(prix_remise(prix=100, taux=0.20))
```

## ফাংশন পরীক্ষা করুন

সাধারণ এবং সীমার ইনপুট দিন। কাউন্টার ফাংশনের ভেতরে তৈরি হওয়ায় প্রতিবার নতুন মোট শুরু হয়। উদাহরণে 10-এর সঙ্গে তুলনাযোগ্য সংখ্যার তালিকা ধরা হয়েছে।

```python
def compter_reussites(notes):
    total = 0
    for note in notes:
        if note >= 10:
            total += 1
    return total

assert compter_reussites([8, 10, 15]) == 2
assert compter_reussites([]) == 0
print("Les deux vérifications passent")
```

## পরের প্রোগ্রাম লিখুন

বিক্রির তালিকার যোগ ফেরানো ফাংশন তৈরি করুন। [12, 8, 15, 5] ও খালি তালিকা পরীক্ষা করুন। [ফাংশন নির্দেশনা](https://docs.python.org/3.13/tutorial/controlflow.html#defining-functions) এবং [CSV পাঠ](/bn/tutoriels/lire-csv-point-virgule-python/) পড়ুন।
