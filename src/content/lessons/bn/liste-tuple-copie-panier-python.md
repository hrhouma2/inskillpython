---
title: "Python-এ list নাকি tuple? গতকালের রসিদের অঙ্ক বদলাল কেন"
description: "নেস্টেড লিস্ট কপি করার পর ৮০০ সেন্টের রসিদ কীভাবে ৪৭৫ হয়ে যায়, তা খুঁজে দেখুন। রসিদের প্রতিটি লাইন স্থির রাখুন আর একই পণ্যের দুই দাম পরীক্ষা করুন।"
category: tutoriels
label: "কর্মশালা · কার্ট কপি করা"
minutes: 16
order: 23
published: 2026-12-26
updated: 2026-12-26
related: [liste-ou-tuple-python, mini-projet-notes-json-python]
locale: bn
translationKey: liste-tuple-copie-panier-python
---
গতকাল রসিদে মোট **৮০০ সেন্ট** ছিল। আজ সেই রসিদেই দেখাচ্ছে **৪৭৫ সেন্ট**। আপনি তো শুধু পরের ক্রেতার কার্ট বদলেছেন। দুই লেনদেনে এখনও কোন অবজেক্টটি ভাগাভাগি হচ্ছে?

প্রতি লাইনে আছে `[পণ্যের কোড, সংখ্যা, প্রতি এককের দাম সেন্টে]`। ৩২৫ করে দুটি A আর ১৫০ দিয়ে একটি B কিনলে মোট `2 × 325 + 150 = 800`। সব দাম পূর্ণসংখ্যায় রাখা হয়েছে। তিনটি প্রোগ্রাম আলাদা করে চালান। Python 3 ছাড়া আর কোনো প্যাকেজ লাগবে না।

## ১. দুটি পরিবর্তন করে অভিন্ন লাইনটি খুঁজুন

কোড চালানোর আগে অনুমান করুন, কোন কোন কপিতে A-এর সংখ্যা দুই থেকে এক হবে? কোনগুলোতে নতুন পণ্য C-ও দেখা যাবে? কোন কাঠামোতে কী পরিবর্তন করা যায়, তা জানতে [লিস্ট ও টাপলের তুলনা](/bn/tutoriels/liste-ou-tuple-python/) দেখুন।

```python
def total(rows):
    return sum(qty * cents for sku, qty, cents in rows)


cart = [["A", 2, 325], ["B", 1, 150]]
alias = cart
shallow = cart.copy()
outer_tuple = tuple(cart)

assert total(cart) == 800
assert alias is cart
assert shallow is not cart
assert shallow[0] is outer_tuple[0] is cart[0]

cart[0][1] = 1
cart.append(["C", 1, 50])

print(total(alias), total(shallow), total(outer_tuple))
assert [len(x) for x in (alias, shallow, outer_tuple)] == [3, 2, 2]
```

```text
525 475 475
```

- `alias` এর ফল **৫২৫**। একই কার্টের দুটি নাম। সংখ্যা বদলেছে, C-ও যোগ হয়েছে।
- `shallow` এর ফল **৪৭৫**। বাইরের লিস্ট নতুন বলে এতে C যোগ হয়নি। কিন্তু প্রথম লাইনটি কার্ট আর কপি দুটোতেই একই অবজেক্ট, তাই এখন একটিই A আছে।
- `outer_tuple` এর ফল **৪৭৫**। টাপলের রেফারেন্স দুটি আগের মতোই আছে। প্রথমটি যে লিস্টকে নির্দেশ করছে তার ভেতরে সংখ্যা বদলেছে।

শুধু `append` পরীক্ষা করলে শেষের দুটি কপিই ঠিক মনে হয়। `cart[0][1]` বদলালে বোঝা যায় যে প্রথম লাইনটি অভিন্ন। `==` দিয়ে মান তুলনা করা যায়। `is` দিয়ে দেখা যায় দুই দিকে একই অবজেক্ট আছে কি না।

## ২. দাম দেওয়ার সময় প্রতিটি লাইনের মান সংরক্ষণ করুন

কেনাকাটার সময় কার্ট লিস্ট হিসেবেই রাখুন। দাম দেওয়ার সময় প্রতি লাইনের পণ্যের কোডটি স্ট্রিং হিসেবে ও দুটি পূর্ণসংখ্যা নিয়ে একটি টাপল বানান। সব লাইন আরেকটি টাপলে রাখুন। এরপর কার্ট আবার ব্যবহার করলেও রসিদের সংখ্যা ও দাম ঠিক থাকবে।

```python
def snapshot(cart):
    lines = []
    for n, row in enumerate(cart, start=1):
        if type(row) not in (list, tuple) or len(row) != 3:
            raise ValueError(f"row {n}: expected 3 fields")
        sku, qty, cents = row
        if type(sku) is not str or not sku.strip():
            raise ValueError(f"row {n}: sku")
        if type(qty) is not int or qty < 1:
            raise ValueError(f"row {n}: qty")
        if type(cents) is not int or cents < 0:
            raise ValueError(f"row {n}: cents")
        lines.append((sku.strip(), qty, cents))
    return tuple(lines)


def total(rows):
    return sum(qty * cents for sku, qty, cents in rows)


cart = [["A", 2, 325], ["B", 1, 150]]
receipt = snapshot(cart)
cart[0][1] = 1
cart.append(["C", 1, 50])

assert receipt == (("A", 2, 325), ("B", 1, 150))
print(total(receipt), total(cart))
assert total(snapshot([])) == 0
assert snapshot([[" G ", 1, 0]]) == (("G", 1, 0),)

for bad in [["A", 1], [" ", 1, 5], ["A", True, 5],
            ["A", 0, 5], ["A", 1, -1], ["A", 1, 1.5]]:
    try:
        snapshot([bad])
    except ValueError:
        continue
    raise AssertionError(bad)
```

