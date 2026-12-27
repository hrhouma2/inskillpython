---
title: "Python dictionary practice — count votes and handle a tie"
description: "Trace five valid votes through a Python dictionary. Find out why three disappear, fix the counter with dict.get and test tied results and blank ballots."
category: tutoriels
label: "Tutorial · Counting votes"
minutes: 14
order: 25
published: 2026-12-26
updated: 2026-12-26
related: [dictionnaires-python, parcourir-dictionnaire-python]
locale: en
translationKey: dictionnaire-compter-votes-python
---
Your club is choosing a shirt colour. Six replies come in. The first program reports a tie at one vote each, yet you remember seeing Blue on both the first and last ballots. Where did the other votes go?

## Decide which replies count

Each string in the list represents a separate ballot. Two people can pick the same colour, so keep repeated entries. Skip empty strings and replies containing only whitespace.

In a [Python dictionary](/en/cours/dictionnaires-python/), the key identifies the colour and the value records its vote count. `strip()` removes whitespace from both ends. `casefold()` prepares text for case-insensitive comparison. Now `" blue "` and `"Blue"` share the key `"blue"`. The club allows free text. Our rules do not translate labels, so `"Blue"` and `"Bleu"` remain separate.

The ZIP contains three scripts you can run independently. Count the valid ballots by hand before running the first one.

## Find the three missing votes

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

This program runs without an error. On the third ballot, `scores[cle] = 1` replaces the 1 stored for `blue` with another 1. The same thing happens on ballots five and six. The result tells you which colours appeared, but loses their frequencies.

Use two checks. `len(scores)` counts distinct colours. `sum(scores.values())` should equal the number of valid ballots, five here. A test in which everyone picked a different colour would miss this bug.

## Read the old count before adding one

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

Read `3 blue 1 -> 2` as a line in the tally sheet. The third ballot takes blue from one vote to two. `enumerate` keeps the original ballot numbers, so you can see where `continue` skipped blank ballot four.

For a new colour, `scores.get(cle, 0)` supplies zero without inserting a key. Python evaluates the right side, adds one and writes the new count. The variable `avant` preserves the old value for the trace. You could reuse it by writing `scores[cle] = avant + 1`. Using `scores[cle] += 1` on a missing key would raise `KeyError`.

## Challenge — what should the club announce?

Two more replies arrive, `" red "` and `"  "`. How many valid votes are there now? Return all the leading colours in a predictable order even if you count red first. Decide what to return if everyone submits a blank ballot.

<details><summary>See the tally, complete program and tests</summary>

Red gains one vote. The blank reply changes nothing. There are six valid ballots, three for each colour. An all-blank poll has no winner.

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

`compter` builds a fresh dictionary for each count. `gagnants` returns early if the dictionary is empty, before calling `max`. Otherwise, find the highest count and keep every key from `items()` whose value matches it. `sorted` sets the display order without breaking the tie.

Try `max(scores, key=scores.get)` on both tied counts. It returns only the first key encountered with the highest score. The test starting with `["Red"]` shows why this shortcut would make the outcome depend on counting order.

</details>

## Adapt the rules for a closed ballot

Suppose only Blue and Red are allowed. Add a counter for unrecognised entries such as `"Bleu"` after skipping blanks. For `["Blue", "Bleu", " ", "RED"]`, expect two valid votes, one unknown label and one blank. Together those categories should account for all four replies.

Next, practise [iterating over dictionary entries with items()](/en/tutoriels/parcourir-dictionnaire-python/). Check the Python documentation for [casefold](https://docs.python.org/3.13/library/stdtypes.html#str.casefold), [dict.get](https://docs.python.org/3.13/library/stdtypes.html#dict.get) and [max](https://docs.python.org/3.13/library/functions.html#max).
