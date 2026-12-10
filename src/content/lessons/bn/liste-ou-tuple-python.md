---
title: "Python list নাকি tuple: কোনটি নেবেন?"
description: "পরিবর্তন, unpacking, অগভীর কপি ও dictionary key-এর ভিত্তিতে Python list ও tuple তুলনা করুন।"
category: tutoriels
label: "টিউটোরিয়াল · সংগ্রহ বাছাই"
minutes: 9
order: 12
published: 2026-12-09
updated: 2026-12-09
related: [tuples-python, listes-python]
locale: bn
translationKey: liste-ou-tuple-python
---
যোগ, বাদ বা বদলের জন্য list; নির্দিষ্ট অবস্থানের সম্পর্কিত মানে tuple, যেমন স্থানাঙ্ক। দুটিই ক্রম, পুনরাবৃত্তি ও ইনডেক্স মানে।

## মূল কাজ তুলনা করুন

List [3, 8], tuple (3, 8)। দুটিতে ইনডেক্স 0 ও unpacking আছে। List-এ ইনডেক্স বদল ও append চলে; tuple-এ নতুন বস্তু লাগে। List dict-এর key নয়; tuple তখনই, যখন সব উপাদান hashable। অবস্থান স্থির হলেও ভেতরের বস্তু বদলাতে পারে।


## বদলানো সংগ্রহে list

append কাজ যোগ করে, pop শেষ করা কাজ মুছে ফেরায়। দুটিই তালিকা বদলায়। পুরোনো কাঠামো দরকার হলে আগে কপি করুন।

```python
a_etudier = ["variables", "boucles"]
a_etudier.append("fonctions")
terminee = a_etudier.pop(0)

assert terminee == "variables"
assert a_etudier == ["boucles", "fonctions"]
```

## সম্পর্কিত মানে tuple

দুই স্থানাঙ্ক মিলে অবস্থান; unpacking প্রতিটির ভূমিকা বোঝায়। ফাংশন নতুন tuple দেয়, depart অপরিবর্তিত। অনেক অংশ হলে dataclass সাহায্য করে।

```python
def deplacer(position, decalage):
    x, y = position
    dx, dy = decalage
    return x + dx, y + dy

depart = (3, 8)
arrivee = deplacer(depart, (2, -1))

assert arrivee == (5, 7)
assert depart == (3, 8)
```

## অপরিবর্তনীয়তা ও ভেতরের বস্তু

Tuple-এর ভেতরের list বদলাতে পারে, কিন্তু প্রতিটি অবস্থানের রেফারেন্স এক। তাই list-সহ tuple dictionary key হতে পারে না।

```python
profil = ("Lina", ["variables"])
profil[1].append("boucles")

assert profil == ("Lina", ["variables", "boucles"])
```

## জোড়া key হিসেবে

দুই integer-এর tuple গ্রিডের ঘর চিহ্নিত করতে পারে। বাইরের পাত্রের পাশাপাশি প্রতিটি উপাদান hashable হওয়া দরকার।

```python
cases = {(2, 4): "départ", (5, 7): "arrivée"}
assert cases[(2, 4)] == "départ"

cle = ("cours", ["python"])
try:
    hash(cle)
except TypeError:
    print("La clé contient un élément non hachable")
```

## রূপান্তর ও অগভীর কপি

tuple(list) ও list(tuple) বাইরের নতুন কাঠামো বানায়; ভেতরের বস্তু ভাগাভাগি হতে পারে। স্বাধীনতা চাইলে এবং বস্তু সমর্থন করলে গভীর কপি লাগতে পারে।

```python
liste = [[1, 2], [3, 4]]
tuple_converti = tuple(liste)
liste[0].append(5)

assert tuple_converti[0] == [1, 2, 5]
assert tuple_converti[0] is liste[0]
```

## প্রোগ্রামের জন্য বাছুন

কেনাকাটা, কাজের সারি বা বাড়তে থাকা তথ্যের জন্য list; স্থানাঙ্ক, আকার ও একাধিক ফলের জন্য tuple। অর্থ ও কাজ দেখে নিন; গতি সমস্যা হলে বাস্তব তথ্য মাপুন। [Sequence](https://docs.python.org/3.13/library/stdtypes.html#sequence-types-list-tuple-range), [list](/bn/cours/listes-python/) ও [tuple](/bn/cours/tuples-python/) দেখুন।
