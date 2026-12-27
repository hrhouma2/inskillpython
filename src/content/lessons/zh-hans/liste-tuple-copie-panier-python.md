---
title: "Python 列表与元组实战：昨天的小票金额为什么变了？"
description: "复现嵌套列表复制后金额从 800 分变成 475 分的错误。用元组保存结账时的每一项，再用同一商品两种售价的场景检验结果。"
category: tutoriels
label: "实战 · 复制购物车"
minutes: 16
order: 23
published: 2026-12-26
updated: 2026-12-26
related: [liste-ou-tuple-python, mini-projet-notes-json-python]
locale: zh-Hans
translationKey: liste-tuple-copie-panier-python
---
昨天结账时，小票金额是 **800 分**，今天再看却变成了 **475 分**。你只改过下一位顾客的购物车。两笔交易究竟共用了哪个对象？

每一行依次记录 `[商品编号, 数量, 单价（分）]`。商品 A 的单价为 325 分，买两件，再买一件 150 分的 B，总计 `2 × 325 + 150 = 800` 分。金额全部用整数表示。下面三个程序可以分别用 Python 3 运行，无须安装其他包。

## 1. 通过两次修改找出共享的行

先猜一猜，哪些版本里的数量会从两件变成一件？哪些版本还会出现新商品 C？需要复习基本操作时，可以查看[列表与元组的区别](/zh-hans/tutoriels/liste-ou-tuple-python/)。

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

- `alias` 得到 **525**。两个名字指向同一个购物车，数量变化和新增的 C 都会出现。
- `shallow` 得到 **475**。外层列表是新的，所以没有 C。第一行却仍和购物车共用，现在只剩一件 A。
- `outer_tuple` 得到 **475**。元组仍然保存原来的两个引用。第一个引用指向的列表里，数量已经变了。

如果只测试 `append`，后两种做法似乎都没问题。修改 `cart[0][1]` 才能看出第一行是共享的。`==` 比较值，`is` 可以确认两边指的是否是同一个对象。

## 2. 结账时保存每一行的值

购物时保留可修改的列表。结账时，把每行的商品编号字符串和两个整数放入一个元组，再把所有行放入外层元组。接下来可以继续使用购物车，小票上的数量和价格会保持原样。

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

第一个数是小票金额，第二个数是购物车修改后的总额。针对 `receipt` 的断言还检查了每行的明细。两行的金额即使一多一少刚好抵消，总额看起来也会是对的。

**为什么允许单价为零，却不接受数量为零？** 这个商店允许赠品。要去掉商品，就删除整行。预览空购物车时总额为零。严格检查类型是为了排除 `True`，因为它在 Python 算术运算中可以当作 1。看到 `row 2: cents` 时，请检查第二行的第三个字段。

## 3. 挑战：同一种商品卖了两个价

另一张小票上有两件单价 325 分的 A、第三件促销价 200 分的 A 和一件 150 分的 B。今天 A 的单价是 400 分，B 仍是 150 分。请算出当时的实付金额、今天买同样商品的总价以及两者的差额。保留三行明细，以便核对计算过程。

<details><summary>核对答案，排查总额为什么会算成 750 分</summary>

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

当时购买 A 花了 `650 + 200 = 850` 分，加上 B 共付 `1 000` 分。按今天的价格，光是三件 A 就要 `1 200` 分。如果算出 `750` 分，你可能给三件 A 都套用了最后一次的单价。先计算每一行的金额，再按商品编号汇总。最后一个测试再次修改商品目录里的价格，验证历史金额不受影响。

</details>

## 4. 在实际程序中选择复制方式

如果要修改每行内容来模拟折扣，可以用 `copy.deepcopy(cart)` 得到这个购物车的独立副本，副本仍可修改。如果要保存已经完成的交易，`snapshot` 只保留需要的值。以后若给每行增加一个定制选项列表，结账时也要把它转换成由字符串组成的元组。

程序退出时，内存中的小票会消失。要保存小票，可以参考 [JSON 文件读写项目](/zh-hans/tutoriels/mini-projet-notes-json-python/)。`json.loads` 会把 JSON 数组读成列表。将读回的各行交给 `snapshot`，就能再次验证并还原为元组。

进一步了解 Python 官方文档中的[浅复制与深复制](https://docs.python.org/3/library/copy.html)以及[对象的标识与值](https://docs.python.org/3/reference/datamodel.html#objects-values-and-types)。
