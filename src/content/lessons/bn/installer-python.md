---
title: "Python ইনস্টল করে প্রথম প্রোগ্রাম চালান"
description: "Windows, macOS ও Linux-এ Python ইনস্টল, সংস্করণ পরীক্ষা, .py ফাইল তৈরি এবং টার্মিনাল থেকে প্রথম প্রোগ্রাম চালানো শিখুন।"
category: cours
label: "পাঠ ০১ · ইনস্টলেশন"
minutes: 8
order: 1
published: 2026-12-09
updated: 2026-12-09
related: [variables-types-python, indentation-python, environnement-virtuel-python]
locale: bn
translationKey: installer-python
---
Python দিয়ে স্ক্রিপ্ট, স্বয়ংক্রিয় কাজ ও তথ্য প্রক্রিয়াকরণ করা যায়। নির্দেশ চালাতে ইন্টারপ্রেটার এবং লিখতে টেক্সট এডিটর দরকার। ভাষাভেদে ফল মেলানোর জন্য কোডের মূল নাম ও বার্তা অপরিবর্তিত রাখা হয়েছে।

## আপনার সিস্টেমে Python ইনস্টল করুন

Windows-এ python.org-এর নির্দেশ মেনে চলুন; ইনস্টলার PATH-এর বিকল্প দিলে নির্বাচন করুন। ইনস্টল ম্যানেজার py কমান্ডও দিতে পারে। macOS-এ python.org থেকে Python 3 নিন। Linux-এ আগে বর্তমান সংস্করণ পরীক্ষা করুন, প্রয়োজনে ডিস্ট্রিবিউশনের প্যাকেজ ম্যানেজার ব্যবহার করুন; Ubuntu/Debian-এ প্যাকেজ তালিকা হালনাগাদের পর sudo apt install python3 চলে। সিস্টেমের Python অক্ষত রাখুন। [অফিশিয়াল নির্দেশনা](https://docs.python.org/3.13/using/index.html) দেখুন।


## ইনস্টলেশন পরীক্ষা করুন

Windows PowerShell-এ py --version এবং macOS/Linux-এ python3 --version দিন। Python 3 ও সংস্করণ নম্বর দেখা উচিত। কমান্ড না পেলে টার্মিনাল নতুন করে খুলে ইনস্টলেশন পরীক্ষা করুন; কোনো সেটআপে python --version-ও চলে।

```shell
py --version
```
```shell
python3 --version
```

## Python ফাইল তৈরি করুন

mes-programmes ফোল্ডারে bonjour.py নামে সাধারণ টেক্সট ফাইল তৈরি করুন। এক্সটেনশন সত্যিই .py কি না দেখুন। উদাহরণে prenom নামটি Sam লেখার সঙ্গে যুক্ত হয়, তারপর সম্ভাষণ দেখানো হয়।

```python
prenom = "Sam"
print(f"Bonjour {prenom} !")
```

## প্রোগ্রাম চালান

ফাইলের ফোল্ডারে টার্মিনাল খুলুন। Windows-এ py bonjour.py, macOS/Linux-এ python3 bonjour.py দিন। ফল Bonjour Sam !। ফাইল না পেলে বর্তমান ফোল্ডার ও নাম পরীক্ষা করুন। পরিবর্তন আগে সংরক্ষণ করুন।


## নিজে পরিবর্তন করুন

Sam-এর বদলে নিজের নাম লিখে আরেকটি print যোগ করুন। সংরক্ষণ করে আবার চালান। এরপর [ভেরিয়েবল ও ধরন](/bn/cours/variables-types-python/) শিখুন।
