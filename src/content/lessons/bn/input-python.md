---
title: "Python input: পড়া, রূপান্তর ও যাচাই"
description: "input দিয়ে টার্মিনালের লেখা পড়ুন, পূর্ণসংখ্যায় বদলান, ভুল মান ধরুন এবং প্রয়োজনে আবার জিজ্ঞেস করুন।"
category: cours
label: "পাঠ ০৮ · ব্যবহারকারীর ইনপুট"
minutes: 12
order: 8
published: 2026-12-09
updated: 2026-12-09
related: ["variables-types-python", "exceptions-python"]
exampleInputs: {"1": " Lina \n", "2": "4\n", "4": "abc\n-1\n3\n"}
locale: bn
translationKey: input-python
---
input() এক লাইন পড়ে string ফেরায়। হিসাবের আগে রূপান্তর ও নিয়ম পরীক্ষা করুন। আগে [ভেরিয়েবল](/bn/cours/variables-types-python/) ও [শর্ত](/bn/cours/conditions-python/) দেখুন।

## লেখা পড়ুন

টার্মিনালে ফাইল চালিয়ে Name: এ Lina লিখুন। শেষ ফল Hello Lina!। strip দুই প্রান্তের ফাঁকা জায়গা সরায়। input শেষ newline ফেরায় না; সরাসরি Enter দিলে খালি string হতে পারে।

```python
name = input("Name: ").strip()
print(f"Hello {name}!")
```

## পূর্ণসংখ্যায় রূপান্তর

4 দিলে Total = 12। int ছাড়া "4" * 3 হয় "444"। int সরাসরি "4.5" নেয় না; পূর্ণসংখ্যা চাইলে ভগ্নাংশ নিঃশব্দে বাদ না দিয়ে ভুল জানাতে হবে।

```python
quantity = int(input("Quantity: "))
print(f"Total = {quantity * 3}")
```

## হিসাবের আগে যাচাই

রূপান্তর সফল হলেও ঋণাত্মক পরিমাণ অগ্রহণযোগ্য হতে পারে। টার্মিনাল থেকে যাচাই ফাংশন আলাদা রাখুন। উদাহরণে ধনাত্মক, শূন্য ও চার ভুল ইনপুট দেখে Validation OK আসে। [ব্যতিক্রম](/bn/cours/exceptions-python/) দেখুন।

```python
def read_positive_integer(text):
    try:
        value = int(text.strip())
    except ValueError as error:
        raise ValueError("Enter an integer") from error
    if value < 0:
        raise ValueError("Enter zero or a positive integer")
    return value

assert read_positive_integer(" 12 ") == 12
assert read_positive_integer("0") == 0
for invalid in ["abc", "3.5", "-1", ""]:
    try:
        read_positive_integer(invalid)
    except ValueError:
        pass
    else:
        raise AssertionError("Invalid input was accepted")
print("Validation OK")
```

## ভুল হলে আবার জিজ্ঞেস করুন

abc, -1, তারপর 3 দিন। প্রথম দুটি বাদ, শেষটিতে Accepted = 3। continue পরের ধাপ শুরু করে, break বের হয়। Ctrl+C থামায়; লাইন ছাড়া ইনপুট শেষ হলে EOFError হয়।

```python
while True:
    text = input("Quantity: ")
    try:
        quantity = int(text)
    except ValueError:
        print("An integer is required")
        continue
    if quantity < 0:
        print("The quantity must be zero or positive")
        continue
    break

print(f"Accepted = {quantity}")
```

## সাধারণ ভুল ও অনুশীলন

উইন্ডো বন্ধ হলে আগে খোলা টার্মিনাল থেকে চালান। সংখ্যা বানাতে int/float নিন, eval নয়। দশমিক কমার নিয়ম স্পষ্ট করুন। 0–120 বয়স গ্রহণের ফাংশন লিখে দুই সীমা, খালি ও 121 পরীক্ষা করুন। [input নির্দেশনা](https://docs.python.org/3.13/library/functions.html#input) দেখুন।
