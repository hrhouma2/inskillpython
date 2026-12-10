---
title: "Python 条件判断：if、elif 与 else"
description: "学习 Python 比较运算、布尔运算和 if、elif、else，使用边界测试验证程序的分支行为。"
category: cours
label: "第 03 课 · 条件判断"
minutes: 7
order: 3
published: 2026-12-09
updated: 2026-12-09
related: [boucles-python, indentation-python]
locale: zh-Hans
translationKey: conditions-python
---
条件判断根据表达式的真假决定执行哪些指令，例如检查分数或库存。

## 使用 if 编写条件

score >= 50 为 True，因此执行 print。条件行以冒号结束，块内通常缩进四个空格。比较运算包括 ==、!=、<、>、<=、>=；赋值使用单个 =。

```python
score = 75

if score >= 50:
    print("Exercice réussi")
```

## 添加 else 分支

示例输出 Produit épuisé。两个块中恰好执行一个；else 与对应 if 对齐。

```python
stock = 0

if stock > 0:
    print("Produit disponible")
else:
    print("Produit épuisé")
```

## 使用 elif 检查多个情况

Python 按顺序选择第一个为真的分支。示例输出 Prenez une veste。只有第一个条件失败才检查第二个，此时温度已经至少为 10。宽泛条件放在前面可能遮住后面的特殊情况。

```python
temperature = 18

if temperature < 10:
    print("Prenez un manteau")
elif temperature < 20:
    print("Prenez une veste")
else:
    print("Une tenue légère suffit")
```

## 组合多个条件

and 要求两个条件都真，or 至少一个为真，not 取反。示例输出 Accès autorisé。可以直接用 if inscription_validee 检查布尔值。

```python
age = 22
inscription_validee = True

if age >= 18 and inscription_validee:
    print("Accès autorisé")
```

## 测试边界值

对 score >= 50 测试 49、50、51。编写购物金额至少 50 时免运费的程序。阅读[if 文档](https://docs.python.org/3.13/tutorial/controlflow.html#if-statements)，再学习[循环](/zh-hans/cours/boucles-python/)。
