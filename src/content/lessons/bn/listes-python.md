---
title: "Python তালিকা ও উপাদানে প্রবেশ"
description: "Python list, ইনডেক্স, append, len, slicing ও enumerate শিখুন এবং পরীক্ষিত উদাহরণ দিয়ে অনুশীলন করুন।"
category: cours
label: "পাঠ ০৫ · তালিকা"
minutes: 7
order: 5
published: 2026-12-09
updated: 2026-12-09
related: [fonctions-python, boucle-for-python, dictionnaires-python]
locale: bn
translationKey: listes-python
---
তালিকা নির্দিষ্ট ক্রমে উপাদান রাখে। পড়া, যোগ, বদল ও মুছে ফেলা যায়। বর্গাকার বন্ধনী দিয়ে তৈরি হয়।

## তালিকা তৈরি ও উপাদান পড়ুন

প্রথম ইনডেক্স 0, শেষেরটি -1। উদাহরণে Python, Rust ও দৈর্ঘ্য 3 আসে। ধনাত্মক ইনডেক্স 0, 1, 2; 3 পড়তে গেলে IndexError।

```python
langages = ["Python", "JavaScript", "Rust"]

print(langages[0])
print(langages[-1])
print(len(langages))
```

## উপাদান যোগ ও বদলান

append শেষে একটি উপাদান যোগ করে; ইনডেক্সে মান নির্ধারণ করে পুরোনোটি বদলায়। append তালিকা বদলে None ফেরায়, তাই ফল আবার তালিকার নামে রাখবেন না।

```python
taches = ["installer Python", "lire la leçon"]
taches.append("écrire un programme")
taches[1] = "pratiquer les listes"

print(taches)
assert len(taches) == 3
```

## তালিকার অংশ নিন

[শুরু:শেষ] স্লাইসে শেষ সীমা বাদ যায়। notes[:2] প্রথম দুটি, notes[2:] বাকিগুলো দেয়। এটি অগভীর কপি; ভেতরের পরিবর্তনযোগ্য বস্তু ভাগাভাগি থাকতে পারে।

```python
notes = [12, 15, 9, 18]
premieres_notes = notes[0:2]

print(premieres_notes)
assert premieres_notes == [12, 15]
```

## ক্রমসংখ্যাসহ ঘুরুন

enumerate(..., start=1) উপাদানের সঙ্গে নম্বর দেয়। তিন ধাপ 1 থেকে 3 পর্যন্ত আসে, আলাদা কাউন্টার লাগে না।

```python
etapes = ["Comprendre", "Essayer", "Construire"]

for numero, etape in enumerate(etapes, start=1):
    print(f"{numero}. {etape}")
```

## নিজে চেষ্টা করুন

তিনটি নাম লিখে চতুর্থটি যোগ করুন, শুধু প্রথম দুটি দেখান। পুরো তালিকার len তখনও 4। [ডেটা স্ট্রাকচার](https://docs.python.org/3.13/tutorial/datastructures.html) এবং [ফাংশন](/bn/cours/fonctions-python/) দেখুন।
