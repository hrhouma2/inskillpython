---
title: "Python 类与对象的实用示例"
description: "使用 class、__init__、self、属性和方法构建学习进度模型，理解独立的 Python 实例。"
category: tutoriels
label: "教程 · 面向对象编程"
minutes: 10
order: 10
published: 2026-12-09
updated: 2026-12-09
related: [fonctions-python, listes-python]
locale: zh-Hans
translationKey: classes-objets-python
---
类描述自定义对象类型：属性保存数据，方法执行操作，实例是由类创建的对象。Progression 记录姓名和完成课程。先了解[函数](/zh-hans/cours/fonctions-python/)及[列表](/zh-hans/cours/listes-python/)。

## 创建类与实例

结果为 Lina 和 []。class 定义类，Progression("Lina") 创建实例。Python 调用 __init__ 初始化数据，并自动将当前实例作为 self 传入。self.prenom 属于该实例。

```python
class Progression:
    def __init__(self, prenom):
        self.prenom = prenom
        self.lecons_terminees = []

progression = Progression("Lina")
print(progression.prenom)
print(progression.lecons_terminees)
```

## 添加方法

方法是类中定义的函数。terminer 避免重复添加标题，nombre_lecons 返回计数，此处为 2。调用 progression.terminer("Variables") 时，Python 自动提供实例参数。

```python
class Progression:
    def __init__(self, prenom):
        self.prenom = prenom
        self.lecons_terminees = []

    def terminer(self, lecon):
        if lecon not in self.lecons_terminees:
            self.lecons_terminees.append(lecon)

    def nombre_lecons(self):
        return len(self.lecons_terminees)

progression = Progression("Lina")
progression.terminer("Variables")
progression.terminer("Boucles")
progression.terminer("Variables")

print(progression.nombre_lecons())
assert progression.nombre_lecons() == 2
```

## 让实例数据相互独立

在 __init__ 中写 self.lecons_terminees = []，每个学习者都有新列表。直接写在类体中的列表可能共享。创建两个实例，修改第一个后，第二个应仍为空。


## 选择函数还是类

输入明确的独立计算适合函数；多个操作共享不断变化的状态时，类有帮助。从简单设计开始，出现实际需要后再学习封装、组合和继承。


## 扩展练习

添加 recommencer 清空列表。测试空进度、两个课程以及重复标题。参阅[法语类课程](https://archambaultv.github.io/programmation-python/docs/category/classes)与[官方类教程](https://docs.python.org/3.13/tutorial/classes.html)。
