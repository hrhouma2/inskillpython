---
title: "Python list vs tuple — why yesterday’s receipt changed"
description: "Reproduce a nested list bug that turns 800 cents into 475. Save an immutable receipt, validate its lines and handle a discounted item sold at two prices."
category: tutoriels
label: "Workshop · Copying a cart"
minutes: 16
order: 23
published: 2026-12-26
updated: 2026-12-26
related: [liste-ou-tuple-python, mini-projet-notes-json-python]
locale: en
translationKey: liste-tuple-copie-panier-python
---
Yesterday’s receipt showed **800 cents**. Today it shows **475**. All you did was edit the next customer’s shopping cart. Which object do the two transactions still share?

Each line is `[product code, quantity, unit price in cents]`. Two units of A at 325 and one B at 150 come to `2 × 325 + 150 = 800`. All amounts are integers. Run each of the three programs separately with plain Python 3.

## 1. Two edits that expose a shared row

Which versions will see the quantity drop from two to one? Which will also see the new item C? Make your predictions first. The [guide to lists and tuples](/en/tutoriels/liste-ou-tuple-python/) covers the operations each container supports.

```python
def total(rows):
    return sum(qty * cents for sku, qty, cents in rows)


cart = [["A", 2, 325], ["B", 1, 150]]
alias = cart
shallow = cart.copy()
outer_tuple = tuple(cart)

assert total(cart) == 800
assert alias is cart
assert shallow is not cart
assert shallow[0] is outer_tuple[0] is cart[0]

cart[0][1] = 1
cart.append(["C", 1, 50])

print(total(alias), total(shallow), total(outer_tuple))
assert [len(x) for x in (alias, shallow, outer_tuple)] == [3, 2, 2]
```

```text
525 475 475
```

- **525** for `alias`. Both names refer to the same cart. It reflects the new quantity and the extra item.
- **475** for `shallow`. A fresh outer list keeps C out. The first row still belongs to both lists, so it now shows one A.
- **475** for `outer_tuple`. The tuple holds the same two references as before. The first points to a list whose quantity just changed.

If you only test `append`, both copies appear to work. Editing `cart[0][1]` exposes the shared row. Use `==` to compare values and `is` to check whether you have the very same object.

## 2. Capture the values at checkout

Keep the cart as a list while the customer shops. At checkout, turn each row into a tuple containing a product code and two integers. Collect those rows in another tuple. You can then reuse the cart without changing the quantities or prices on the receipt.

```python
def snapshot(cart):
    lines = []
    for n, row in enumerate(cart, start=1):
        if type(row) not in (list, tuple) or len(row) != 3:
            raise ValueError(f"row {n}: expected 3 fields")
        sku, qty, cents = row
        if type(sku) is not str or not sku.strip():
            raise ValueError(f"row {n}: sku")
        if type(qty) is not int or qty < 1:
            raise ValueError(f"row {n}: qty")
        if type(cents) is not int or cents < 0:
            raise ValueError(f"row {n}: cents")
        lines.append((sku.strip(), qty, cents))
    return tuple(lines)


def total(rows):
    return sum(qty * cents for sku, qty, cents in rows)


cart = [["A", 2, 325], ["B", 1, 150]]
receipt = snapshot(cart)
cart[0][1] = 1
cart.append(["C", 1, 50])

assert receipt == (("A", 2, 325), ("B", 1, 150))
print(total(receipt), total(cart))
assert total(snapshot([])) == 0
assert snapshot([[" G ", 1, 0]]) == (("G", 1, 0),)

for bad in [["A", 1], [" ", 1, 5], ["A", True, 5],
            ["A", 0, 5], ["A", 1, -1], ["A", 1, 1.5]]:
    try:
        snapshot([bad])
    except ValueError:
        continue
    raise AssertionError(bad)
```

```text
800 525
```

The first number is the receipt total. The second is the edited cart total. The assertion on `receipt` also checks the individual lines. Two mistakes can cancel each other out and leave the total looking right.

**Why allow a zero price but reject zero units?** This shop gives away free items. To remove one, delete the line. An empty cart totals zero in a preview. An exact type check rejects `True`, which acts like one in Python arithmetic. If you get `row 2: cents`, check the third field in the second row.

## 3. Challenge — one product, two prices

The next receipt lists two units of A at 325, one more A on sale at 200 and one B at 150. Today’s prices are 400 for A and 150 for B. Calculate the amount paid, the cost of the same basket today and the difference. Keep all three lines so you can explain the result.

<details><summary>Check the calculation and troubleshoot a total of 750</summary>

```python
def subtotals(receipt):
    amounts = {}
    for sku, qty, cents in receipt:
        amounts[sku] = amounts.get(sku, 0) + qty * cents
    return amounts


receipt = (("A", 2, 325), ("A", 1, 200), ("B", 1, 150))
catalog = {"A": 400, "B": 150}

by_sku = subtotals(receipt)
paid = sum(by_sku.values())
today = sum(qty * catalog[sku] for sku, qty, _ in receipt)

assert by_sku == {"A": 850, "B": 150}
assert subtotals(()) == {}
print(paid, today, today - paid)

catalog["A"] = 999
revised = sum(qty * catalog[sku] for sku, qty, _ in receipt)
assert (today, revised) == (1350, 3147)
assert sum(subtotals(receipt).values()) == 1000
```

```text
1000 1350 350
```

The A items cost `650 + 200 = 850`. Including B brings the original bill to `1,000`. Today the three A items alone would cost `1,200`. A result of `750` suggests you used the last price of A for all three units. Calculate each line’s amount before grouping by product. The final check changes the catalogue again to show the previous sale is independent of current prices.

</details>

## 4. Which copy does your application need?

For a discount simulation where you want to edit the rows, `copy.deepcopy(cart)` gives this cart an independent, editable copy. For a completed sale, `snapshot` keeps only the values you need. If a row gains a list of custom options, freeze those as a tuple of strings at checkout too.

The in-memory receipt disappears when the program exits. To keep it, try the [JSON write and read project](/en/tutoriels/mini-projet-notes-json-python/). A JSON array comes back as a list with `json.loads`. Pass the restored rows through `snapshot` to validate them and rebuild the tuples.

Read Python’s documentation on [shallow and deep copies](https://docs.python.org/3/library/copy.html) and [object identity and value](https://docs.python.org/3/reference/datamodel.html#objects-values-and-types).
