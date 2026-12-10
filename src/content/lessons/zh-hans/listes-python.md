---
title: "Python 列表与元素访问"
description: "学习 Python list、索引、append、len、切片和 enumerate，理解索引错误并完成实践练习。"
category: cours
label: "第 05 课 · 列表"
minutes: 7
order: 5
published: 2026-12-09
updated: 2026-12-09
related: [fonctions-python, boucle-for-python, dictionnaires-python]
locale: zh-Hans
translationKey: listes-python
---
列表按顺序保存元素，可读取、添加、替换和删除。使用方括号创建列表。

## 创建列表并读取元素

首个索引是 0，-1 读取最后一个元素。示例输出 Python、Rust 和长度 3。正索引为 0、1、2；访问索引 3 会触发 IndexError。

```python
langages = ["Python", "JavaScript", "Rust"]

print(langages[0])
print(langages[-1])
print(len(langages))
```

## 添加与修改元素

append 在末尾添加一个元素，索引赋值替换指定元素。append 修改原列表并返回 None，因此不要将其返回值重新赋给列表变量。

```python
taches = ["installer Python", "lire la leçon"]
taches.append("écrire un programme")
taches[1] = "pratiquer les listes"

print(taches)
assert len(taches) == 3
```

## 提取列表的一部分

切片使用 [开始:结束]，不包含结束位置。notes[:2] 读取前两个，notes[2:] 读取剩余元素。切片产生浅拷贝，内部可变对象仍可能共享。

```python
notes = [12, 15, 9, 18]
premieres_notes = notes[0:2]

print(premieres_notes)
assert premieres_notes == [12, 15]
```

## 带编号遍历元素

enumerate(..., start=1) 同时提供编号与元素。三个步骤从 1 编到 3，无需手动更新计数器。

```python
etapes = ["Comprendre", "Essayer", "Construire"]

for numero, etape in enumerate(etapes, start=1):
    print(f"{numero}. {etape}")
```

## 亲自练习

创建三个名字，追加第四个，只显示前两个。完整列表的 len 仍应为 4。阅读[数据结构](https://docs.python.org/3.13/tutorial/datastructures.html)，再学习[函数](/zh-hans/cours/fonctions-python/)。
