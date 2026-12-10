---
title: "Python ইন্ডেন্টেশন ভুল ঠিক করুন"
description: "Python IndentationError, TabError, অসমান ব্লক এবং tab ও space মেশানোর সমস্যা উদাহরণ দিয়ে বুঝুন।"
category: tutoriels
label: "টিউটোরিয়াল · ডিবাগিং"
minutes: 6
order: 8
published: 2026-12-09
updated: 2026-12-09
related: [conditions-python, boucles-python]
locale: bn
translationKey: indentation-python
---
ইন্ডেন্টেশন Python-এর ব্লক ঠিক করে। ভুল অবস্থান প্রোগ্রাম থামাতে বা আচরণ বদলাতে পারে।

## ভুলের বার্তা বুঝুন

IndentationError মানে কাঙ্ক্ষিত ব্লক গঠন পাওয়া যায়নি। TabError-এ tab ও space-এর অস্পষ্ট মিশ্রণ। বলা লাইন ও আগের লাইন দেখুন।


## কোলনের পরে ব্লক বানান

if, for বা def-এর পর ভেতরের লাইন চার স্পেস এগিয়ে দিন। প্রথম উদাহরণে সঠিক গঠন দেখানো হয়েছে।

```python
score = 12

if score >= 10:
    print("Validé")
    print("Vous pouvez continuer")

print("Fin du programme")
```

## শাখা একই স্তরে রাখুন

if ও else একই স্তর, ভেতরের নির্দেশ আরেক স্তর এগিয়ে। ফল À réapprovisionner। print-এর স্তরে else থাকলে সঠিক if-এর সঙ্গে যুক্ত হয় না।

```python
stock = 0

if stock > 0:
    print("En stock")
else:
    print("À réapprovisionner")
```

## এডিটরে ফাঁকা স্থান দেখুন

Whitespace দেখান, Tab চার space করুন এবং পুরোনো tabs বদলান। ভুল ব্লক বেছে সারিবদ্ধ করুন। অচেনা ফাইলের কপি রেখে প্রতিবার চালিয়ে দেখুন।


## বৈধ কোড ভুল ব্লকে

লুপের পর print চূড়ান্ত যোগ একবার দেখায়। ভেতরে নিলে 2, 5, 10 আসে। দুটিই বৈধ, কিন্তু উদ্দেশ্য আলাদা। [PEP 8](https://peps.python.org/pep-0008/#indentation) এবং [লুপ](/bn/cours/boucles-python/) দেখুন।

```python
valeurs = [2, 3, 5]
total = 0

for valeur in valeurs:
    total += valeur

print(total)
assert total == 10
```
