---
title: "Python টাপল: তৈরি, ইনডেক্স ও unpacking"
description: "Python tuple-এর এক উপাদান, স্লাইস, unpacking, অপরিবর্তনীয়তা, hashability এবং একাধিক ফল ফেরানো শিখুন।"
category: cours
label: "পাঠ ০৭ · টাপল"
minutes: 9
order: 7
published: 2026-12-09
updated: 2026-12-09
related: [listes-python, python-reference-complete]
locale: bn
translationKey: tuples-python
---
টাপল ক্রমবদ্ধ সংগ্রহ যার অবস্থানগুলো তৈরির পর বদলানো যায় না। মাপ, আকার ও সম্পর্কিত মান একসঙ্গে রাখতে সুবিধা হয়।

## খালি ও ভরা টাপল বানান

এক উপাদানের জন্য কমা দরকার: (1280,) টাপল, (1280) পূর্ণসংখ্যা। dimensions = 1280, 720-ও টাপল বানায়; বন্ধনী অর্থ স্পষ্ট করে।

```python
vide = ()
dimensions = (1280, 720)
une_valeur = (1280,)

assert isinstance(vide, tuple)
assert len(dimensions) == 2
assert isinstance(une_valeur, tuple)
```

## উপাদান ও স্লাইস পড়ুন

ইনডেক্স শূন্য থেকে, ঋণাত্মক ইনডেক্স শেষ থেকে। স্লাইসে শেষ সীমা বাদ দিয়ে নতুন টাপল হয়। count সংখ্যা গোনে, index প্রথম অবস্থান দেয়; না পেলে ValueError।

```python
mesures = (12, 18, 25, 31)

assert mesures[0] == 12
assert mesures[-1] == 31
assert mesures[1:3] == (18, 25)
assert len(mesures) == 4
assert 25 in mesures
```

## অপরিবর্তনীয়তা বুঝুন

mesures[0] বদলাতে গেলে TypeError। + (40,) নতুন টাপল তৈরি করে। টাপলের ভেতরের তালিকা বদলাতে পারে। dictionary-এর key হতে সব উপাদান hashable হতে হবে; তালিকা থাকলে সম্ভব নয়।

```python
commande = ("carnet", ["bleu"])
commande[1].append("vert")

assert commande[1] == ["bleu", "vert"]
```

## মান খুলে নিন

নাম ও উপাদানের সংখ্যা মেলাতে হবে। তারকা-যুক্ত নাম বাকি উপাদান তালিকায় নেয়। largeur, hauteur = hauteur, largeur দিয়ে মান অদলবদল করা যায়।

```python
dimensions = (1280, 720)
largeur, hauteur = dimensions
assert largeur == 1280
assert hauteur == 720

premier, *milieu, dernier = (3, 6, 9, 12)
assert premier == 3
assert milieu == [6, 9]
assert dernier == 12
```

## একাধিক ফল ফেরান

return-এর কমাযুক্ত মান টাপল তৈরি করে। কলকারী পুরোটা রাখতে বা খুলতে পারে। অনেক অংশ হলে নামযুক্ত কাঠামো বা class অর্থ স্পষ্ট করে।

```python
def analyser(notes):
    if not notes:
        raise ValueError("Au moins une note est nécessaire")
    return min(notes), max(notes)

minimum, maximum = analyser([13, 8, 17])
assert (minimum, maximum) == (8, 17)
```

## তালিকা ও টাপল রূপান্তর

list ও tuple রূপান্তর বাইরের কাঠামোর অগভীর কপি করে; ভেতরের পরিবর্তনযোগ্য বস্তুর রেফারেন্স একই থাকতে পারে।

```python
initial = (2, 4)
modifiable = list(initial)
modifiable.append(6)
final = tuple(modifiable)

assert initial == (2, 4)
assert final == (2, 4, 6)
```

## অনুশীলন

[তালিকা বনাম টাপল](/bn/tutoriels/liste-ou-tuple-python/) দেখুন। (1, 4) থেকে (5, 9)-এর সরণ (4, 5) ফেরান; একই বিন্দুও পরীক্ষা করুন। [Python Doctor](https://python.doctor/page-apprendre-tuples-tuple-python) এবং [অফিশিয়াল পাঠ](https://docs.python.org/3.13/tutorial/datastructures.html#tuples-and-sequences) পড়ুন।
