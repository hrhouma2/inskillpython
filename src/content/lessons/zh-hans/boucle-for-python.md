---
title: "Python for 循环的三个详解练习"
description: "通过输出姓名、计算销售总额和汇总 CSV 数量，完成三个带提示及测试代码的 Python for 循环练习。"
category: exercices
label: "练习 · for 循环"
minutes: 20
order: 9
published: 2026-12-09
updated: 2026-12-26
related: [boucles-python, lire-csv-point-virgule-python]
locale: zh-Hans
translationKey: boucle-for-python
---
只需 Python 3 标准库。创建 .py 文件，在展开解答前先尝试。需要时复习[循环](/zh-hans/cours/boucles-python/)。

## 练习 1 — 显示每个名字

按顺序为四条报名记录生成带编号的名牌。跳过空白姓名，保留重名。Jo 的编号是多少？

`[" Ana ", "  ", "Jo", "Ana"]`

<details><summary>提示</summary>

先用 `strip()` 去掉两端的空白，再决定是否增加计数。

</details>

<details><summary>查看解答与结果</summary>

```python
prenoms = [" Ana ", "  ", "Jo", "Ana"]
numero = 0
for brut in prenoms:
    prenom = brut.strip()
    if prenom:
        numero += 1
        print(numero, prenom)
```

```text
1 Ana
2 Jo
3 Ana
```

Jo 的编号是 2。第二项只有空格。如果 Jo 得到 3，说明你数的是行数。只在输出名牌时计数，两位同名的人都需要名牌。

</details>

## 练习 2 — 计算总和

先记录首页的四笔销售，随后有人退货，金额为 8 元。计算退货前后的余额。如果当天没有交易，结果是多少？

`[12, 8, 15, 5]`

<details><summary>提示</summary>

写一个每次调用都从零开始的[函数](/zh-hans/cours/fonctions-python/)。退货用负数表示，保留原列表以便比较。

</details>

<details><summary>查看解答与结果</summary>

```python
def solde(mouvements):
    total = 0
    for montant in mouvements:
        total += montant
    return total


ventes = [12, 8, 15, 5]
print(solde(ventes))
print(solde(ventes + [-8]))
assert solde(ventes) == 40
assert solde(ventes + [-8]) == 32
assert solde([]) == 0
assert solde([-8]) == -8
```

```text
40
32
```

依次得到 `12 → 20 → 35 → 40 → 32`。如果最后得到 −8，检查是否在循环内把总数清零。得到 48 则检查正负号。空列表和单笔退货各有独立测试。

</details>

## 练习 3 — 汇总 CSV 单位数

销售记录有两行。应该打包两件还是五件商品？解压 ZIP，把 [ventes.csv](/exemples/ventes.csv) 放在 `exemple-03.py` 旁边。只统计件数，忽略价格。

<details><summary>提示</summary>

在 [CSV 教程](/zh-hans/tutoriels/lire-csv-point-virgule-python/)中查看分隔符。先将每个 `quantite` 转为整数再累加。

</details>

<details><summary>查看解答与结果</summary>

```python
import csv
from pathlib import Path


def compter(lignes):
    unites = 0
    for ligne in csv.DictReader(lignes, delimiter=";"):
        unites += int(ligne["quantite"])
    return unites


test = ["produit;quantite", "A;2", "B;3"]
assert compter(test) == 5
assert compter(test + ["C;4"]) == 9
assert compter(test + ["C;0"]) == 5

chemin = Path(__file__).with_name("ventes.csv")
with chemin.open(encoding="utf-8-sig", newline="") as fichier:
    print(compter(fichier))
```

```text
5
```

两本笔记本和三支笔共五件。测试使用独立数据，最后一次调用才读取实际文件，所以修改自己的副本不会影响测试。

</details>

## 检查理解

在 CSV 末尾添加下面一行，保存并重新运行，结果应为 9。把 4 改成 0，仍有三行销售记录，但结果回到了 5。

`gomme;4;0.80`

如果第一次结果仍是 5，在定义 `chemin` 后加上 `print(chemin)` 检查文件路径。如果 `quantite` 引发 `KeyError`，请检查列名和分隔符。
