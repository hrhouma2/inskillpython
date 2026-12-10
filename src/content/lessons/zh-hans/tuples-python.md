---
title: "Python 元组：创建、索引与解包"
description: "学习 Python tuple 的单元素写法、切片、解包、不可变性、可哈希性和返回多个结果。"
category: cours
label: "第 07 课 · 元组"
minutes: 9
order: 7
published: 2026-12-09
updated: 2026-12-09
related: [listes-python, python-reference-complete]
locale: zh-Hans
translationKey: tuples-python
---
元组是创建后各位置不能替换的有序序列，适合保存尺寸、坐标或相关测量值。

## 创建空元组和非空元组

单元素元组需要逗号：(1280,) 是元组，(1280) 仍是整数。dimensions = 1280, 720 也能创建元组，括号常使分组更清楚。

```python
vide = ()
dimensions = (1280, 720)
une_valeur = (1280,)

assert isinstance(vide, tuple)
assert len(dimensions) == 2
assert isinstance(une_valeur, tuple)
```

## 读取元素与切片

索引从零开始，负索引从末尾计数。切片排除结束位置并创建新元组。count 统计次数；index 返回首次匹配位置，不存在时触发 ValueError。

```python
mesures = (12, 18, 25, 31)

assert mesures[0] == 12
assert mesures[-1] == 31
assert mesures[1:3] == (18, 25)
assert len(mesures) == 4
assert 25 in mesures
```

## 理解不可变性

给 mesures[0] 赋值会触发 TypeError。与 (40,) 拼接会创建新元组。元组中的列表仍可变化。元组用作字典键时，每个元素都必须可哈希；含列表则不满足要求。

```python
commande = ("carnet", ["bleu"])
commande[1].append("vert")

assert commande[1] == ["bleu", "vert"]
```

## 解包元组

名称数量必须与元素数量相符；星号名称将剩余元素收集到列表。还可用 largeur, hauteur = hauteur, largeur 交换值。

```python
dimensions = (1280, 720)
largeur, hauteur = dimensions
assert largeur == 1280
assert hauteur == 720

premier, *milieu, dernier = (3, 6, 9, 12)
assert premier == 3
assert milieu == [6, 9]
assert dernier == 12
```

## 返回多个结果

return 后的逗号表达式创建元组，调用者可整体保存或解包。组件很多时，带字段名的结构或类更易表达含义。

```python
def analyser(notes):
    if not notes:
        raise ValueError("Au moins une note est nécessaire")
    return min(notes), max(notes)

minimum, maximum = analyser([13, 8, 17])
assert (minimum, maximum) == (8, 17)
```

## 列表与元组互转

list 与 tuple 转换只复制外层结构，内部可变对象的引用仍可能共享。

```python
initial = (2, 4)
modifiable = list(initial)
modifiable.append(6)
final = tuple(modifiable)

assert initial == (2, 4)
assert final == (2, 4, 6)
```

## 练习

比较[列表与元组](/zh-hans/tutoriels/liste-ou-tuple-python/)。编写从 (1, 4) 到 (5, 9) 返回位移 (4, 5) 的函数，也测试相同点。参阅 [Python Doctor](https://python.doctor/page-apprendre-tuples-tuple-python) 和[官方元组教程](https://docs.python.org/3.13/tutorial/datastructures.html#tuples-and-sequences)。