```text
800 525
```

প্রথম সংখ্যাটি রসিদের মোট, দ্বিতীয়টি পরিবর্তিত কার্টের মোট। `receipt` এর পরীক্ষায় প্রতিটি লাইনও মেলানো হয়। এক লাইনে যত বেশি ধরা হয়েছে অন্য লাইনে তত কম ধরলে মোট ঠিক দেখাতে পারে।

**দাম শূন্য হতে পারে, কিন্তু সংখ্যা শূন্য হলে সমস্যা কোথায়?** এই দোকানে বিনামূল্যে উপহার দেওয়া হয়। কোনো পণ্য সরাতে পুরো লাইনটি বাদ দিন। খালি কার্টের আনুমানিক মোট শূন্য। টাইপ হুবহু মিলিয়ে দেখলে `True` বাদ যায়, যাকে Python-এ হিসাবের সময় এক ধরা হয়। `row 2: cents` দেখলে দ্বিতীয় লাইনের তৃতীয় ঘরটি পরীক্ষা করুন।

## ৩. চ্যালেঞ্জ — একই পণ্যের দুই দাম

পরের রসিদে ৩২৫ করে দুটি A আছে। তৃতীয় A-টি ছাড়ে ২০০ দিয়ে কেনা হয়েছে। একটি B-এর দাম ১৫০। আজ A-এর দাম ৪০০ আর B-এর ১৫০। ক্রেতা কত দিয়েছিলেন, আজ একই জিনিস কিনলে কত লাগবে আর পার্থক্য কত, তা হিসাব করুন। হিসাব বোঝানোর জন্য তিনটি লাইনই রাখুন।

<details><summary>সমাধান দেখুন আর বুঝুন কেন মোট ৭৫০ আসতে পারে</summary>

```python
def subtotals(receipt):
    amounts = {}
    for sku, qty, cents in receipt:
        amounts[sku] = amounts.get(sku, 0) + qty * cents
    return amounts


receipt = (("A", 2, 325), ("A", 1, 200), ("B", 1, 150))
catalog = {"A": 400, "B": 150}

by_sku = subtotals(receipt)
paid = sum(by_sku.values())
today = sum(qty * catalog[sku] for sku, qty, _ in receipt)

assert by_sku == {"A": 850, "B": 150}
assert subtotals(()) == {}
print(paid, today, today - paid)

catalog["A"] = 999
revised = sum(qty * catalog[sku] for sku, qty, _ in receipt)
assert (today, revised) == (1350, 3147)
assert sum(subtotals(receipt).values()) == 1000
```

```text
1000 1350 350
```

তিনটি A-এর দাম ছিল `650 + 200 = 850`। B যোগ করে ক্রেতা দিয়েছিলেন `1,000`। আজ শুধু তিনটি A কিনতেই লাগবে `1,200`। আপনার ফল `750` হলে হয়তো তিনটি A-এর জন্যই শেষের দামটি ধরেছেন। আগে প্রতি লাইনের দাম বের করুন, তারপর পণ্য অনুযায়ী যোগ করুন। শেষ পরীক্ষায় ক্যাটালগের দাম আবার বদলে দেখা হয়েছে যে পুরোনো রসিদের অঙ্ক একই থাকে।

</details>

## ৪. আপনার প্রোগ্রামে কোন কপি দরকার?

লাইনগুলো বদলে ছাড়ের প্রভাব দেখতে চাইলে `copy.deepcopy(cart)` এই কার্টের একটি আলাদা কপি দেয়। সেই কপি আপনি বদলাতে পারবেন। বিক্রি শেষ হলে `snapshot` শুধু প্রয়োজনীয় মানগুলো রাখে। প্রতি লাইনে ক্রেতার বেছে নেওয়া বিকল্পের লিস্ট থাকলে দাম দেওয়ার সময় সেটিকেও স্ট্রিংয়ের টাপলে বদলে নিন।

প্রোগ্রাম বন্ধ হলে মেমোরিতে রাখা রসিদ হারিয়ে যাবে। সংরক্ষণের জন্য [JSON লেখা ও পড়ার প্রকল্প](/bn/tutoriels/mini-projet-notes-json-python/) দেখুন। `json.loads` দিয়ে পড়লে JSON অ্যারে লিস্ট হিসেবে ফেরত আসে। লাইনগুলো `snapshot` এ পাঠান যাতে সেগুলো যাচাই করে আবার টাপল বানানো যায়।

Python-এর নথিতে [শ্যালো ও ডিপ কপি](https://docs.python.org/3/library/copy.html) এবং [অবজেক্টের পরিচয় ও মান](https://docs.python.org/3/reference/datamodel.html#objects-values-and-types) সম্পর্কে পড়ুন।
