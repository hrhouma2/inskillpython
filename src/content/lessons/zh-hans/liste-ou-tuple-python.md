---
title: "Python 列表还是元组：如何选择？"
description: "从可变操作、解包、浅拷贝与字典键角度比较 Python list 和 tuple，按数据需求选择集合。"
category: tutoriels
label: "教程 · 选择集合"
minutes: 9
order: 12
published: 2026-12-09
updated: 2026-12-09
related: [tuples-python, listes-python]
locale: zh-Hans
translationKey: liste-ou-tuple-python
---
需要添加、删除或替换元素时用列表；相关值的位置固定时用元组，例如坐标。两者都有序、允许重复并支持索引。

## 比较常用操作

列表写为 [3, 8]，元组写为 (3, 8)。两者都支持索引 0 和解包。列表可索引赋值及 append；元组需新建对象。列表不能作字典键；元组须所有元素可哈希。位置不可变不等于内部对象不可变。


## 列表适合变化的集合

append 加入任务，pop 删除并返回已完成任务，二者都修改列表。需要原结构时先复制。

```python
a_etudier = ["variables", "boucles"]
a_etudier.append("fonctions")
terminee = a_etudier.pop(0)

assert terminee == "variables"
assert a_etudier == ["boucles", "fonctions"]
```

## 元组适合成组的值

两个坐标组成一个位置，解包为各分量赋予名称。函数返回新元组，depart 不变。组件很多时可用 dataclass 表达含义。

```python
def deplacer(position, decalage):
    x, y = position
    dx, dy = decalage
    return x + dx, y + dy

depart = (3, 8)
arrivee = deplacer(depart, (2, -1))

assert arrivee == (5, 7)
assert depart == (3, 8)
```

## 不可变性与嵌套对象

元组内的列表仍可改变，而各位置仍指向原对象。因此，包含列表的元组不能作字典键。

```python
profil = ("Lina", ["variables"])
profil[1].append("boucles")

assert profil == ("Lina", ["variables", "boucles"])
```

## 用二元组作键

两个整数构成的元组可标识网格单元，因为整数可哈希。内部元素的性质与外部容器同样重要。

```python
cases = {(2, 4): "départ", (5, 7): "arrivée"}
assert cases[(2, 4)] == "départ"

cle = ("cours", ["python"])
try:
    hash(cle)
except TypeError:
    print("La clé contient un élément non hachable")
```

## 转换与浅拷贝

tuple(list) 和 list(tuple) 创建新外层结构，内部对象仍可能共享。需要独立且对象支持时，可考虑深拷贝。

```python
liste = [[1, 2], [3, 4]]
tuple_converti = tuple(liste)
liste[0].append(5)

assert tuple_converti[0] == [1, 2, 5]
assert tuple_converti[0] is liste[0]
```

## 为程序选择结构

购物清单、任务队列和增长数据适合列表；坐标、尺寸和多个返回值适合元组。根据含义与操作选择；性能成为问题时用实际数据测量。阅读[序列文档](https://docs.python.org/3.13/library/stdtypes.html#sequence-types-list-tuple-range)、[列表](/zh-hans/cours/listes-python/)与[元组](/zh-hans/cours/tuples-python/)。
