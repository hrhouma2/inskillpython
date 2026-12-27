---
title: "Python for লুপের তিনটি সমাধানসহ অনুশীলন"
description: "নাম দেখানো, বিক্রির যোগ এবং CSV-এর পরিমাণ গোনার তিনটি Python for অনুশীলন করুন, ইঙ্গিত ও পরীক্ষিত সমাধানসহ।"
category: exercices
label: "অনুশীলন · for লুপ"
minutes: 20
order: 9
published: 2026-12-09
updated: 2026-12-26
related: [boucles-python, lire-csv-point-virgule-python]
locale: bn
translationKey: boucle-for-python
---
শুধু Python 3 মানক লাইব্রেরি দরকার। .py ফাইল বানিয়ে সমাধান খোলার আগে চেষ্টা করুন। প্রয়োজনে [লুপ](/bn/cours/boucles-python/) পড়ুন।

## অনুশীলন ১ — প্রতিটি নাম দেখান

কর্মশালায় চারটি নিবন্ধন এসেছে। ফাঁকা নাম বাদ দিয়ে প্রতিটি নামের জন্য ক্রমানুসারে নম্বরসহ ব্যাজ ছাপান। একই নাম একাধিকবার থাকতে পারে। Jo কত নম্বর পাবে?

`[" Ana ", "  ", "Jo", "Ana"]`

<details><summary>ইঙ্গিত</summary>

কাউন্টার বাড়ানোর আগে `strip()` দিয়ে শুরু ও শেষের ফাঁকা জায়গা বাদ দিন।

</details>

<details><summary>সমাধান ও ফলাফল দেখুন</summary>

```python
prenoms = [" Ana ", "  ", "Jo", "Ana"]
numero = 0
for brut in prenoms:
    prenom = brut.strip()
    if prenom:
        numero += 1
        print(numero, prenom)
```

```text
1 Ana
2 Jo
3 Ana
```

Jo পাবে ২। দ্বিতীয় ঘরে শুধু স্পেস আছে। Jo যদি ৩ পায় তাহলে আপনি সারি গুনছেন। ব্যাজ ছাপার সময়ই সংখ্যা বাড়ান। Ana নামে দুজন আছে।

</details>

## অনুশীলন ২ — মোট হিসাব

প্রথম পাতার চারটি বিক্রির পর একজন ক্রেতাকে ৮ ফেরত দেওয়া হলো। ফেরতের আগে ও পরের হিসাব করুন। কোনো লেনদেন না হলে কী হবে?

`[12, 8, 15, 5]`

<details><summary>ইঙ্গিত</summary>

এমন একটি [ফাংশন](/bn/cours/fonctions-python/) লিখুন যা প্রতিবার শূন্য থেকে শুরু করে। ফেরতকে ঋণাত্মক ধরুন এবং মূল তালিকা রেখে দিন।

</details>

<details><summary>সমাধান ও ফলাফল দেখুন</summary>

```python
def solde(mouvements):
    total = 0
    for montant in mouvements:
        total += montant
    return total


ventes = [12, 8, 15, 5]
print(solde(ventes))
print(solde(ventes + [-8]))
assert solde(ventes) == 40
assert solde(ventes + [-8]) == 32
assert solde([]) == 0
assert solde([-8]) == -8
```

```text
40
32
```

হিসাবের ধাপগুলো হলো `12 → 20 → 35 → 40 → 32`। শেষে −৮ এলে দেখুন লুপের ভেতরে যোগফল শূন্য করছেন কি না। ৪৮ এলে চিহ্ন পরীক্ষা করুন। খালি তালিকা এবং শুধু ফেরতের জন্য আলাদা পরীক্ষা আছে।

</details>

## অনুশীলন ৩ — CSV-এর একক গুনুন

বিক্রির দুটি সারি আছে। দুটি জিনিস প্যাক করবেন নাকি পাঁচটি? ZIP খুলে [ventes.csv](/exemples/ventes.csv) রাখুন `exemple-03.py`-এর পাশে। দাম বাদ দিয়ে মোট পরিমাণ গুনুন।

<details><summary>ইঙ্গিত</summary>

[CSV পাঠে](/bn/tutoriels/lire-csv-point-virgule-python/) বিভাজকটি দেখুন। যোগ করার আগে প্রতিটি `quantite` পূর্ণসংখ্যায় বদলান।

</details>

<details><summary>সমাধান ও ফলাফল দেখুন</summary>

```python
import csv
from pathlib import Path


def compter(lignes):
    unites = 0
    for ligne in csv.DictReader(lignes, delimiter=";"):
        unites += int(ligne["quantite"])
    return unites


test = ["produit;quantite", "A;2", "B;3"]
assert compter(test) == 5
assert compter(test + ["C;4"]) == 9
assert compter(test + ["C;0"]) == 5

chemin = Path(__file__).with_name("ventes.csv")
with chemin.open(encoding="utf-8-sig", newline="") as fichier:
    print(compter(fichier))
```

```text
5
```

দুটি খাতা ও তিনটি কলম মিলে পাঁচটি জিনিস। পরীক্ষা আলাদা তথ্য ব্যবহার করে। শেষ কলটি আসল ফাইল পড়ে। নিজের কপি বদলালেও পরীক্ষার তথ্য বদলাবে না।

</details>

## বোঝা যাচাই করুন

CSV-এর শেষে নিচের সারিটি যোগ করে সংরক্ষণ করুন এবং আবার চালান। ফল হবে ৯। এবার ৪-এর জায়গায় ০ দিন। তিনটি বিক্রির সারি থাকলেও ফল আবার ৫ হবে।

`gomme;4;0.80`

প্রথমবার ফল ৫ থাকলে `chemin` সংজ্ঞায়িত করার পর `print(chemin)` যোগ করে ফাইলের পথ দেখুন। `quantite`-এর জন্য `KeyError` এলে শিরোনাম ও বিভাজক পরীক্ষা করুন।
