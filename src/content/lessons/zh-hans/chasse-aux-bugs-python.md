---
title: "用三个反例找出 Python 程序里的错误"
description: "找到能让 Python 函数出错的输入，删去多余的数值，再用 assert 写一个测试，及时发现旧错误是否再次出现。"
category: exercices
label: "动手练习 · 调试"
minutes: 18
order: 25
published: 2026-12-27
updated: 2026-12-27
related: ["conditions-python", "boucle-for-python", "fonctions-python"]
locale: zh-Hans
translationKey: chasse-aux-bugs-python
---
传感器发来两条读数。计数器显示其中一条有效，结果完全符合预期。可是它实际上**错了两次**。在哪一步可以发现第一个错误？

如果一组输入让程序给出违反规则的结果，这组输入就是一个**反例**。每个计数器都从零开始。从 `-1`、`0` 和 `1` 中任选一到六个数，可以重复。每次尝试前先写下预期结果。请把下面三个程序分别保存，用 Python 3 运行。

## 1. 找出传感器的两次误判

只有 `-1` 表示缺失读数，零也是有效读数。输入 `[-1, 0]` 时，每读完一个数，应该累计多少条有效读数？将你的答案与最后两列对照，它们依次是程序的计数和预期的计数。

```python
def readings(xs):
    return sum(1 for x in xs if x)


xs = [-1, 0]
for end in range(1, len(xs) + 1):
    part = xs[:end]
    print(part, readings(part), sum(x >= 0 for x in part))
```

```text
[-1] 1 0
[-1, 0] 1 1
```

`if x` 把非零的 `-1` 算了进去，随后又跳过 `0`。两个错误正好抵消。只看第一行就能发现问题。再试试 `[0]`，单独观察第二个错误。把 `if x` 改成 `if x >= 0`，重新检查两组输入。在 Python 中，对比较结果求和就能数出有多少次比较为真。

## 2. 缩短电池出错的指令序列

电池起初没有电。`-1` 在有电时消耗一格，`1` 充一格，`0` 保持原状。电池耗尽后再放电也不会欠电。有位程序员把所有指令相加，到最后才把负数改成零。哪些指令删掉后仍能让程序出错？

```python
from itertools import combinations


def charge(xs):
    level = 0
    for x in xs:
        level = max(0, level + x)
    return level


def reduce_case(xs):
    if max(0, sum(xs)) == charge(xs):
        return []
    for size in range(1, len(xs) + 1):
        for part in combinations(xs, size):
            if max(0, sum(part)) != charge(part):
                return list(part)
    return []


xs = [-1, -1, 1, 1, 0]
for case in (xs, reduce_case(xs)):
    print(case, max(0, sum(case)), charge(case))
```

```text
[-1, -1, 1, 1, 0] 0 2
[-1, 1] 0 1
```

直接求和得到零。每一步都检查下限，就能保留充进去的两格电。函数先逐个测试单条指令，再测试每一对指令。`combinations` 保留原来的先后顺序，所选位置可以不相邻。

只保留 `[-1, 1]` 就够了。差值从二变为一。你找到了**从这组输入中删除元素**能得到的最短反例之一。这种搜索不保证差值不变，也不保证找到了所有可能输入中的最短反例。把两个数的顺序颠倒一下，为什么两种算法都得到零？

## 3. 让旧版本在测试中失败

训练时，只有 `1` 能延续连续答对的纪录，`0` 和 `-1` 都会中断它。我们想知道最多连续答对几次。对于 `[1, 0, 1]`，直接数答对的次数会得到二。第一个测试保留了这个例子，以便旧错误再次出现时能发现它。

```python
def longest(xs):
    run = best = 0
    for x in xs:
        run = run + 1 if x == 1 else 0
        best = max(best, run)
    return best


assert longest([1, 0, 1]) == 1
assert longest([1, 1, -1]) == 2
assert longest([0, -1]) == 0
print(longest([1, 1, 0, 1]))
```

```text
2
```

把 `return best` 换成 `return xs.count(1)`，在未开启优化的情况下运行。第一个测试就会触发 `AssertionError`。再试试 `return run`。哪一个测试能发现程序忘记了之前的最高纪录？第二个，因为最后一条指令中断了连续两次答对的纪录。恢复 `return best`，再加一个测试，让最长的连续答对纪录一直保持到最后一轮。

可以复习[条件判断](/zh-hans/cours/conditions-python/)，并查阅 [Python 文档中关于 assert 的说明](https://docs.python.org/3/reference/simple_stmts.html#the-assert-statement)。
