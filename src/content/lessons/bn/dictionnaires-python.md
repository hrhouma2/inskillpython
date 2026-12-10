---
title: "Python dictionary: dict তৈরি, পড়া ও বদল"
description: "Python dict, get, items ও pop দিয়ে মজুত, শব্দের সংখ্যা এবং একাধিক রেকর্ড পরিচালনা শিখুন।"
category: cours
label: "পাঠ ০৯ · ডিকশনারি"
minutes: 12
order: 9
published: 2026-12-09
updated: 2026-12-09
related: ["parcourir-dictionnaire-python", "listes-python"]
locale: bn
translationKey: dictionnaires-python
---
Dictionary key-এর সঙ্গে value যুক্ত করে। অবস্থানের বদলে নাম দিয়ে তথ্য খোঁজা যায়; মানের ধরন আলাদা হতে পারে।

## তৈরি করে মান পড়ুন

কোঁকড়া বন্ধনীতে কমা-আলাদা key:value জোড়া থাকে। উদাহরণে 14 আসে। [] দিয়ে অনুপস্থিত key পড়লে KeyError; get key না যোগ করে ডিফল্ট বা None দেয়। in key-এর উপস্থিতি দেখে।

```python
profile = {"name": "Lina", "score": 14}
assert profile["name"] == "Lina"
assert profile.get("city", "unknown") == "unknown"
assert "city" not in profile
print(profile["score"])
```

## যোগ, বদল ও মুছুন

পুরোনো key-তে মান দিলে বদলায়, নতুনটিতে যোগ হয়। pop মুছে মান ফেরায়। ঢোকানোর ক্রম থাকে; মান বদলালে key সরবে না। pop-এর ডিফল্ট অনুপস্থিত key-এর ভুল এড়ায়।

```python
stock = {"notebook": 4, "pen": 8}
stock["notebook"] = 6
stock["eraser"] = 2
removed = stock.pop("pen")
assert removed == 8
assert stock == {"notebook": 6, "eraser": 2}
print(stock)
```

## Key ও value ঘুরুন

সরাসরি লুপে key, items-এ জোড়া, keys-এ key এবং values-এ মান পাওয়া যায়। ফল notebook: 6 ও eraser: 2। View পরিবর্তন দেখায়। চলার সময় key যোগ/মুছবেন না; আগে তালিকায় নিন।

```python
stock = {"notebook": 6, "eraser": 2}
for product, quantity in stock.items():
    print(f"{product}: {quantity}")

assert list(stock.keys()) == ["notebook", "eraser"]
assert sum(stock.values()) == 8
```

## বারের সংখ্যা গুনুন

প্রতিটি শব্দ key এবং তার মান গিনতি। get(word, 0) প্রথমে শূন্য দেয়, পরে বাড়ানো মান রাখা হয়। collections.Counter-ও আছে।

```python
words = ["python", "code", "python", "test", "code", "python"]
counts = {}
for word in words:
    counts[word] = counts.get(word, 0) + 1

assert counts == {"python": 3, "code": 2, "test": 1}
print(counts)
```

## একাধিক রেকর্ড রাখুন

Dictionary-এর তালিকায় একই নামের মানুষও আলাদা রেকর্ড। একটি dictionary-তে নাম key হলে দ্বিতীয় একই নাম আগের রেকর্ড মুছে দেয়।

```python
learners = [
    {"name": "Lina", "score": 14},
    {"name": "Sam", "score": 8},
]
passed = [record["name"] for record in learners if record["score"] >= 10]
assert passed == ["Lina"]
print(passed)
```

## Key বাছুন ও অনুশীলন করুন

Key hashable হতে হবে: string, integer বা hashable উপাদানের টাপল চলে, তালিকা নয়। {} খালি dict, set() খালি set। তিন পণ্যের মজুত বানিয়ে যোগ, পরিমাণ বৃদ্ধি ও 3-এর নিচে দেখান। অনুপস্থিত key ও খালি dict পরীক্ষা করুন। [লুপ পাঠ](/bn/tutoriels/parcourir-dictionnaire-python/) এবং [রেফারেন্স](https://docs.python.org/3.13/library/stdtypes.html#mapping-types-dict) দেখুন।
