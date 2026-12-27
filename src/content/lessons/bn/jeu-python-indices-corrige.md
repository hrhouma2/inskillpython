---
title: "Python দিয়ে ১৪টি গুটির খেলা, ইঙ্গিত ও সমাধান"
description: "চারটি অনুশীলনে Python দিয়ে যুক্তির খেলা তৈরি করুন। চালের ফল অনুমান করুন, জয়ের কৌশল খুঁজুন এবং সবচেয়ে বেশি গুটি নেওয়া কম্পিউটারের বিরুদ্ধে তা যাচাই করুন।"
category: exercices
label: "কর্মশালা · যুক্তির খেলা"
minutes: 25
order: 24
published: 2026-12-26
updated: 2026-12-26
related: ["boucle-for-python", "exercices-python-debutant"]
locale: bn
translationKey: jeu-python-indices-corrige
---
ছয়টি গুটি বাকি। তিনটি নেওয়া কি ভালো চাল? এক বন্ধুর সঙ্গে ছয় টুকরো কাগজ নিয়ে খেলুন। পালা করে এক, দুই বা তিন টুকরো তুলে নিন। শেষ টুকরোটি যিনি নেবেন তিনিই জিতবেন। আপনি প্রথমে তিনটি নিলে বন্ধু কী করতে পারেন?

প্রতি খেলায় A প্রথম চাল দেয়। চারটি প্রোগ্রাম আলাদা Python 3 ফাইলে রাখুন। বাড়তি প্যাকেজ বা কিবোর্ড থেকে ইনপুট লাগবে না। প্রয়োজনে [লুপ](/bn/cours/boucles-python/) ও [ফাংশন](/bn/cours/fonctions-python/) ঝালিয়ে নিন।

## ১. কাগজে চালগুলোর হিসাব রাখুন

14টি গুটি দিয়ে শুরু করুন। দুই খেলোয়াড় পালা করে `2, 3, 1, 1, 3, 2, 2` গুটি নেন। প্রতিবার লিখুন কে খেললেন, কয়টি নিলেন আর কয়টি বাকি রইল। কে জিতলেন? শেষ চালে তিনটি নিতে চাইলে কী হবে?

<details><summary>চালের হিসাব দেখুন ও ভুল চালটি খুঁজুন</summary>

```python
left = 14
moves = (2, 3, 1, 1, 3, 2, 2)
for turn, take in enumerate(moves):
    player = "AB"[turn % 2]
    if not 1 <= take <= min(3, left):
        raise ValueError((player, left, take))
    left -= take
    print(player, take, left)

assert left == 0
```

```text
A 2 12
B 3 9
A 1 8
B 1 7
A 3 4
B 2 2
A 2 0
```

`enumerate` শূন্য থেকে চাল গোনে। চালের নম্বরকে 2 দিয়ে ভাগ করলে ভাগশেষ পালা করে 0 ও 1 হয়। এভাবে A ও B নির্বাচিত হয়। শেষ দুটি গুটি A নেয়। শেষের 2 বদলে 3 করলে বিয়োগের আগেই `ValueError` হবে। ফলে অবশিষ্ট গুটির সংখ্যা ঋণাত্মক হবে না।

</details>

## ২. জয়ের নিয়ম খুঁজুন

1, 2 বা 3টি গুটি থাকলে সব নিয়ে জিততে পারেন। 4টি থাকলে আপনি যে চালই দিন, প্রতিপক্ষ পরের চালেই জিততে পারেন। একই ধরনের ফাঁদ তৈরি করতে 14টির মধ্যে কয়টি নেবেন?

<details><summary>ইঙ্গিত</summary>

প্রতিপক্ষ `k` গুটি নিলে আপনি কত নিলে দুই চালের যোগফল ঠিক চার হবে?

</details>

<details><summary>এক থেকে আটটি গুটি নিয়ে নিয়মটি যাচাই করুন</summary>

```python
def choose(left):
    if left < 1:
        raise ValueError(left)
    rest = left % 4
    return rest if rest else 1


for left in range(1, 9):
    take = choose(left)
    assert 1 <= take <= min(3, left)
    print(left, take, left - take)
```

```text
1 1 0
2 2 0
3 3 0
4 1 3
5 1 4
6 2 4
7 3 4
8 1 7
```

তিনটি কলামে আছে শুরুর সংখ্যা, আপনার নেওয়া গুটি আর অবশিষ্ট গুটি। 14টি থেকে 2টি নিয়ে 12টি রাখুন। এরপর প্রতিপক্ষ যখনই `k` নেবেন, আপনি `4 - k` নিন। আপনার চালের পর যথাক্রমে 12, 8, 4 ও 0টি গুটি থাকবে।

