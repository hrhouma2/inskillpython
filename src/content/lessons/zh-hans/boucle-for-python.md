---
title: "Python for 循环的三个详解练习"
description: "通过输出姓名、计算销售总额和汇总 CSV 数量，完成三个带提示及测试代码的 Python for 循环练习。"
category: exercices
label: "练习 · for 循环"
minutes: 15
order: 9
published: 2026-12-09
updated: 2026-12-09
related: [boucles-python, lire-csv-point-virgule-python]
locale: zh-Hans
translationKey: boucle-for-python
---
只需 Python 3 标准库。创建 .py 文件，在展开解答前先尝试。需要时复习[循环](/zh-hans/cours/boucles-python/)。

## 练习 1 — 显示每个名字

按顺序将 Lina、Sam、Noé 各输出一行。提示：for prenom in prenoms，print 放在块内。每次得到下一个名字，因此输出三行。

<details><summary>查看解答与结果</summary>

```python
prenoms = ["Lina", "Sam", "Noé"]

for prenom in prenoms:
    print(prenom)
```

</details>

## 练习 2 — 计算总和

循环累加 [12, 8, 15, 5]，最后只显示一次 40。循环前 total = 0，总数依次为 12、20、35、40。若在循环内初始化会丢失之前的累加；空列表应保留零。

<details><summary>查看解答与结果</summary>

```python
ventes = [12, 8, 15, 5]
total = 0

for vente in ventes:
    total += vente

print(total)
assert total == 40
```

</details>

## 练习 3 — 汇总 CSV 单位数

两本笔记本和三支笔总计 5 件。用 csv.DictReader 与 delimiter=";"，先把 quantite 转为 int。两行记录与五件商品是不同统计。示例在内存运行；可[下载 CSV](/exemples/ventes.csv)并阅读[文件教程](/zh-hans/tutoriels/lire-csv-point-virgule-python/)。

<details><summary>查看解答与结果</summary>

```python
import csv
from io import StringIO

donnees = "produit;quantite;prix_unitaire\ncarnet;2;4.50\nstylo;3;1.20\n"
lecteur = csv.DictReader(StringIO(donnees), delimiter=";")
unites = 0

for ligne in lecteur:
    unites += int(ligne["quantite"])

print(unites)
assert unites == 5
```

</details>

## 检查理解

再加数量 4 的记录应得 9。测试零、空列表和单元素，将求和写成[函数](/zh-hans/cours/fonctions-python/)。
