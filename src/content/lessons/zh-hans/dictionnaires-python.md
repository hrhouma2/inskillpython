---
title: "Python 字典：创建、读取与更新 dict"
description: "学习 Python dict、get、items 和 pop，用经过测试的示例管理库存、统计频率并组织记录。"
category: cours
label: "第 09 课 · 字典"
minutes: 12
order: 9
published: 2026-12-09
updated: 2026-12-09
related: ["parcourir-dictionnaire-python", "listes-python"]
locale: zh-Hans
translationKey: dictionnaires-python
---
字典将键映射到值，通过名称而非位置查找数据。不同值可以有不同类型。

## 创建字典并读取值

花括号内是以逗号分隔的键值对，键和值之间用冒号。示例输出 14。[] 读取缺失键会触发 KeyError；get 返回默认值或 None，不会添加键。in 检查键是否存在。

```python
profile = {"name": "Lina", "score": 14}
assert profile["name"] == "Lina"
assert profile.get("city", "unknown") == "unknown"
assert "city" not in profile
print(profile["score"])
```

## 添加、替换与删除条目

对已有键赋值会替换，对新键赋值会添加。pop 删除并返回值。字典保留插入顺序，更新值不移动键。给 pop 默认值可处理缺失键。

```python
stock = {"notebook": 4, "pen": 8}
stock["notebook"] = 6
stock["eraser"] = 2
removed = stock.pop("pen")
assert removed == 8
assert stock == {"notebook": 6, "eraser": 2}
print(stock)
```

## 遍历键与值

直接循环得到键；items 提供键值对，keys 提供键，values 提供值。示例输出 notebook: 6、eraser: 2。视图反映字典变化；不要遍历时增删键，可先收集到列表。

```python
stock = {"notebook": 6, "eraser": 2}
for product, quantity in stock.items():
    print(f"{product}: {quantity}")

assert list(stock.keys()) == ["notebook", "eraser"]
assert sum(stock.values()) == 8
```

## 统计出现次数

每个单词作为键。get(word, 0) 首次提供零，再保存加一后的计数。标准库 collections.Counter 也适合常规计数。

```python
words = ["python", "code", "python", "test", "code", "python"]
counts = {}
for word in words:
    counts[word] = counts.get(word, 0) + 1

assert counts == {"python": 3, "code": 2, "test": 1}
print(counts)
```

## 组织多条记录

字典列表为每个人保存独立记录，同名者也不会合并。若以姓名作为单个字典的键，同名赋值会覆盖旧记录。

```python
learners = [
    {"name": "Lina", "score": 14},
    {"name": "Sam", "score": 8},
]
passed = [record["name"] for record in learners if record["score"] >= 10]
assert passed == ["Lina"]
print(passed)
```

## 选择键并练习

键必须可哈希：字符串、整数、所有元素均可哈希的元组可用，列表不可用。{} 是空字典，set() 是空集合。建立三种商品库存，新增、增量并显示低于 3 的库存。测试缺失键和空字典。阅读[遍历教程](/zh-hans/tutoriels/parcourir-dictionnaire-python/)及[dict 文档](https://docs.python.org/3.13/library/stdtypes.html#mapping-types-dict)。
