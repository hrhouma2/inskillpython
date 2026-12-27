---
title: "Python ডিকশনারি দিয়ে ভোট গোনা ও সমান ভোটের ফল দেখানো"
description: "পাঁচটি বৈধ ভোটের মধ্যে তিনটি হারাল কেন? ধাপে ধাপে Python ডিকশনারি দেখুন, dict.get দিয়ে গণনা ঠিক করুন এবং সমান ভোট ও ফাঁকা ব্যালটের পরীক্ষা করুন।"
category: tutoriels
label: "টিউটোরিয়াল · ভোট গণনা"
minutes: 14
order: 25
published: 2026-12-26
updated: 2026-12-26
related: [dictionnaires-python, parcourir-dictionnaire-python]
locale: bn
translationKey: dictionnaire-compter-votes-python
---
ক্লাবের টি-শার্টের রং বেছে নেওয়া হচ্ছে। ছয়টি উত্তর এল। প্রথম প্রোগ্রাম বলছে দুই রং একটি করে ভোট পেয়েছে। অথচ আপনার মনে আছে প্রথম আর শেষ ব্যালটেই Blue লেখা ছিল। বাকি ভোট কোথায় গেল?

## কোন ভোট গুনবেন ঠিক করুন

তালিকার প্রতিটি স্ট্রিং আলাদা একটি ব্যালট। দুজন একই রং বেছে নিতে পারেন, তাই একই উত্তর একাধিকবার এলেও গুনতে হবে। খালি স্ট্রিং আর শুধু ফাঁকা জায়গা আছে এমন উত্তর বাদ দিন।

[Python ডিকশনারিতে](/bn/cours/dictionnaires-python/) কী হলো রঙের নাম আর মান হলো তার ভোটসংখ্যা। `strip()` দুই প্রান্তের ফাঁকা জায়গা সরায়। `casefold()` ব্যবহার করলে ইংরেজি বড় আর ছোট হাতের অক্ষরের পার্থক্য উপেক্ষা করে তুলনা করা যায়। তাই `" blue "` আর `"Blue"` একই কী `"blue"` পায়। এখানে নিজের মতো করে রঙের নাম লেখা যায়। প্রোগ্রাম অনুবাদ করে না বলে `"Blue"` আর `"Bleu"` আলাদা থাকে।

ZIP-এর তিনটি স্ক্রিপ্ট আলাদাভাবে চালানো যায়। প্রথমটি চালানোর আগে হাতে গুনে দেখুন কতটি ভোট বৈধ।

## হারানো তিনটি ভোট খুঁজুন

```python
votes = ["Blue", "Red", " blue ", "", "RED", "Blue"]
scores = {}

for vote in votes:
    cle = vote.strip().casefold()
    if not cle:
        continue
    scores[cle] = 1

print(scores)
print(sum(scores.values()))
```

```text
{'blue': 1, 'red': 1}
2
```

প্রোগ্রাম কোনো ত্রুটি দেখায় না। তৃতীয় ব্যালটে `scores[cle] = 1` চালালে `blue`-এর আগের ১-এর জায়গায় আবার ১ বসে। পঞ্চম আর ষষ্ঠ ব্যালটেও একই ঘটনা ঘটে। কোন কোন রং এসেছে জানা যাচ্ছে, কিন্তু কতবার এসেছে সেই তথ্য হারিয়ে গেছে।

`len(scores)` আলাদা রঙের সংখ্যা দেয়। `sum(scores.values())` হওয়া উচিত বৈধ ভোটের সংখ্যা, এখানে পাঁচ। সবাই আলাদা রং বেছে নিলে এই ভুল ধরা পড়ত না।

## এক যোগ করার আগে পুরোনো মান পড়ুন

```python
votes = ["Blue", "Red", " blue ", "", "RED", "Blue"]
scores = {}

for ligne, vote in enumerate(votes, start=1):
    cle = vote.strip().casefold()
    if not cle:
        continue
    avant = scores.get(cle, 0)
    scores[cle] = scores.get(cle, 0) + 1
    print(ligne, cle, avant, "->", scores[cle])

print(scores)
assert scores == {"blue": 3, "red": 2}
assert sum(scores.values()) == 5
```

```text
1 blue 0 -> 1
2 red 0 -> 1
3 blue 1 -> 2
5 red 1 -> 2
6 blue 2 -> 3
{'blue': 3, 'red': 2}
```

`3 blue 1 -> 2` অর্থ তৃতীয় ব্যালটে নীলের ভোট এক থেকে দুই হয়েছে। `enumerate` ব্যালটের মূল ক্রম বজায় রাখে। চতুর্থ ব্যালট ফাঁকা বলে `continue` সেটি এড়িয়ে গেছে, তাই ৪ দেখা যায় না।

