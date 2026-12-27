---
title: "Hunt Python bugs with three counterexamples"
description: "Find an input that breaks a Python function, shrink it to the values that matter and use assert to catch the bug if it comes back."
category: exercices
label: "Workshop · Debugging"
minutes: 18
order: 25
published: 2026-12-27
updated: 2026-12-27
related: ["conditions-python", "boucle-for-python", "fonctions-python"]
locale: en
translationKey: chasse-aux-bugs-python
---
A sensor sends two readings. The counter reports one valid reading, exactly as expected. Yet it made **two mistakes**. At which step can you spot the first error?

A **counterexample** is an input for which the result contradicts the rule. Each counter here starts at zero. Choose one to six values from `-1`, `0` and `1`. Before each attempt, write down what should happen. Run these three programs in separate files with Python 3.

## 1. Catch the sensor making two mistakes

Only `-1` means a reading is missing. Zero is a valid reading. For `[-1, 0]`, how many valid readings should you have after each step? Compare your prediction with the last two columns, which show the actual and expected counts in that order.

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

The test `if x` accepts `-1` because it is nonzero, then skips `0`. The errors cancel out. The first row exposes the bug. Try `[0]` to isolate the second error. Replace `if x` with `if x >= 0` and check both inputs. Summing comparisons in Python counts the ones that are true.

## 2. Shrink a battery failure

A battery starts empty. Command `-1` uses one unit if available, `1` adds one and `0` changes nothing. Trying to draw power from an empty battery creates no debt. A programmer adds up all the commands and applies the zero floor only at the end. Which commands can you delete and still expose the bug?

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

Adding everything gives zero. Applying the floor at every step saves both units of charge. The function tries each single command, then each pair. `combinations` keeps the original order, even when the positions are far apart.

The pair `[-1, 1]` is enough. The gap drops from two to one. You found a shortest failing sequence **by deletion from this input**. This search guarantees neither the same gap nor the shortest example across all possible inputs. Reverse the pair. Why do both calculations now give zero?

## 3. Make an old version fail

In a practice session, only `1` extends a winning streak. Both `0` and `-1` break it. You need the longest streak. With `[1, 0, 1]`, counting every win would give two. The first test keeps this example to catch a regression.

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

Replace `return best` with `return xs.count(1)`. Run the script without optimization. The first test raises an `AssertionError`. Now try `return run`. Which test catches the forgotten record? The second, because the last command ends a streak of two. Restore `return best` and add a test where the longest streak ends on the last turn.

Review [conditions](/en/cours/conditions-python/) and read the [Python documentation on assert](https://docs.python.org/3/reference/simple_stmts.html#the-assert-statement).
