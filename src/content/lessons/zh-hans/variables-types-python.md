---
title: "Python 变量与数据类型"
description: "通过可运行示例学习 Python 变量、str、int、float、bool、算术运算和文本到数字的转换。"
category: cours
label: "第 02 课 · 变量"
minutes: 7
order: 2
published: 2026-12-09
updated: 2026-12-09
related: [conditions-python, listes-python, input-python]
locale: zh-Hans
translationKey: variables-types-python
---
变量是与值关联的名称。使用 = 赋值后，可以重复使用该值，让计算更清楚。

## 创建并读取变量

示例分行输出 Lina 和 24。引号界定文本，不用于包围变量名。名称可以包含字母、数字和下划线，但不能以数字开头；区分大小写，prix 与 Prix 不同。选择含义明确的名称。

```python
prenom = "Lina"
age = 24
print(prenom)
print(age)
```

## 认识常见类型

str 表示文本，int 表示整数，float 表示浮点数，bool 的值是 True 或 False。代码中小数使用点号。type 可以检查对象的类型。

```python
produit = "carnet"
quantite = 2
prix = 4.5
disponible = True

print(type(produit).__name__)
print(type(quantite).__name__)
print(type(prix).__name__)
print(type(disponible).__name__)
```

## 使用变量计算

+、-、*、/ 分别执行加减乘除，括号明确运算顺序。示例输出 Total à payer = 9.00 euros。F-string 将表达式插入文本，.2f 显示两位小数。

```python
quantite = 2
prix_unitaire = 4.5
total = quantite * prix_unitaire

print(f"Total à payer = {total:.2f} euros")
```

## 转换值的类型

文本 "12" 与数字 12 不同。用 int 转换后相加得到 15。int("douze") 会触发 ValueError；float("4.50") 接受小数点。模型要求精确十进制计算时可用 decimal。

```python
quantite_texte = "12"
quantite = int(quantite_texte)
print(quantite + 3)
```

## 第一个练习

每天 20 分钟，持续 7 天，计算总时长 140 分钟。阅读[官方入门教程](https://docs.python.org/3.13/tutorial/introduction.html)，继续学习[条件判断](/zh-hans/cours/conditions-python/)。
