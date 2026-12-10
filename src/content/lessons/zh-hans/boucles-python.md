---
title: "Python for 与 while 循环"
description: "学习 Python for、while、range 和累加器，通过已测试示例遍历列表、重复指令并计算总和。"
category: cours
label: "第 04 课 · 循环"
minutes: 8
order: 4
published: 2026-12-09
updated: 2026-12-09
related: [boucle-for-python, listes-python, exercices-python-debutant]
locale: zh-Hans
translationKey: boucles-python
---
for 遍历可迭代对象中的元素；while 在条件为真时重复执行代码块。

## 使用 for 遍历列表

每次迭代将下一个元素赋给 prenom。缩进块分别输出 Lina、Sam、Noé 的问候。in 将变量与待遍历集合连接起来。

```python
prenoms = ["Lina", "Sam", "Noé"]

for prenom in prenoms:
    print(f"Bonjour {prenom}")
```

## 使用 range 重复执行

range 不包含结束值。示例输出 1、2、3；range(3) 提供 0、1、2。第三个参数是步长，range(0, 10, 2) 提供 0、2、4、6、8。

```python
for nombre in range(1, 4):
    print(nombre)
```

## 计算总和

在循环前初始化累加器。total += vente 加入当前销售额，最终为 40。循环后的 print 只输出一次，assert 验证结果。sum(ventes) 也能直接求和。

```python
ventes = [12, 8, 15, 5]
total = 0

for vente in ventes:
    total += vente

print(total)
assert total == 40
```

## 条件为真时继续循环

计数器输出 3、2、1，再输出 Départ !。降到零后条件变假。确保 while 有终止条件；计数器不变会造成无限循环，终端中通常可按 Ctrl+C 中断。

```python
compteur = 3

while compteur > 0:
    print(compteur)
    compteur -= 1

print("Départ !")
```

## 完成三个挑战

尝试[for 循环练习](/zh-hans/exercices/boucle-for-python/)，阅读[官方说明](https://docs.python.org/3.13/tutorial/controlflow.html#for-statements)，继续学习[列表](/zh-hans/cours/listes-python/)。
