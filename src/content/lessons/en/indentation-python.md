---
title: "Fix Python indentation errors"
description: "Understand Python IndentationError and TabError. Find missing spaces, misaligned branches and mixed tabs and spaces with explained examples."
category: tutoriels
label: "Tutorial · Debugging"
minutes: 6
order: 8
published: 2026-12-09
updated: 2026-12-09
related: [conditions-python, boucles-python]
locale: en
translationKey: indentation-python
---
Indentation defines Python code blocks. Statements inside a condition, loop or function start further to the right. Misalignment can prevent execution or change behaviour.

## Understand the error message

`IndentationError` means the block structure is not what Python expects: perhaps a required indented block is missing or an indentation is unexpected. `TabError` concerns inconsistent tabs and spaces, which can look identical in an editor. Read the reported line number and the preceding line too. A line ending in a colon usually introduces a block.

## Indent after a colon

A block follows `if`, `for`, `while` or `def`. The usual convention is four spaces per level.

```python
score = 12

if score >= 10:
    print("Validé")
    print("Vous pouvez continuer")

print("Fin du programme")
```

The first two `print` statements depend on the condition. The last returns to the outer level and runs regardless. This program prints all three messages.

## Align branches

Align `else` and `elif` with their `if`; indent the statements inside each branch one level further.

```python
stock = 0

if stock > 0:
    print("En stock")
else:
    print("À réapprovisionner")
```

The result is `À réapprovisionner`. If `else` aligns with the first `print`, Python cannot attach it correctly to the `if`.

## Inspect whitespace in your editor

Show whitespace characters, configure Tab to insert four spaces, and convert existing tabs to spaces when your editor offers that command. Select and realign the affected block; one misplaced line can be enough. When working on an unfamiliar file, keep a copy and rerun after correcting it.

## Notice valid code in the wrong block

Syntactically valid code can still put a statement in the wrong block.

```python
valeurs = [2, 3, 5]
total = 0

for valeur in valeurs:
    total += valeur

print(total)
assert total == 10
```

The final total is printed once. Moving `print(total)` inside the loop would print `2`, `5`, `10`. Both versions are valid but express different intentions. [PEP 8 recommends four spaces per level](https://peps.python.org/pep-0008/#indentation). Revisit [loops](/en/cours/boucles-python/) to practise.
