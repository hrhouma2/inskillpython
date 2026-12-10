---
title: "Python dictionaries: create, read and update a dict"
description: "Learn Python dict, get, items and pop. Build an inventory, count occurrences and organise records with explained, tested examples and exercises."
category: cours
label: "Lesson 09 · Dictionaries"
minutes: 12
order: 9
published: 2026-12-09
updated: 2026-12-09
related: ["parcourir-dictionnaire-python", "listes-python"]
locale: en
translationKey: dictionnaires-python
---
A Python dictionary, `dict`, maps keys to values. Find information by name rather than position, for example `name` and `score` in a profile. Values can have different types.

## Create a dictionary and read a value

Braces contain comma-separated pairs; a colon separates each key from its value.

```python
profile = {"name": "Lina", "score": 14}
assert profile["name"] == "Lina"
assert profile.get("city", "unknown") == "unknown"
assert "city" not in profile
print(profile["score"])
```

This prints `14`. Square-bracket access raises `KeyError` for a missing key. `get` returns a default without adding the key; without a second argument its default is `None`. `in` tests whether a key exists.

## Add, replace and remove entries

Assignment to an existing key replaces its value; assignment to a new key adds an entry.

```python
stock = {"notebook": 4, "pen": 8}
stock["notebook"] = 6
stock["eraser"] = 2
removed = stock.pop("pen")
assert removed == 8
assert stock == {"notebook": 6, "eraser": 2}
print(stock)
```

`pop` removes the key and returns its value. Dictionaries preserve insertion order. Replacing a value does not move its key. Supply a default to `pop` if an absent key should not raise an exception.

## Iterate over keys and values

A direct loop visits keys. `items()` provides pairs, `keys()` keys and `values()` values.

```python
stock = {"notebook": 6, "eraser": 2}
for product, quantity in stock.items():
    print(f"{product}: {quantity}")

assert list(stock.keys()) == ["notebook", "eraser"]
assert sum(stock.values()) == 8
```

The output is `notebook: 6`, then `eraser: 2`. Views reflect dictionary changes. Avoid adding or removing keys during iteration; collect the keys in a list first if you need to remove several entries.

## Count occurrences

Use a dictionary as a category counter: each word becomes a key and its count increases when seen.

```python
words = ["python", "code", "python", "test", "code", "python"]
counts = {}
for word in words:
    counts[word] = counts.get(word, 0) + 1

assert counts == {"python": 3, "code": 2, "test": 1}
print(counts)
```

`get(word, 0)` supplies zero on the first occurrence. Assignment stores the increased count. The standard-library `collections.Counter` is also available for routine counting tasks.

## Organise multiple records

A list of dictionaries represents several people with the same fields; each dictionary is a separate record.

```python
learners = [
    {"name": "Lina", "score": 14},
    {"name": "Sam", "score": 8},
]
passed = [record["name"] for record in learners if record["score"] >= 10]
assert passed == ["Lina"]
print(passed)
```

People with the same name remain separate list entries. If their names were keys of one dictionary, another assignment to that name would replace the previous record.

## Choose keys and practise

Keys must be hashable. Strings, integers and tuples of hashable elements work; lists do not. `{}` is an empty dictionary; use `set()` for an empty set. Create an inventory of three products, add one, increase a quantity and show stock below `3`. Test a missing key and an empty dictionary. Continue with [dictionary iteration](/en/tutoriels/parcourir-dictionnaire-python/) and the [dict documentation](https://docs.python.org/3.13/library/stdtypes.html#mapping-types-dict).
