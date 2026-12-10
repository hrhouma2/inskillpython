---
title: "修复 Python 缩进错误"
description: "理解 Python IndentationError、TabError、分支错位以及制表符与空格混用，并通过示例学习修复。"
category: tutoriels
label: "教程 · 调试"
minutes: 6
order: 8
published: 2026-12-09
updated: 2026-12-09
related: [conditions-python, boucles-python]
locale: zh-Hans
translationKey: indentation-python
---
缩进定义 Python 代码块。错位可能阻止运行，也可能改变程序行为。

## 理解错误消息

IndentationError 表示块结构不符合预期；TabError 表示 tab 和空格混用产生歧义。检查报告行及上一行。


## 在冒号后创建代码块

if、for、def 后将块内指令缩进四个空格。第一个示例展示正确的块结构。

```python
score = 12

if score >= 10:
    print("Validé")
    print("Vous pouvez continuer")

print("Fin du programme")
```

## 对齐条件分支

if 与 else 同级，内部语句再缩进一级。示例输出 À réapprovisionner。else 与 print 对齐会无法关联到正确的 if。

```python
stock = 0

if stock > 0:
    print("En stock")
else:
    print("À réapprovisionner")
```

## 在编辑器中检查空白

显示空白字符，将 Tab 设置为四个空格并转换旧制表符。选中出错块重新对齐。不熟悉的文件先留副本，每次修复后重跑。


## 语法正确但块位置错误

循环后 print 只输出一次最终总和，放入循环则输出 2、5、10。两者语法都正确，但含义不同。阅读[PEP 8](https://peps.python.org/pep-0008/#indentation)并复习[循环](/zh-hans/cours/boucles-python/)。

```python
valeurs = [2, 3, 5]
total = 0

for valeur in valeurs:
    total += valeur

print(total)
assert total == 10
```
