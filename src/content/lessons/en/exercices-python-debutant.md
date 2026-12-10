---
title: "15 beginner Python exercises with hints and solutions"
description: "Practise Python with 15 solved beginner exercises covering calculations, conditions, strings, loops, lists, dictionaries, functions and JSON, with tested results."
category: exercices
label: "Workshop · Fundamentals"
minutes: 50
order: 22
published: 2026-12-09
updated: 2026-12-09
related: ["boucle-for-python", "mini-projet-notes-json-python"]
locale: en
translationKey: exercices-python-debutant
---
Work from simple calculations towards collections and functions. Try every problem before revealing the solution. Each program is independent and uses the standard library. Download all files using the button above.

## Before you start

Know how to [run a file](/en/cours/installer-python/) and use [variables](/en/cours/variables-types-python/). Later tasks use [loops](/en/cours/boucles-python/), [lists](/en/cours/listes-python/) and [functions](/en/cours/fonctions-python/). Predict output first, then change inputs and test boundaries. The solutions' assertions make their assumptions explicit.

## Exercise 1 — calculate a duration

Calculate the total minutes for 20 minutes per day over 7 days.

<details><summary>Hint</summary>

Multiply daily duration by the number of days.

</details>

<details><summary>See the explained solution</summary>

```python
minutes = 20 * 7
assert minutes == 140
print(minutes)
```

```text
140
```

Keep the result numeric until display. Try 15 minutes over 4 days next.

</details>

## Exercise 2 — convert temperature

Convert 25 degrees Celsius to Fahrenheit using C × 9 / 5 + 32.

<details><summary>Hint</summary>

Store the calculation in a variable and format only its display.

</details>

<details><summary>See the explained solution</summary>

```python
celsius = 25
fahrenheit = celsius * 9 / 5 + 32
assert fahrenheit == 77
print(f"{fahrenheit:.1f}")
```

```text
77.0
```

Also test zero Celsius: it should give 32 Fahrenheit.

</details>

## Exercise 3 — identify an even number

Return True for even integers, including zero and negative integers.

<details><summary>Hint</summary>

Use the remainder after division by two.

</details>

<details><summary>See the explained solution</summary>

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

The returned Boolean can be reused in a condition.

</details>

## Exercise 4 — find the maximum

Find the largest of 8, 3 and 12 using conditions.

<details><summary>Hint</summary>

Keep the best candidate and compare each next value.

</details>

<details><summary>See the explained solution</summary>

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

This initialisation assumes a nonempty list. The built-in max also provides the calculation.

</details>

## Exercise 5 — count vowels

Count a, e, i, o and u in Programming, ignoring case.

<details><summary>Hint</summary>

Convert to lowercase and test membership in the chosen letters.

</details>

<details><summary>See the explained solution</summary>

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

This definition covers only those five letters; adapt the rule for another alphabet.

</details>

## Exercise 6 — check a palindrome

Check whether Kayak reads the same in both directions, ignoring case and outer whitespace.

<details><summary>Hint</summary>

Compare the cleaned string with its reversed slice.

</details>

<details><summary>See the explained solution</summary>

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

Internal spaces and punctuation remain. Define different normalisation for whole phrases.

</details>

## Exercise 7 — sum positive values

Sum only strictly positive values in [3, -2, 0, 5].

<details><summary>Hint</summary>

Start a total and add a value only if it is positive.

</details>

<details><summary>See the explained solution</summary>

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

Empty lists and all-negative lists should leave the total at zero.

</details>

## Exercise 8 — filter even numbers

Build a new list of even numbers from [1, 2, 3, 4, 5, 6].

<details><summary>Hint</summary>

A comprehension can combine iteration with a condition.

</details>

<details><summary>See the explained solution</summary>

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

The original list stays unchanged. Try an empty list too.

</details>

## Exercise 9 — remove duplicates in order

Remove duplicates from [3, 1, 3, 2, 1], keeping the first occurrence.

<details><summary>Hint</summary>

Dictionary keys are unique and preserve insertion order.

</details>

<details><summary>See the explained solution</summary>

```python
values = [3, 1, 3, 2, 1]
unique = list(dict.fromkeys(values))
assert unique == [3, 1, 2]
print(unique)
```

```text
[3, 1, 2]
```

This needs hashable items. Nested lists require another method.

</details>

## Exercise 10 — count words

Count whitespace-separated words in Python rend les idées concrètes.

<details><summary>Hint</summary>

split without an argument groups consecutive whitespace.

</details>

<details><summary>See the explained solution</summary>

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

These are whitespace-delimited groups, not linguistic analysis of punctuation.

</details>

## Exercise 11 — count each word

Build a frequency dictionary for code test code python test code.

<details><summary>Hint</summary>

Use get with a zero default before incrementing.

</details>

<details><summary>See the explained solution</summary>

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

Displayed order follows each key's first appearance. Try an empty string.

</details>

## Exercise 12 — calculate a mean

Write a mean function that rejects an empty list.

<details><summary>Hint</summary>

Check emptiness before dividing the sum by the item count.

</details>

<details><summary>See the explained solution</summary>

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

An exception makes the empty case explicit; inventing zero would change the data's meaning.

</details>

## Exercise 13 — return minimum and maximum

Return both extremes of [8, 3, 12] and unpack the result.

<details><summary>Hint</summary>

A function can return a two-item tuple.

</details>

<details><summary>See the explained solution</summary>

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

The two names correspond to the tuple's positions. Test a single item too.

</details>

## Exercise 14 — filter records

From three grade records, display the names whose score is at least 10.

<details><summary>Hint</summary>

Iterate over the dictionaries and test the score field.

</details>

<details><summary>See the explained solution</summary>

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

The comparison includes 10. A list of records preserves people with identical names.

</details>

## Exercise 15 — exchange JSON data

Convert a report containing an Arabic name and grades to JSON, then parse it again.

<details><summary>Hint</summary>

Use json.dumps and json.loads, preserving readable Unicode characters.

</details>

<details><summary>See the explained solution</summary>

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

This program works in memory; the guided project then demonstrates file writing.

</details>

## Your next program

Combine three exercises into functions. Build a program that reads records, calculates a report and keeps the results. Follow the [grades-and-JSON project](/en/tutoriels/mini-projet-notes-json-python/) or practise repetition with [40 patterns](/en/exercices/motifs-python/).
