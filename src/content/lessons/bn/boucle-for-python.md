---
title: "Python for লুপের তিনটি সমাধানসহ অনুশীলন"
description: "নাম দেখানো, বিক্রির যোগ এবং CSV-এর পরিমাণ গোনার তিনটি Python for অনুশীলন করুন, ইঙ্গিত ও পরীক্ষিত সমাধানসহ।"
category: exercices
label: "অনুশীলন · for লুপ"
minutes: 15
order: 9
published: 2026-12-09
updated: 2026-12-09
related: [boucles-python, lire-csv-point-virgule-python]
locale: bn
translationKey: boucle-for-python
---
শুধু Python 3 মানক লাইব্রেরি দরকার। .py ফাইল বানিয়ে সমাধান খোলার আগে চেষ্টা করুন। প্রয়োজনে [লুপ](/bn/cours/boucles-python/) পড়ুন।

## অনুশীলন ১ — প্রতিটি নাম দেখান

Lina, Sam, Noé একই ক্রমে এক লাইন করে দেখান। ইঙ্গিত: for prenom in prenoms এবং ভেতরে print। প্রতিবার পরের নাম আসে, তাই তিনবার ছাপে।

<details><summary>সমাধান ও ফলাফল দেখুন</summary>

```python
prenoms = ["Lina", "Sam", "Noé"]

for prenom in prenoms:
    print(prenom)
```

</details>

## অনুশীলন ২ — মোট হিসাব

[12, 8, 15, 5] যোগ করে 40 একবার দেখান। লুপের আগে total = 0 রাখুন; মোট 12, 20, 35, 40 হয়। ভেতরে শুরু করলে পুরোনো যোগ মুছে যাবে। খালি তালিকায় শূন্য থাকা উচিত।

<details><summary>সমাধান ও ফলাফল দেখুন</summary>

```python
ventes = [12, 8, 15, 5]
total = 0

for vente in ventes:
    total += vente

print(total)
assert total == 40
```

</details>

## অনুশীলন ৩ — CSV-এর একক গুনুন

দুটি নোটবুক ও তিনটি কলম মোট 5 একক। csv.DictReader-এ delimiter=";" দিন এবং quantite-কে int করুন। দুই রেকর্ড আর পাঁচ একক আলাদা হিসাব। উদাহরণ মেমোরিতে চলে; [CSV নিন](/exemples/ventes.csv) ও [ফাইল পাঠ](/bn/tutoriels/lire-csv-point-virgule-python/) পড়ুন।

<details><summary>সমাধান ও ফলাফল দেখুন</summary>

```python
import csv
from io import StringIO

donnees = "produit;quantite;prix_unitaire\ncarnet;2;4.50\nstylo;3;1.20\n"
lecteur = csv.DictReader(StringIO(donnees), delimiter=";")
unites = 0

for ligne in lecteur:
    unites += int(ligne["quantite"])

print(unites)
assert unites == 5
```

</details>

## বোঝা যাচাই করুন

4 পরিমাণের তৃতীয় লাইন দিলে মোট 9। শূন্য, খালি তালিকা ও এক উপাদান পরীক্ষা করুন। যোগকে [ফাংশন](/bn/cours/fonctions-python/) করুন।
