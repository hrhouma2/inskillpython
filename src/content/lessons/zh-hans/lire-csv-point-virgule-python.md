---
title: "用 Python 读取分号分隔的 CSV"
description: "使用 csv.DictReader、分号 delimiter 和 Decimal 读取 CSV，转换数字并计算精确十进制总额。"
category: tutoriels
label: "教程 · CSV 文件"
minutes: 9
order: 7
published: 2026-12-09
updated: 2026-12-09
related: [boucle-for-python, fonctions-python]
locale: zh-Hans
translationKey: lire-csv-point-virgule-python
---
CSV 数据全挤在一列时，文件可能使用分号而读取器默认逗号。csv 模块允许明确指定分隔符。

## 准备数据

[下载 ventes.csv](/exemples/ventes.csv)到脚本旁边。文件有表头及两条销售记录，每行三个字段。价格使用小数点。两笔金额 9.00 和 3.60 欧元，总计 12.60。

```text
produit;quantite;prix_unitaire
carnet;2;4.50
stylo;3;1.20
```

## 使用 DictReader 读取

指定 delimiter=";"。表头变成字典键，后续每行生成字典。输出 carnet 2 和 stylo 3。路径基于脚本位置；utf-8-sig 接受 BOM，newline="" 让 csv 处理换行。使用文件实际编码。

```python file
import csv
from pathlib import Path

chemin = Path(__file__).with_name("ventes.csv")

with chemin.open(encoding="utf-8-sig", newline="") as fichier:
    lecteur = csv.DictReader(fichier, delimiter=";")
    for ligne in lecteur:
        print(ligne["produit"], ligne["quantite"])
```

## 转换数字并计算

字段原本是字符串，乘法前应转换数量和价格。独立示例使用内存文件，输出 Total = 12.60 euros。Decimal 精确保存这些十进制金额。

```python
import csv
from decimal import Decimal
from io import StringIO

donnees = "produit;quantite;prix_unitaire\ncarnet;2;4.50\nstylo;3;1.20\n"
fichier = StringIO(donnees)
total = Decimal("0")

for ligne in csv.DictReader(fichier, delimiter=";"):
    quantite = int(ligne["quantite"])
    prix = Decimal(ligne["prix_unitaire"])
    total += quantite * prix

print(f"Total = {total:.2f} euros")
assert total == Decimal("12.60")
```

## 修复常见错误

produit 的 KeyError：检查 fieldnames、分隔符、拼写、空格和编码。FileNotFoundError：检查路径与文件位置。Decimal 不直接接受 4,50，只在明确数据约定后替换逗号。验证缺失或格式错误的字段。


## 复用读取逻辑

按导出文件调整字段名。先用两行能手算总额的数据。阅读[csv 文档](https://docs.python.org/3.13/library/csv.html)，完成[for 练习](/zh-hans/exercices/boucle-for-python/)。