`%` ভাগশেষ দেয়। 4-এর গুণিতক হলে ভাগশেষ শূন্য। শূন্য গুটি নিলে খেলা এগোবে না। তাই ফাংশন 1 বেছে নেয়। চালটি বৈধ, তবে প্রতিপক্ষ নিখুঁত খেললে এই চাল জয় নিশ্চিত করে না।

</details>

## ৩. সবচেয়ে বেশি গুটি নেওয়া কম্পিউটারের বিরুদ্ধে খেলুন

B সব সময় নিয়মে যতটি নেওয়া যায় ততটি নেয়। 6টি গুটি দিয়ে A-এর দুটি কৌশল পরীক্ষা করুন। প্রথমটিতে A, B-এর মতো খেলে। দ্বিতীয়টিতে আপনার কৌশল ব্যবহার করে। তারপর 12 ও 14টির ক্ষেত্রে ফল অনুমান করুন।

<details><summary>সম্পূর্ণ খেলাগুলো তুলনা করুন</summary>

```python
def play(start, smart):
    if start < 1:
        raise ValueError(start)
    left = start
    player = "A"
    moves = []
    while left:
        if player == "A" and smart:
            take = left % 4 or 1
        else:
            take = min(3, left)
        moves.append(take)
        left -= take
        if left == 0:
            return player, moves
        player = "B" if player == "A" else "A"


for start, smart, expected in [(6, False, "B"), (6, True, "A"),
                               (12, True, "B"), (14, True, "A")]:
    winner, moves = play(start, smart)
    assert winner == expected
    print(start, winner, moves)
```

```text
6 B [3, 3]
6 A [2, 3, 1]
12 B [1, 3, 1, 3, 1, 3]
14 A [2, 3, 1, 3, 1, 3, 1]
```

প্রতি লাইনে শুরুর সংখ্যা, বিজয়ী ও চালগুলোর তালিকা আছে। 6টি থেকে মাত্র 2টি নিলে শেষ গুটিটি আপনি পাবেন। 12টি নিয়ে শুরু করলে A প্রথমেই ফাঁদে পড়ে এবং B সুবিধা ধরে রাখে। খেলোয়াড় বদলানোর আগে খেলা শেষ হয়েছে কি না দেখুন। ধাপ দুটি উল্টে দিলে পরাজিত খেলোয়াড়কেই বিজয়ী দেখাবে।

</details>

## ৪. সূত্র ছাড়া কৌশল যাচাই করুন

এবার এক চালে 1 থেকে 4টি গুটি নেওয়া যাবে। 20 পর্যন্ত কোন কোন সংখ্যা দিয়ে শুরু করলে নিখুঁত প্রতিপক্ষের কাছে হার নিশ্চিত তা খুঁজুন। `%` ব্যবহার না করে শূন্য থেকে শুরু করুন। অন্তত একটি চালে প্রতিপক্ষকে নিশ্চিত হারের অবস্থায় ফেলা গেলে বর্তমান অবস্থান থেকে জেতা যায়।

<details><summary>স্বতন্ত্র যাচাই দেখুন</summary>

```python
def find_traps(limit):
    winning = [False]
    for left in range(1, 21):
        can_win = False
        for take in range(1, min(limit, left) + 1):
            if not winning[left - take]:
                can_win = True
                break
        winning.append(can_win)
    return [n for n in range(1, 21) if not winning[n]]


assert find_traps(3) == [4, 8, 12, 16, 20]
assert find_traps(4) == [5, 10, 15, 20]
print(find_traps(3))
print(find_traps(4))
```

```text
[4, 8, 12, 16, 20]
[5, 10, 15, 20]
```

`winning[0]` এর মান `False` কারণ আগের খেলোয়াড় শেষ গুটি নিয়ে নিয়েছেন। নতুন নিয়মে 5টি গুটি থাকলে যে চালই দিন, প্রতিপক্ষের জন্য 1 থেকে 4টি থাকবে। তিনি সব একসঙ্গে নিতে পারবেন। তাই এবার চক্রের দৈর্ঘ্য 5।

ভেতরের লুপ থেকে `+ 1` সরিয়ে আবার পরীক্ষা করুন। `range` শেষ সীমাটি বাদ দেয়। এখন একটি গুটি বাকি থাকলে লুপ কোনো চালই পরীক্ষা করবে না। সীমা ঠিক করে এবার সর্বোচ্চ 2টি নেওয়ার নিয়মে পরীক্ষা করুন। ফল হওয়া উচিত `[3, 6, 9, 12, 15, 18]`।

</details>

[range-এর নথি](https://docs.python.org/3/tutorial/controlflow.html#the-range-function) ও [Python-এর গাণিতিক অপারেটর](https://docs.python.org/3/reference/expressions.html#binary-arithmetic-operations) পড়ুন। তারপর [Python-এর অন্য খেলাগুলো](/bn/jeux/) চেষ্টা করুন।
