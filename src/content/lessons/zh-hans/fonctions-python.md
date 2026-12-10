---
title: "Python 函数：def 与 return"
description: "学习 Python 函数定义、参数、return、关键字参数与简单测试，区分显示结果和返回结果。"
category: cours
label: "第 06 课 · 函数"
minutes: 8
order: 6
published: 2026-12-09
updated: 2026-12-09
related: [lire-csv-point-virgule-python, boucle-for-python]
locale: zh-Hans
translationKey: fonctions-python
---
函数把一组指令组织到一个名称下，可用不同输入反复调用，避免复制逻辑。

## 定义并调用函数

def 开始定义，prenom 接收参数，return 将结果交给调用者。定义本身不执行函数体；saluer("Lina") 才调用它，结果为 Bonjour Lina !。

```python
def saluer(prenom):
    return f"Bonjour {prenom} !"

message = saluer("Lina")
print(message)
```

## 区分 print 与 return

print 显示值；return 结束调用并返回对象。只打印计算结果的函数默认返回 None，后续对该结果做加法会失败。

```python
def calculer_total(quantite, prix_unitaire):
    return quantite * prix_unitaire

total = calculer_total(3, 4)
total_avec_livraison = total + 5

print(total_avec_livraison)
assert total_avec_livraison == 17
```

## 选择清楚的参数

关键字参数可说明相似数值的含义。taux 有默认值，调用时可保留或替换。示例结果为 90.0 和 80.0；比例取 0 到 1 之间的数。

```python
def prix_remise(prix, taux=0.10):
    return prix * (1 - taux)

print(prix_remise(prix=100))
print(prix_remise(prix=100, taux=0.20))
```

## 测试函数

检查普通输入与边界输入。计数器在函数内部创建，每次调用从新的总数开始。示例假设输入是能与 10 比较的数字列表。

```python
def compter_reussites(notes):
    total = 0
    for note in notes:
        if note >= 10:
            total += 1
    return total

assert compter_reussites([8, 10, 15]) == 2
assert compter_reussites([]) == 0
print("Les deux vérifications passent")
```

## 编写下一个程序

编写返回销售额总和的函数，测试 [12, 8, 15, 5] 与空列表。阅读[函数教程](https://docs.python.org/3.13/tutorial/controlflow.html#defining-functions)，再尝试[读取 CSV](/zh-hans/tutoriels/lire-csv-point-virgule-python/)。
