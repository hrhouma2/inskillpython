---
title: "নতুনদের জন্য Python-এর ১৫টি অনুশীলন, ইঙ্গিত ও সমাধান"
description: "হিসাব, শর্ত, string, লুপ, তালিকা, dictionary, ফাংশন ও JSON-এর ১৫টি পরীক্ষিত Python অনুশীলন করুন।"
category: exercices
label: "কর্মশালা · ভিত্তি"
minutes: 50
order: 22
published: 2026-12-09
updated: 2026-12-09
related: ["boucle-for-python", "mini-projet-notes-json-python"]
locale: bn
translationKey: exercices-python-debutant
---
সহজ হিসাব থেকে সংগ্রহ ও ফাংশনে যান। সমাধান খোলার আগে চেষ্টা করুন। প্রতিটি প্রোগ্রাম স্বাধীন, মানক লাইব্রেরি ব্যবহার করে। ওপরের বাটনে সব ফাইল নিন।

## শুরুর আগে

[ফাইল চালানো](/bn/cours/installer-python/) ও [ভেরিয়েবল](/bn/cours/variables-types-python/) জানুন; পরে [লুপ](/bn/cours/boucles-python/), [তালিকা](/bn/cours/listes-python/) ও [ফাংশন](/bn/cours/fonctions-python/) লাগবে। আগে ফল ভাবুন, ইনপুট বদলান ও সীমা পরীক্ষা করুন। Assert সমাধানের ধারণা স্পষ্ট করে।

## অনুশীলন ১ — সময়কাল

প্রতিদিন 20 মিনিট, 7 দিনের মোট মিনিট বের করুন।

<details><summary>ইঙ্গিত</summary>

দৈনিক সময় দিনের সংখ্যা দিয়ে গুণ করুন।

</details>

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
minutes = 20 * 7
assert minutes == 140
print(minutes)
```

```text
140
```

দেখানো পর্যন্ত সংখ্যাই রাখুন; 15 মিনিট ও 4 দিনও চেষ্টা করুন।

</details>

## অনুশীলন ২ — তাপমাত্রা

C × 9 / 5 + 32 দিয়ে 25 Celsius-কে Fahrenheit করুন।

<details><summary>ইঙ্গিত</summary>

হিসাব ভেরিয়েবলে রাখুন, শুধু দেখানোর সময় format দিন।

</details>

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
celsius = 25
fahrenheit = celsius * 9 / 5 + 32
assert fahrenheit == 77
print(f"{fahrenheit:.1f}")
```

```text
77.0
```

শূন্য Celsius-এ 32 Fahrenheit আসা উচিত।

</details>

## অনুশীলন ৩ — জোড় সংখ্যা

জোড় পূর্ণসংখ্যায় True দিন, শূন্য ও ঋণাত্মকসহ।

<details><summary>ইঙ্গিত</summary>

দুই দিয়ে ভাগের ভাগশেষ দেখুন।

</details>

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
def is_even(number):
    return number % 2 == 0

assert is_even(0)
assert is_even(-4)
assert not is_even(7)
print(is_even(12))
```

```text
True
```

ফেরানো Boolean পরে শর্তে চলে।

</details>

## অনুশীলন ৪ — সর্বোচ্চ

শর্ত দিয়ে 8, 3, 12-এর বড়টি নিন।

<details><summary>ইঙ্গিত</summary>

সেরা মান রেখে পরেরটির সঙ্গে তুলনা করুন।

</details>

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
values = [8, 3, 12]
largest = values[0]
for value in values[1:]:
    if value > largest:
        largest = value
assert largest == 12
print(largest)
```

```text
12
```

শুরুতে তালিকা খালি নয় ধরা হয়েছে; max-ও আছে।

</details>

## অনুশীলন ৫ — স্বরবর্ণ

Programming-এ a, e, i, o, u গুনুন, বড়-ছোট অক্ষর উপেক্ষা করুন।

<details><summary>ইঙ্গিত</summary>

ছোট হাতের করে ওই অক্ষরগুলোর সদস্যতা দেখুন।

</details>

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
text = "Programming"
count = 0
for letter in text.lower():
    if letter in "aeiou":
        count += 1
assert count == 3
print(count)
```

```text
3
```

নিয়ম শুধু পাঁচ অক্ষরের; অন্য বর্ণমালায় বদলান।

</details>

## অনুশীলন ৬ — palindrome

দুই প্রান্তের ফাঁকা ও case বাদ দিয়ে Kayak উভয় দিকে একই কি না দেখুন।

<details><summary>ইঙ্গিত</summary>

পরিষ্কার string ও উল্টো slice মেলান।

</details>

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
def is_palindrome(text):
    normalized = text.strip().casefold()
    return normalized == normalized[::-1]

assert is_palindrome(" Kayak ")
assert not is_palindrome("Python")
print(is_palindrome("Kayak"))
```

```text
True
```

ভেতরের space ও যতিচিহ্ন থাকে; বাক্যের জন্য আলাদা নিয়ম চাই।

</details>

## অনুশীলন ৭ — ধনাত্মক যোগ

[3, -2, 0, 5]-এর শুধু শূন্যের বড় মান যোগ করুন।

<details><summary>ইঙ্গিত</summary>

ধনাত্মক হলেই মোটে যোগ করুন।

</details>

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
values = [3, -2, 0, 5]
total = 0
for value in values:
    if value > 0:
        total += value