নতুন রং পেলে `scores.get(cle, 0)` কোনো কী তৈরি না করে শূন্য দেয়। Python ডান পাশের হিসাব করে এক যোগ করে ফল রাখে। পরিবর্তন দেখানোর জন্য `avant` আগের মান ধরে রাখে। চাইলে `scores[cle] = avant + 1` লিখতে পারেন। কী না থাকলে `scores[cle] += 1` থেকে `KeyError` হবে।

## চ্যালেঞ্জ — ক্লাব কী ফল ঘোষণা করবে?

আরও দুটি উত্তর এল, `" red "` আর `"  "`। এখন কতটি ভোট বৈধ? সর্বোচ্চ ভোট পাওয়া সব রং এমন ক্রমে দেখান যেন লাল আগে গুনলেও ক্রম না বদলায়। সব ব্যালট ফাঁকা হলে কী ফেরত দেবেন তাও ভাবুন।

<details><summary>হিসাব, সম্পূর্ণ প্রোগ্রাম ও পরীক্ষাগুলো দেখুন</summary>

লাল আরও একটি ভোট পেল। ফাঁকা ব্যালটে হিসাব বদলাল না। ছয়টি বৈধ ভোটের মধ্যে দুই রং তিনটি করে পেল। সব ব্যালট ফাঁকা হলে কেউ জেতে না।

```python
def compter(votes):
    scores = {}
    for vote in votes:
        cle = vote.strip().casefold()
        if cle:
            scores[cle] = scores.get(cle, 0) + 1
    return scores


def gagnants(scores):
    if not scores:
        return []
    maximum = max(scores.values())
    return sorted(cle for cle, n in scores.items() if n == maximum)


votes = ["Blue", "Red", " blue ", "", "RED", "Blue"]
scores = compter(votes)
egalite = compter(votes + [" red ", "  "])
vide = compter(["", "   "])

for resultat in (scores, egalite, vide):
    print(resultat, gagnants(resultat))

assert gagnants(scores) == ["blue"]
assert egalite == {"blue": 3, "red": 3}
assert gagnants(egalite) == ["blue", "red"]
assert gagnants(compter(["Red"] + votes)) == ["blue", "red"]
assert gagnants(vide) == []
assert compter([]) == {}
assert compter(["Blue", "Blue", "BLUE"]) == {"blue": 3}
assert compter(["Blue", "Bleu"]) == {"blue": 1, "bleu": 1}
```

```text
{'blue': 3, 'red': 2} ['blue']
{'blue': 3, 'red': 3} ['blue', 'red']
{} []
```

`compter` প্রতিবার নতুন ডিকশনারি তৈরি করে। ডিকশনারি খালি হলে `gagnants` ফাঁকা তালিকা ফেরত দেয়, তাই `max` চালাতে হয় না। অন্যথায় সর্বোচ্চ ভোটসংখ্যা খুঁজে `items()` থেকে সেই মানের সব কী রাখা হয়। `sorted` কেবল দেখানোর ক্রম ঠিক করে।

সমান ভোটের দুটি উদাহরণে `max(scores, key=scores.get)` চালিয়ে দেখুন। সর্বোচ্চ মান থাকা কীগুলোর মধ্যে প্রথমটিই শুধু ফেরত পাবেন। `["Red"]` দিয়ে শুরু হওয়া পরীক্ষাটি দেখায় কেন এভাবে আগে গোনা রং সুবিধা পাবে।

</details>

## নির্দিষ্ট বিকল্পের জন্য নিয়ম বদলান

শুধু Blue আর Red গ্রহণযোগ্য হলে ফাঁকা ব্যালট বাদ দেওয়ার পর `"Bleu"`-এর মতো অচেনা উত্তর আলাদা গুনুন। `["Blue", "Bleu", " ", "RED"]` থেকে দুটি বৈধ ভোট, একটি অচেনা উত্তর আর একটি ফাঁকা ব্যালট পাওয়ার কথা। তিনটি বিভাগের যোগফল হবে চার।

এবার শিখুন [items() দিয়ে কী ও মান পড়ার পদ্ধতি](/bn/tutoriels/parcourir-dictionnaire-python/)। Python-এর নথিতে [casefold](https://docs.python.org/3.13/library/stdtypes.html#str.casefold), [dict.get](https://docs.python.org/3.13/library/stdtypes.html#dict.get) ও [max](https://docs.python.org/3.13/library/functions.html#max) দেখুন।
