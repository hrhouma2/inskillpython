---
title: "Python ব্যতিক্রম: try, except, else ও finally"
description: "Python traceback পড়ে ValueError সামলান; raise, else, finally ও মূল কারণের সম্পর্ক পরীক্ষিত উদাহরণে বুঝুন।"
category: cours
label: "পাঠ ১০ · ব্যতিক্রম"
minutes: 12
order: 10
published: 2026-12-09
updated: 2026-12-09
related: ["input-python", "indentation-python"]
locale: bn
translationKey: exceptions-python
---
ব্যতিক্রম বোঝায় কাজ স্বাভাবিকভাবে শেষ হয়নি। পরের পদক্ষেপ জানা থাকলে ছোট try ও নির্দিষ্ট except ব্যবহার করুন।

## সংশোধনের আগে ভুল পড়ুন

Traceback-এর শেষ লাইনে ধরন ও বার্তা, আগের লাইনে কলের পথ থাকে। ValueError ভুল মান, TypeError ভুল ধরন, KeyError অনুপস্থিত key এবং FileNotFoundError অনুপস্থিত ফাইল। সিনট্যাক্স বা [ইন্ডেন্টেশন](/bn/tutoriels/indentation-python/) ভুল চলাই আটকাতে পারে।


## প্রত্যাশিত রূপান্তর ভুল ধরুন

ব্যর্থ হতে পারে এমন কাজ ছোট try-তে রাখুন, জানা ধরন ধরুন। উদাহরণ The quantity must be an integer দেখিয়ে চলে। ধরন ছাড়া except অনিচ্ছাকৃত ঘটনাও আড়াল করে।

```python
text = "twelve"
try:
    quantity = int(text)
except ValueError:
    print("The quantity must be an integer")
```

## else ও finally বুঝুন

try সফল হলে else, কাঠামো ছাড়ার সময় finally চলে। ফল [24, 'finished']। int ব্যর্থ হলেও শেষ append হয়। ফাইল পরিষ্কার করতে সাধারণত with ভালো।

```python
events = []
try:
    number = int("12")
except ValueError:
    events.append("invalid")
else:
    events.append(number * 2)
finally:
    events.append("finished")

assert events == [24, "finished"]
print(events)
```

## raise দিয়ে ভুল মান আটকান

সঠিক ধরনের মানও সীমার বাইরে হতে পারে। bool int-এর উপধরন, তাই স্পষ্টভাবে আটকানো হয়েছে; সীমা পরীক্ষা NaN-ও আটকায়। Scores checked আসে। ব্যবহারকারীর ইনপুটে শর্ত ও raise ব্যবহার করুন, শুধু বন্ধ করা যায় এমন assert নয়।

```python
def validate_score(score):
    if isinstance(score, bool) or not isinstance(score, (int, float)):
        raise TypeError("A numeric score is required")
    if not 0 <= score <= 20:
        raise ValueError("The score must be between 0 and 20")
    return score

assert validate_score(14) == 14
for invalid in [-1, 21, float("nan")]:
    try:
        validate_score(invalid)
    except ValueError:
        pass
    else:
        raise AssertionError("An invalid score was accepted")
print("Scores checked")
```

## মূল কারণ রাখুন

raise ... from ... বার্তা বদলানোর সময় মূল কারণ ধরে। The quantity field is missing-এর পেছনে KeyError পাওয়া যায়। ভুল রূপান্তর আলাদা ধরা হয়; অপ্রত্যাশিত TypeError ছড়াতে পারে।

```python
def read_record(record):
    try:
        return int(record["quantity"])
    except KeyError as error:
        raise ValueError("The quantity field is missing") from error
    except ValueError as error:
        raise ValueError("The quantity field is not an integer") from error

assert read_record({"quantity": "3"}) == 3
try:
    read_record({})
except ValueError as error:
    assert isinstance(error.__cause__, KeyError)
    print(error)
```

## অনুশীলন ও অভ্যাস

লেখাকে 1–5 পূর্ণসংখ্যায় বদলান। 1, 5, 0, 6, খালি ও abc পরীক্ষা করুন। যাচাই ইন্টারফেস থেকে আলাদা রাখুন; ভুল হলে আবার চান বা থামুন। [input](/bn/cours/input-python/) এবং [অফিশিয়াল ব্যতিক্রম পাঠ](https://docs.python.org/3.13/tutorial/errors.html) দেখুন।