assert total == 8
print(total)
```

```text
8
```

খালি ও সব ঋণাত্মক তালিকায় শূন্য থাকবে।

</details>

## অনুশীলন ৮ — জোড় বাছাই

[1, 2, 3, 4, 5, 6] থেকে জোড় সংখ্যার নতুন তালিকা করুন।

<details><summary>ইঙ্গিত</summary>

Comprehension লুপ ও শর্ত মেলায়।

</details>

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
values = [1, 2, 3, 4, 5, 6]
even = [value for value in values if value % 2 == 0]
assert even == [2, 4, 6]
assert len(values) == 6
print(even)
```

```text
[2, 4, 6]
```

মূল তালিকা একই থাকে; খালিও দেখুন।

</details>

## অনুশীলন ৯ — ক্রম রেখে পুনরাবৃত্তি বাদ

[3, 1, 3, 2, 1]-এ প্রথমবারের মান রাখুন।

<details><summary>ইঙ্গিত</summary>

Dictionary key অনন্য ও ঢোকানোর ক্রম ধরে।

</details>

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
values = [3, 1, 3, 2, 1]
unique = list(dict.fromkeys(values))
assert unique == [3, 1, 2]
print(unique)
```

```text
[3, 1, 2]
```

উপাদান hashable চাই; ভেতরের তালিকায় অন্য উপায় লাগে।

</details>

## অনুশীলন ১০ — শব্দগুচ্ছ গুনুন

Python rend les idées concrètes-এ ফাঁকা স্থান দিয়ে আলাদা দল গুনুন।

<details><summary>ইঙ্গিত</summary>

আর্গুমেন্ট ছাড়া split পরপর whitespace একসঙ্গে ধরে।

</details>

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
text = "Python rend les idées concrètes"
words = text.split()
assert len(words) == 5
assert "   ".split() == []
print(len(words))
```

```text
5
```

এটি whitespace ভাগ, ভাষা বা যতিচিহ্ন বিশ্লেষণ নয়।

</details>

## অনুশীলন ১১ — প্রতিটি শব্দ

code test code python test code-এর frequency dictionary করুন।

<details><summary>ইঙ্গিত</summary>

বাড়ানোর আগে get-এ শূন্য ডিফল্ট নিন।

</details>

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
counts = {}
for word in "code test code python test code".split():
    counts[word] = counts.get(word, 0) + 1
assert counts == {"code": 3, "test": 2, "python": 1}
print(counts)
```

```text
{'code': 3, 'test': 2, 'python': 1}
```

প্রথম উপস্থিতির ক্রম থাকে; খালি string পরীক্ষা করুন।

</details>

## অনুশীলন ১২ — গড়

খালি তালিকা প্রত্যাখ্যান করা mean ফাংশন লিখুন।

<details><summary>ইঙ্গিত</summary>

যোগকে সংখ্যা দিয়ে ভাগ করার আগে খালি কি না দেখুন।

</details>

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
def average(values):
    if not values:
        raise ValueError("At least one value is required")
    return sum(values) / len(values)

assert average([10, 14, 18]) == 14
assert average([7]) == 7
try:
    average([])
except ValueError:
    pass
else:
    raise AssertionError("An empty list was accepted")
print(average([10, 14, 18]))
```

```text
14.0
```

ব্যতিক্রম খালি অবস্থা স্পষ্ট করে; ইচ্ছেমতো শূন্য তথ্যের অর্থ বদলায়।

</details>

## অনুশীলন ১৩ — সর্বনিম্ন ও সর্বোচ্চ

[8, 3, 12]-এর দুই প্রান্ত ফেরত নিয়ে unpack করুন।

<details><summary>ইঙ্গিত</summary>

ফাংশন দুই উপাদানের tuple দিতে পারে।

</details>

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
def extremes(values):
    if not values:
        raise ValueError("At least one value is required")
    return min(values), max(values)

low, high = extremes([8, 3, 12])
assert (low, high) == (3, 12)
print(low, high)
```

```text
3 12
```

দুই নাম অবস্থান মেনে চলে; এক উপাদানও পরীক্ষা করুন।

</details>

## অনুশীলন ১৪ — রেকর্ড বাছুন

তিন নম্বরের রেকর্ডে অন্তত 10 পাওয়া নাম দেখান।

<details><summary>ইঙ্গিত</summary>

Dictionary ঘুরে score field দেখুন।

</details>

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
records = [
    {"name": "Lina", "score": 14},
    {"name": "Sam", "score": 8},
    {"name": "Noe", "score": 10},
]
passed = [row["name"] for row in records if row["score"] >= 10]
assert passed == ["Lina", "Noe"]
print(passed)
```

```text
['Lina', 'Noe']
```

10 অন্তর্ভুক্ত; তালিকায় একই নামের মানুষ আলাদা থাকে।

</details>

## অনুশীলন ১৫ — JSON আদানপ্রদান

আরবি নাম ও নম্বরের প্রতিবেদন JSON করে আবার পড়ুন।

<details><summary>ইঙ্গিত</summary>

json.dumps ও json.loads নিন, Unicode পাঠযোগ্য রাখুন।

</details>

<details><summary>সমাধান ও ব্যাখ্যা দেখুন</summary>

```python
import json

report = {"name": "لينا", "scores": [14, 17]}
text = json.dumps(report, ensure_ascii=False)
restored = json.loads(text)
assert restored == report
assert "لينا" in text
print(restored["name"])
```

```text
لينا
```

এটি মেমোরিতে চলে; নির্দেশিত প্রকল্প ফাইল লেখা দেখায়।

</details>

## আপনার পরের প্রোগ্রাম

তিন অনুশীলন ফাংশনে মিলিয়ে রেকর্ড পড়ুন, প্রতিবেদন হিসাব ও সংরক্ষণ করুন। [নম্বর ও JSON প্রকল্প](/bn/tutoriels/mini-projet-notes-json-python/) বা [৪০ প্যাটার্ন](/bn/exercices/motifs-python/) করুন।
