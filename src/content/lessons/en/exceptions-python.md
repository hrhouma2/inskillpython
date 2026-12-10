---
title: "Python exceptions: try, except, else and finally"
description: "Read Python errors and handle expected exceptions with try and except. Understand ValueError, raise, else, finally and exception chaining through tested examples."
category: cours
label: "Lesson 10 · Exceptions"
minutes: 12
order: 10
published: 2026-12-09
updated: 2026-12-09
related: ["input-python", "indentation-python"]
locale: en
translationKey: exceptions-python
---
An exception signals an operation that could not finish normally: a missing key, invalid conversion or unavailable file. Use `try` and a targeted `except` when your program knows how to respond.

## Read the error before fixing it

The last traceback line generally contains the exception type and message. Earlier lines show the call path and relevant locations. Find the operation that failed. `ValueError` often means an unsuitable value, `TypeError` an unsuitable type, `KeyError` a missing key, and `FileNotFoundError` a missing file. Syntax or [indentation errors](/en/tutoriels/indentation-python/) may prevent execution before this handling is reached.

## Handle an expected conversion error

Put the potentially failing operation inside `try`, then describe the exception you can handle.

```python
text = "twelve"
try:
    quantity = int(text)
except ValueError:
    print("The quantity must be an integer")
```

The program prints `The quantity must be an integer` and continues. Keep `try` short so the source of an error is clear. Avoid bare `except:`, which also catches events you may not intend to hide.

## Understand else and finally

`else` runs when `try` finishes without an exception. `finally` runs on the way out, whether the operation succeeds or fails.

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

The result is `[24, 'finished']`. If `int` fails, `except` replaces the calculation, but the final append still happens. For file cleanup, generally prefer `with`, which expresses the resource's intended lifetime directly.

## Reject invalid input with raise

A correctly typed value can still be outside the permitted range. Signal that rejection to the caller.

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

This prints `Scores checked`. Booleans are explicitly rejected because `bool` is a subtype of `int`; the interval check also rejects `NaN`. Input validation must remain active: use a condition and `raise`, rather than relying only on an assertion.

## Preserve the original cause

When translating a technical error into one useful to the caller, `raise ... from ...` preserves the cause.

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

The result is `The quantity field is missing`; the original `KeyError` remains available as its cause. Another branch handles invalid conversion. An unforeseen input type can still propagate `TypeError`. Catching only supported cases makes the function's contract clearer.

## Exercise and useful habits

Convert text to an integer from `1` to `5`. Test `1`, `5`, `0`, `6`, empty text and `abc`. Keep validation independent of the interface and display messages in the caller. After an error, take a real action, such as asking again or stopping an operation; do not continue with inconsistent data. The [input lesson](/en/cours/input-python/) demonstrates retries. Read the [official exception tutorial](https://docs.python.org/3.13/tutorial/errors.html) for more detail.
