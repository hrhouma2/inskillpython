---
title: "Python প্যাটার্ন: লুপের ৪০টি সমাধানসহ অনুশীলন"
description: "Python-এ ত্রিভুজ, পিরামিড, হীরা, সংখ্যা ও অক্ষরের ৪০টি প্যাটার্ন তৈরি করুন, প্রত্যাশিত ফল, অ্যালগরিদম ও পরীক্ষিত সমাধানসহ।"
category: exercices
label: "কর্মশালা · নেস্টেড লুপ"
minutes: 70
order: 21
published: 2026-12-09
updated: 2026-12-09
related: [boucles-python, python-reference-complete]
locale: bn
translationKey: motifs-python
---
এক লাইন করে প্যাটার্ন বানান। একটি লুপ লাইন বেছে নেয়, অন্য নিয়ম অক্ষর ঠিক করে। সমাধান দেখার আগে ফল অনুমান করুন। ছোট উচ্চতায় প্রতিটি অংশ দেখা সহজ।

আকৃতির পরিবার [PYnative সংগ্রহ](https://pynative.com/print-pattern-python-examples/) থেকে অনুপ্রাণিত; অ্যালগরিদম ও রূপান্তর এই সাইটের জন্য লেখা। [পূর্ণ রেফারেন্স](/bn/guides/python-reference-complete/)-এ range, string ও comprehension দেখুন।

## প্যাটার্ন সমাধানের উপায়

উচ্চতা, প্রতি লাইনের প্রস্থ ও বামের ফাঁকা স্থান চিহ্নিত করুন। দরকারে গ্রিড আঁকুন। লুপে নেওয়ার আগে এক লাইনের নিয়ম বানান।

সমাধান লাইনগুলো `lignes`-এ রেখে `"\n".join(lignes)` দিয়ে জোড়ে। তথ্য ও প্রদর্শন আলাদা হলে পরীক্ষা সহজ। সংখ্যার মাঝের space বিভাজক, আকৃতিতে তা নকশার অংশও হতে পারে। যৌথ কোড ও অ্যালগরিদমে মূল নাম ও মন্তব্য রাখা হয়েছে।

## বাড়তে থাকা ত্রিভুজ

প্রতি লাইনে প্রস্থ এক অক্ষর বাড়ে।

```text
#
##
###
####
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
for largeur in range(1, 5):
    lignes.append("#" * largeur)

print("\n".join(lignes))
```
```text
#
##
###
####
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## কমতে থাকা ত্রিভুজ

উল্টো ক্রমে প্রস্থ নিন।

```text
####
###
##
#
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
for largeur in range(4, 0, -1):
    lignes.append("#" * largeur)

print("\n".join(lignes))
```
```text
####
###
##
#
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## ডানে সারিবদ্ধ ত্রিভুজ

শুরুর ফাঁকা স্থান অনুপস্থিত অক্ষরের জায়গা নেয়।

```text
   #
  ##
 ###
####
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
for largeur in range(1, 5):
    lignes.append(" " * (4 - largeur) + "#" * largeur)

print("\n".join(lignes))
```
```text
   #
  ##
 ###
####
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## উল্টো ডানে সারিবদ্ধ ত্রিভুজ

ডান প্রান্ত স্থির রেখে প্রস্থ কমান।

```text
####
 ###
  ##
   #
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
for largeur in range(4, 0, -1):
    lignes.append(" " * (4 - largeur) + "#" * largeur)

print("\n".join(lignes))
```
```text
####
 ###
  ##
   #
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## কেন্দ্রের পিরামিড

বিজোড় প্রস্থ মধ্য অক্ষ ধরে।

```text
   #
  ###
 #####
#######
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
for niveau in range(4):
    espaces = 3 - niveau
    symboles = 2 * niveau + 1
    lignes.append(" " * espaces + "#" * symboles)

print("\n".join(lignes))
```
```text
   #
  ###
 #####
#######
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## উল্টো পিরামিড

একই প্রস্থ কমার ক্রমে নিন।

```text
#######
 #####
  ###
   #
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
for niveau in range(3, -1, -1):
    lignes.append(" " * (3 - niveau) + "#" * (2 * niveau + 1))

print("\n".join(lignes))
```
```text
#######
 #####
  ###
   #
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## পূর্ণ হীরা

কেন্দ্র থেকে দূরত্ব লাইনের প্রস্থ ঠিক করে।

```text
   #
  ###
 #####
#######
 #####
  ###
   #
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
for position in range(7):
    niveau = 3 - abs(3 - position)
    lignes.append(" " * (3 - niveau) + "#" * (2 * niveau + 1))

print("\n".join(lignes))
```
```text
   #
  ###
 #####
#######
 #####
  ###
   #
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## ফাঁপা হীরা

প্রতি লাইনের দুই প্রান্তে চিহ্ন দিন।

```text
   #
  # #
 #   #
#     #
 #   #
  # #
   #
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
for position in range(7):
    niveau = 3 - abs(3 - position)
    bord = "#" if niveau == 0 else "#" + " " * (2 * niveau - 1) + "#"
    lignes.append(" " * (3 - niveau) + bord)

print("\n".join(lignes))
```
```text
   #
  # #
 #   #
#     #
 #   #
  # #
   #
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## বালিঘড়ি

কেন্দ্র পর্যন্ত প্রস্থ কমে, পরে বাড়ে।

```text
#######
 #####
  ###
   #
  ###
 #####
#######
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
for position in range(7):
    distance = abs(3 - position)
    lignes.append(" " * (3 - distance) + "#" * (2 * distance + 1))

print("\n".join(lignes))
```
```text
#######
 #####
  ###
   #
  ###
 #####
#######
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## পাশাপাশি দুই ত্রিভুজ

ফাঁকা স্থান দিয়ে সমান দুই দল আলাদা করুন।

```text
#        #
##      ##
###    ###
####  ####
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
for largeur in range(1, 5):
    groupe = "#" * largeur
    lignes.append(groupe + " " * (2 * (4 - largeur) + 2) + groupe)

print("\n".join(lignes))
```
```text
#        #
##      ##
###    ###
####  ####
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## প্রতিসম ডানা

অর্ধেক আকৃতির দৈর্ঘ্য বাড়িয়ে পরে কমান।

```text
#
##
###
####
###
##
#
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
for position in range(7):
    largeur = 4 - abs(3 - position)
    lignes.append("#" * largeur)

print("\n".join(lignes))
```
```text
#
##
###
####
###
##
#
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## ডানে সারিবদ্ধ প্রতিসম ডানা

বদলানো দৈর্ঘ্যের সঙ্গে ডানের সারিবদ্ধতা মেলান।

```text
   #
  ##
 ###
####
 ###
  ##
   #
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
for position in range(7):
    largeur = 4 - abs(3 - position)
    lignes.append(" " * (4 - largeur) + "#" * largeur)

print("\n".join(lignes))
```
```text
   #
  ##
 ###
####
 ###
  ##
   #
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## পূর্ণ বর্গ

দুই লুপ স্থির মাপের গ্রিড ঘোরে।

```text
####
####
####
####
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
for ligne in range(4):
    caracteres = []
    for colonne in range(4):
        caracteres.append("#")
    lignes.append("".join(caracteres))

print("\n".join(lignes))
```
```text
####
####
####
####
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## বর্গের ফ্রেম

শুধু সীমানার ঘরে চিহ্ন দিন।

```text
####
#  #
#  #
####
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
for ligne in range(4):
    caracteres = []
    for colonne in range(4):
        est_bord = ligne in (0, 3) or colonne in (0, 3)
        caracteres.append("#" if est_bord else " ")
    lignes.append("".join(caracteres))

print("\n".join(lignes))
```
```text
####
#  #
#  #
####
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## দাবার ছক

স্থানাঙ্কের যোগ জোড়-বিজোড় হলে অক্ষর বদলায়।

```text
#.#.#.
.#.#.#
#.#.#.
.#.#.#
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
for ligne in range(4):
    caracteres = []
    for colonne in range(6):
        caracteres.append("#" if (ligne + colonne) % 2 == 0 else ".")
    lignes.append("".join(caracteres))

print("\n".join(lignes))
```
```text
#.#.#.
.#.#.#
#.#.#.
.#.#.#
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## ছেদ করা কর্ণ

মূল ও বিপরীত কর্ণ পরীক্ষা করুন।

```text
#   #
 # # 
  #  
 # # 
#   #
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
for ligne in range(5):
    caracteres = []
    for colonne in range(5):
        est_diagonale = colonne == ligne or colonne == 4 - ligne
        caracteres.append("#" if est_diagonale else " ")
    lignes.append("".join(caracteres))

print("\n".join(lignes))
```
```text
#   #
 # # 
  #  
 # # 
#   #
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## পুনরাবৃত্ত লাইন নম্বর

লাইন নম্বর মান ও দৈর্ঘ্য ঠিক করে।

```text
1
2 2
3 3 3
4 4 4 4
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
for niveau in range(1, 5):
    lignes.append(" ".join([str(niveau)] * niveau))

print("\n".join(lignes))
```
```text
1
2 2
3 3 3
4 4 4 4
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## বাড়তি ধারার ত্রিভুজ

প্রতি লাইন এক থেকে শুরু করে আরও দূরে থামে।

```text
1
1 2
1 2 3
1 2 3 4
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
for niveau in range(1, 5):
    nombres = [str(nombre) for nombre in range(1, niveau + 1)]
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
1
1 2
1 2 3
1 2 3 4
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## উল্টো বাড়তি ধারা

শেষ সীমা প্রতি লাইনে কমে।

```text
1 2 3 4
1 2 3
1 2
1
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
for largeur in range(4, 0, -1):
    nombres = [str(nombre) for nombre in range(1, largeur + 1)]
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
1 2 3 4
1 2 3
1 2
1
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## স্থির মান, কমা প্রস্থ

এক অঙ্ক ভিন্ন সংখ্যক বার লিখুন।

```text
7 7 7 7
7 7 7
7 7
7
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
for largeur in range(4, 0, -1):
    lignes.append(" ".join(["7"] * largeur))

print("\n".join(lignes))
```
```text
7 7 7 7
7 7 7
7 7
7
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## বাড়তি মান, কমা প্রস্থ

লাইনের মান বাড়ে, প্রস্থ কমে।

```text
1 1 1 1
2 2 2
3 3
4
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
for niveau in range(1, 5):
    lignes.append(" ".join([str(niveau)] * (5 - niveau)))

print("\n".join(lignes))
```
```text
1 1 1 1
2 2 2
3 3
4
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## কমা মান ও প্রস্থ

দেখানো মান বাকি প্রস্থের সমান।

```text
4 4 4 4
3 3 3
2 2
1
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
for largeur in range(4, 0, -1):
    lignes.append(" ".join([str(largeur)] * largeur))

print("\n".join(lignes))
```
```text
4 4 4 4
3 3 3
2 2
1
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## while দিয়ে বিজোড় সংখ্যা

কাউন্টার উচ্চতা, সূত্র বিজোড় সংখ্যা দেয়।

```text
1
3 3
5 5 5
7 7 7 7
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
niveau = 1
while niveau <= 4:
    impair = 2 * niveau - 1
    lignes.append(" ".join([str(impair)] * niveau))
    niveau += 1

print("\n".join(lignes))
```
```text
1
3 3
5 5 5
7 7 7 7
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## জোড় সংখ্যা

লাইন নম্বর দুই দিয়ে গুণ করুন।

```text
2
4 4
6 6 6
8 8 8 8
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
for niveau in range(1, 5):
    lignes.append(" ".join([str(2 * niveau)] * niveau))

print("\n".join(lignes))
```
```text
2
4 4
6 6 6
8 8 8 8
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## কমতে থাকা ধারা

প্রতি লাইন নিজের নম্বর থেকে এক পর্যন্ত নামে।

```text
1
2 1
3 2 1
4 3 2 1
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
for niveau in range(1, 5):
    nombres = [str(nombre) for nombre in range(niveau, 0, -1)]
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
1
2 1
3 2 1
4 3 2 1
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## ছোট হওয়া উল্টো গণনা

প্রথম সংখ্যা স্থির, উপাদানের সংখ্যা কমে।

```text
9 8 7 6
9 8 7
9 8
9
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
for largeur in range(4, 0, -1):
    nombres = [str(9 - decalage) for decalage in range(largeur)]
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
9 8 7 6
9 8 7
9 8
9
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## ফ্লয়েড ত্রিভুজ

কাউন্টার আগের লাইন থেকে চলতে থাকে।

```text
1
2 3
4 5 6
7 8 9 10
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
valeur = 1
for largeur in range(1, 5):
    nombres = []
    for colonne in range(largeur):
        nombres.append(str(valeur))
        valeur += 1
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
1
2 3
4 5 6
7 8 9 10
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## প্যাসকেল ত্রিভুজ

দ্বিপদী সহগ প্রতিটি স্তর বানায়।

```text
1
1 1
1 2 1
1 3 3 1
1 4 6 4 1
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
from math import comb

lignes = []
for niveau in range(5):
    nombres = [str(comb(niveau, colonne)) for colonne in range(niveau + 1)]
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
1
1 1
1 2 1
1 3 3 1
1 4 6 4 1
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## সংখ্যার বর্গ

প্রতি লাইনে একই কলামের ধারা লিখুন।

```text
1 2 3 4
1 2 3 4
1 2 3 4
1 2 3 4
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
for ligne in range(4):
    lignes.append(" ".join(str(nombre) for nombre in range(1, 5)))

print("\n".join(lignes))
```
```text
1 2 3 4
1 2 3 4
1 2 3 4
1 2 3 4
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## গুণের সারণি

প্রতি ঘরে স্থানাঙ্কের গুণফল।

```text
1 2 3 4
2 4 6 8
3 6 9 12
4 8 12 16
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
for facteur in range(1, 5):
    produits = [str(facteur * colonne) for colonne in range(1, 5)]
    lignes.append(" ".join(produits))

print("\n".join(lignes))
```
```text
1 2 3 4
2 4 6 8
3 6 9 12
4 8 12 16
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## গুণিতকের পিরামিড

লাইন গুণফলের সংখ্যা সীমিত করে।

```text
1
2 4
3 6 9
4 8 12 16
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
for facteur in range(1, 5):
    produits = [str(facteur * colonne) for colonne in range(1, facteur + 1)]
    lignes.append(" ".join(produits))

print("\n".join(lignes))
```
```text
1
2 4
3 6 9
4 8 12 16
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## পরপর ঘাত

কলাম নম্বর সূচক হয়।

```text
1
1 2
1 2 4
1 2 4 8
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
for largeur in range(1, 5):
    puissances = [str(2 ** exposant) for exposant in range(largeur)]
    lignes.append(" ".join(puissances))

print("\n".join(lignes))
```
```text
1
1 2
1 2 4
1 2 4 8
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## আয়নার সংখ্যা

ধারা কেন্দ্র পর্যন্ত বাড়ে, পরে কমে।

```text
1
1 2 1
1 2 3 2 1
1 2 3 4 3 2 1
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
for sommet in range(1, 5):
    nombres = list(range(1, sommet + 1)) + list(range(sommet - 1, 0, -1))
    lignes.append(" ".join(str(nombre) for nombre in nombres))

print("\n".join(lignes))
```
```text
1
1 2 1
1 2 3 2 1
1 2 3 4 3 2 1
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## অক্ষরের ত্রিভুজ

বর্ণমালার অবস্থান অক্ষরে বদলান।

```text
A
A B
A B C
A B C D
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
for largeur in range(1, 5):
    lettres = [chr(ord("A") + position) for position in range(largeur)]
    lignes.append(" ".join(lettres))

print("\n".join(lignes))
```
```text
A
A B
A B C
A B C D
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## পুনরাবৃত্ত অক্ষর

লাইন অক্ষর বাছে, প্রস্থ পুনরাবৃত্তি ঠিক করে।

```text
A
B B
C C C
D D D D
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
for niveau in range(4):
    lettre = chr(ord("A") + niveau)
    lignes.append(" ".join([lettre] * (niveau + 1)))

print("\n".join(lignes))
```
```text
A
B B
C C C
D D D D
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## শব্দের শুরুর অংশ

বাড়তে থাকা slice ধীরে শব্দ দেখায়।

```text
C
CO
COD
CODE
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
mot = "CODE"
for fin in range(1, len(mot) + 1):
    lignes.append(mot[:fin])

print("\n".join(lignes))
```
```text
C
CO
COD
CODE
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## কেন্দ্রীয় বর্ণ পিরামিড

বিজোড় দৈর্ঘ্যের অক্ষরধারা কেন্দ্রে রাখুন।

```text
   A
  ABC
 ABCDE
ABCDEFG
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
for niveau in range(4):
    lettres = "".join(chr(ord("A") + position) for position in range(2 * niveau + 1))
    lignes.append(" " * (3 - niveau) + lettres)

print("\n".join(lignes))
```
```text
   A
  ABC
 ABCDE
ABCDEFG
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## পুনরাবৃত্তিযোগ্য ছদ্ম-এলোমেলো গ্রিড

স্থানীয় seed এলোমেলো বাছাইয়ের ক্রম স্থির করে।

```text
2 6 6 4
7 3 7 8
2 8 8 3
0 0 5 9
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
import random

generateur = random.Random(21)
lignes = []
for ligne in range(4):
    nombres = [str(generateur.randrange(10)) for colonne in range(4)]
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
2 6 6 4
7 3 7 8
2 8 8 3
0 0 5 9
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## মিশ্র ত্রিভুজ

কলাম অনুযায়ী সংখ্যা ও চিহ্ন পাল্টান।

```text
1
1 #
1 # 3
1 # 3 #
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
for largeur in range(1, 5):
    valeurs = []
    for colonne in range(1, largeur + 1):
        valeurs.append(str(colonne) if colonne % 2 else "#")
    lignes.append(" ".join(valeurs))

print("\n".join(lignes))
```
```text
1
1 #
1 # 3
1 # 3 #
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## দুই সংখ্যার ডানা

দুই সংখ্যা দল মধ্যের ফাঁকা স্থান ঘিরে।

```text
1        1
12      21
123    321
1234  4321
```

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
lignes = []
for largeur in range(1, 5):
    groupe = "".join(str(nombre) for nombre in range(1, largeur + 1))
    lignes.append(groupe + " " * (2 * (4 - largeur) + 2) + groupe[::-1])

print("\n".join(lignes))
```
```text
1        1
12      21
123    321
1234  4321
```

উচ্চতা বা পুনরাবৃত্ত মান বদলে নতুন অনুমান পরীক্ষা করুন।

</details>

## ছবি থেকে প্রোগ্রাম

তিনটি প্যাটার্ন ফাংশন করুন যা উচ্চতা নিয়ে string-এর তালিকা দেয়। শূন্য ও ঋণাত্মক উচ্চতার অর্থ ঠিক করে কিছু লাইন assert দিয়ে দেখুন।

চার উচ্চতার ত্রিভুজে চার লাইন। একই উচ্চতার পূর্ণ পিরামিডের শেষ লাইনে সাত চিহ্ন। হীরার প্রস্থ মধ্য লাইনের দুই পাশে সমান। এসব গুণে প্রতিটি অক্ষর হাতে না মিলিয়েও পরীক্ষা করা যায়।

এরপর [for অনুশীলন](/bn/exercices/boucle-for-python/) বা [Python রেফারেন্স](/bn/guides/python-reference-complete/) দেখুন।
