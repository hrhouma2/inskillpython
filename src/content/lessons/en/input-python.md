---
title: "Python input: read text, convert numbers and validate"
description: "Use input in Python to read terminal text, convert integers and validate entries. Try interactive examples, a retry loop and explained conversion errors."
category: cours
label: "Lesson 08 · User input"
minutes: 12
order: 8
published: 2026-12-09
updated: 2026-12-09
related: ["variables-types-python", "exceptions-python"]
exampleInputs: {"1": " Lina \n", "2": "4\n", "4": "abc\n-1\n3\n"}
locale: en
translationKey: input-python
---
`input()` reads a terminal line and returns a string. Before calculating, convert it and check whether it satisfies your program's rules. Review [variables](/en/cours/variables-types-python/) and [conditions](/en/cours/conditions-python/) first.

## Read text with input

Save the example in a `.py` file and run it in a terminal. At `Name:`, type `Lina` and press Enter.

```python
name = input("Name: ").strip()
print(f"Hello {name}!")
```

The final output is `Hello Lina!`. `strip()` removes whitespace at both ends. The argument to `input` is the prompt; its return value is the entered line without the final newline. Pressing Enter directly can return an empty string.

## Convert input to an integer

Enter `4` in this example. Conversion happens before multiplication.

```python
quantity = int(input("Quantity: "))
print(f"Total = {quantity * 3}")
```

The result is `Total = 12`. Without `int`, the input is text: `"4" * 3` gives `"444"`. `int` does not directly accept `"4.5"`. If an integer quantity is required, report the invalid entry rather than silently discarding its fractional part.

## Validate before calculating

Conversion can succeed while the value is still forbidden, for example a negative quantity. Separate the validation rule from terminal reading so you can test it independently.

```python
def read_positive_integer(text):
    try:
        value = int(text.strip())
    except ValueError as error:
        raise ValueError("Enter an integer") from error
    if value < 0:
        raise ValueError("Enter zero or a positive integer")
    return value

assert read_positive_integer(" 12 ") == 12
assert read_positive_integer("0") == 0
for invalid in ["abc", "3.5", "-1", ""]:
    try:
        read_positive_integer(invalid)
    except ValueError:
        pass
    else:
        raise AssertionError("Invalid input was accepted")
print("Validation OK")
```

This checks a positive value, zero and four invalid entries, then prints `Validation OK`. `ValueError` represents incompatible text or a value that breaks the business rule. The [exception lesson](/en/cours/exceptions-python/) explains how to handle it.

## Ask again after an error

Try `abc`, then `-1`, then `3`.

```python
while True:
    text = input("Quantity: ")
    try:
        quantity = int(text)
    except ValueError:
        print("An integer is required")
        continue
    if quantity < 0:
        print("The quantity must be zero or positive")
        continue
    break

print(f"Accepted = {quantity}")
```

The first two values are rejected; the last produces `Accepted = 3`. `continue` starts the next iteration; `break` exits after validation. `Ctrl+C` usually interrupts the program. End-of-input without a line raises `EOFError`, which your application must handle according to its needs.

## Common errors and an exercise

If the program window closes immediately, run it from an already open terminal. An environment without interactive input may require its terminal or dedicated console. Use `int` or `float` for numeric conversion, not `eval`. Define and validate the input convention if decimals use a comma.

Write a function accepting an integer age from `0` to `120`. Test both boundaries, empty text and `121`, then connect it to `input`. See the [input documentation](https://docs.python.org/3.13/library/functions.html#input).
