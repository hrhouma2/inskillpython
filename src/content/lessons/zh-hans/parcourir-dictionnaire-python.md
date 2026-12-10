---
title: "使用 items 遍历 Python 字典"
description: "用 items 同时遍历 Python 字典的键和值，筛选条目并使用 continue 与 break 控制循环。"
category: tutoriels
label: "教程 · 字典"
minutes: 7
order: 11
published: 2026-12-09
updated: 2026-12-09
related: [boucles-python, boucle-for-python]
locale: zh-Hans
translationKey: parcourir-dictionnaire-python
---
字典将键和值关联，例如商品与库存。items 可以同时提供两者。

## 读取键值对

输出 carnet = 8、stylo = 0、classeur = 3。每对数据解包给 produit 和 quantite。直接遍历只有键；values 只有值。

```python
stock = {"carnet": 8, "stylo": 0, "classeur": 3}

for produit, quantite in stock.items():
    print(f"{produit} = {quantite}")
```

## 遍历时筛选

条件选出有库存商品 carnet 和 classeur。空字典不执行循环体。将条件放在它控制的操作附近。

```python
stock = {"carnet": 8, "stylo": 0, "classeur": 3}

for produit, quantite in stock.items():
    if quantite > 0:
        print(produit)
```

## 使用 continue 跳到下一项

continue 结束本轮并开始下一轮。遇到笔时直接跳过，因此它不会加入结果。

```python
stock = {"carnet": 8, "stylo": 0, "classeur": 3}
disponibles = []

for produit, quantite in stock.items():
    if quantite == 0:
        continue
    disponibles.append(produit)

print(disponibles)
assert disponibles == ["carnet", "classeur"]
```

## 使用 break 结束查找

break 退出最近的循环。初始 None 表示没有结果；若多个商品缺货，返回插入顺序中的第一个。

```python
stock = {"carnet": 8, "stylo": 0, "classeur": 3}
produit_epuise = None

for produit, quantite in stock.items():
    if quantite == 0:
        produit_epuise = produit
        break

print(produit_epuise)
assert produit_epuise == "stylo"
```

## 避免遍历时修改键

添加或删除键可能报错。先收集键，再进行第二轮删除。阅读[循环技巧](https://docs.python.org/3.13/tutorial/datastructures.html#looping-techniques)，再完成[for 练习](/zh-hans/exercices/boucle-for-python/)。
