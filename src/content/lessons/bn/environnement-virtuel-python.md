---
title: "venv দিয়ে Python ভার্চুয়াল এনভায়রনমেন্ট"
description: "Windows, macOS ও Linux-এ Python venv বানান, ইন্টারপ্রেটার যাচাই করুন, pip ব্যবহার এবং dependencies ভাগ করুন।"
category: tutoriels
label: "টিউটোরিয়াল · ভার্চুয়াল এনভায়রনমেন্ট"
minutes: 12
order: 14
published: 2026-12-09
updated: 2026-12-09
related: ["installer-python", "python-reference-complete"]
locale: bn
translationKey: environnement-virtuel-python
---
venv প্রকল্পের প্যাকেজ আলাদা রাখে। যে ইন্টারপ্রেটার তৈরি করে তার সংস্করণই ব্যবহার হয়; নিজে অন্য Python সংস্করণ ইনস্টল করে না।

## প্রকল্পের ফোল্ডার প্রস্তুত করুন

[Python](/bn/cours/installer-python/) ইনস্টল করে প্রকল্পে টার্মিনাল খুলুন। .venv প্রচলিত নাম। মানক লাইব্রেরির উদাহরণে বাইরের প্যাকেজ লাগে না; নির্ভরতা এলে আলাদা পরিবেশ কাজে দেয়।


## Windows-এ venv বানান

PowerShell ব্যবহার করুন। py না থাকলে ইনস্টল করা Python দিয়ে -m venv চালান। স্পষ্ট executable পাথে activation ছাড়াই পরিবেশের Python চলে; activation শুধু সুবিধা।

```shell
py -3 -m venv .venv
.\.venv\Scripts\python.exe --version
.\.venv\Scripts\python.exe -m pip --version
```

## macOS বা Linux-এ venv বানান

সাধারণত python3 নিন। কিছু Linux-এ python3-venv প্যাকেজ লাগে। ডিস্ট্রিবিউশনের নির্দেশ মেনে সিস্টেম Python রাখুন।

```shell
python3 -m venv .venv
.venv/bin/python --version
.venv/bin/python -m pip --version
```

## চলমান ইন্টারপ্রেটার যাচাই

verifier.py পরিবেশের Python দিয়ে চালান। প্রথম পাথ .venv-এর, দ্বিতীয় ফল True হওয়া উচিত। False সাধারণত অন্য ইন্টারপ্রেটার বোঝায়। এডিটরেও পরিবেশটি বাছুন। Windows ও পরে macOS/Linux কমান্ড আছে; mon_programme.py বদলে নিজের ফাইল দিন।

```python
import sys

print(sys.executable)
print(f"Virtual environment: {sys.prefix != sys.base_prefix}")
```
```shell
.\.venv\Scripts\python.exe -m pip list
.\.venv\Scripts\python.exe mon_programme.py
```
```shell
.venv/bin/python -m pip list
.venv/bin/python mon_programme.py
```

## Dependencies ইনস্টল ও ভাগ করুন

পরিবেশের Python-এর সঙ্গে -m pip নিন। Windows-এ .venv/bin/python-এর বদলে .\.venv\Scripts\python.exe। freeze সংস্করণ লেখে। সোর্স ও requirements.txt রাখুন; .gitignore-এ .venv/ দিন। অন্য মেশিনে কপি না করে আবার বানান, কারণ পাথ ও প্যাকেজ সিস্টেমনির্ভর।

```shell
.venv/bin/python -m pip install requests
.venv/bin/python -m pip freeze > requirements.txt
```
```shell
.venv/bin/python -m pip install -r requirements.txt
```

## যাচাই অনুশীলন

সিস্টেম ও .venv Python দিয়ে verifier.py চালিয়ে পাথ ও বুলিয়ান তুলনা করুন। [venv রেফারেন্স](https://docs.python.org/3.13/library/venv.html) ও [টিউটোরিয়াল](https://docs.python.org/3.13/tutorial/venv.html) পড়ুন।
