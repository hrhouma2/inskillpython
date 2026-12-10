---
title: "Python ক্লাস ও অবজেক্টের বাস্তব উদাহরণ"
description: "class, __init__, self, attribute ও method দিয়ে শেখার অগ্রগতি রাখুন এবং স্বাধীন Python instance বুঝুন।"
category: tutoriels
label: "টিউটোরিয়াল · অবজেক্টভিত্তিক প্রোগ্রামিং"
minutes: 10
order: 10
published: 2026-12-09
updated: 2026-12-09
related: [fonctions-python, listes-python]
locale: bn
translationKey: classes-objets-python
---
ক্লাস নিজের তৈরি অবজেক্টের ধরন বর্ণনা করে: attribute-এ তথ্য, method-এ কাজ থাকে। Instance ক্লাস থেকে তৈরি বস্তু। Progression নাম ও শেষ করা পাঠ রাখে। আগে [ফাংশন](/bn/cours/fonctions-python/) ও [তালিকা](/bn/cours/listes-python/) পড়ুন।

## ক্লাস ও instance তৈরি করুন

ফল Lina এবং []। class সংজ্ঞা দেয়, Progression("Lina") instance বানায়। __init__ তথ্য প্রস্তুত করে; Python বর্তমান instance self হিসেবে দেয়। self.prenom এই অবজেক্টের নাম।

```python
class Progression:
    def __init__(self, prenom):
        self.prenom = prenom
        self.lecons_terminees = []

progression = Progression("Lina")
print(progression.prenom)
print(progression.lecons_terminees)
```

## Method যোগ করুন

Method ক্লাসে লেখা ফাংশন। terminer একই শিরোনাম দুবার যোগ করে না; nombre_lecons গুনে 2 দেয়। progression.terminer("Variables") কল করলে Python instance নিজে পাঠায়।

```python
class Progression:
    def __init__(self, prenom):
        self.prenom = prenom
        self.lecons_terminees = []

    def terminer(self, lecon):
        if lecon not in self.lecons_terminees:
            self.lecons_terminees.append(lecon)

    def nombre_lecons(self):
        return len(self.lecons_terminees)

progression = Progression("Lina")
progression.terminer("Variables")
progression.terminer("Boucles")
progression.terminer("Variables")

print(progression.nombre_lecons())
assert progression.nombre_lecons() == 2
```

## Instance-এর তথ্য আলাদা রাখুন

__init__-এর ভেতরে self.lecons_terminees = [] প্রতিজনের নতুন তালিকা তৈরি করে। ক্লাসের সরাসরি তালিকা ভাগাভাগি হতে পারে। দুটি instance বানিয়ে প্রথমে বদলালে দ্বিতীয়টি খালি আছে কি না দেখুন।


## ফাংশন নাকি ক্লাস

স্পষ্ট ইনপুট নিয়ে হিসাবের জন্য ফাংশন ভালো। একাধিক কাজ একই বদলানো তথ্য ব্যবহার করলে ক্লাস সুবিধা দেয়। সহজ শুরু করুন; দরকার হলে composition, encapsulation ও inheritance শিখুন।


## অনুশীলন বাড়ান

তালিকা খালি করতে recommencer যোগ করুন। খালি অগ্রগতি, দুটি পাঠ ও একই শিরোনাম পরীক্ষা করুন। [ফরাসি ক্লাস কোর্স](https://archambaultv.github.io/programmation-python/docs/category/classes) ও [অফিশিয়াল পাঠ](https://docs.python.org/3.13/tutorial/classes.html) দেখুন।
