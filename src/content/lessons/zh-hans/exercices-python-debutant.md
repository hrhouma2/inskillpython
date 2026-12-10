---
title: "15 道 Python 入门练习：提示与解答"
description: "用 15 道带测试解答的 Python 练习学习计算、条件、字符串、循环、列表、字典、函数和 JSON。"
category: exercices
label: "实训 · 基础知识"
minutes: 50
order: 22
published: 2026-12-09
updated: 2026-12-09
related: ["boucle-for-python", "mini-projet-notes-json-python"]
locale: zh-Hans
translationKey: exercices-python-debutant
---
从简单计算逐步过渡到集合与函数。先独立尝试，再展开解答。每个程序独立，只用标准库。可用上方按钮下载全部文件。

## 开始之前

先掌握[运行文件](/zh-hans/cours/installer-python/)和[变量](/zh-hans/cours/variables-types-python/)，后续用到[循环](/zh-hans/cours/boucles-python/)、[列表](/zh-hans/cours/listes-python/)与[函数](/zh-hans/cours/fonctions-python/)。先预测结果，再改输入并测试边界。断言明确说明各解答的假设。

## 练习 1 — 计算时长

每天 20 分钟，持续 7 天，求总分钟数。

<details><summary>提示</summary>

将每天时长乘以天数。

</details>

<details><summary>查看解答与讲解</summary>

```python
minutes = 20 * 7
assert minutes == 140
print(minutes)
```

```text
140
```

展示前保持数值类型，再试每天 15 分钟持续 4 天。

</details>

## 练习 2 — 温度转换

用 C × 9 / 5 + 32 将 25 摄氏度转为华氏度。

<details><summary>提示</summary>

先将计算保存到变量，只在显示时格式化。

</details>

<details><summary>查看解答与讲解</summary>

```python
celsius = 25
fahrenheit = celsius * 9 / 5 + 32
assert fahrenheit == 77
print(f"{fahrenheit:.1f}")
```

```text
77.0
```

还应测试零摄氏度，结果为 32 华氏度。

</details>

## 练习 3 — 判断偶数

偶数整数返回 True，包括零和负偶数。

<details><summary>提示</summary>

检查除以二的余数。

</details>

<details><summary>查看解答与讲解</summary>

```python
def is_even(number):
    return number % 2 == 0

assert is_even(0)
assert is_even(-4)
assert not is_even(7)
print(is_even(12))
```

```text
True
```

返回的布尔值可以用于后续条件。

</details>

## 练习 4 — 查找最大值

用条件判断找出 8、3、12 的最大值。

<details><summary>提示</summary>

保留当前最佳值，逐个比较。

</details>

<details><summary>查看解答与讲解</summary>

```python
values = [8, 3, 12]
largest = values[0]
for value in values[1:]:
    if value > largest:
        largest = value
assert largest == 12
print(largest)
```

```text
12
```

初始化假设列表非空，内置 max 也能完成计算。

</details>

## 练习 5 — 统计元音

不区分大小写，统计 Programming 中 a、e、i、o、u。

<details><summary>提示</summary>

先转小写，再检查是否属于这些字母。

</details>

<details><summary>查看解答与讲解</summary>

```python
text = "Programming"
count = 0
for letter in text.lower():
    if letter in "aeiou":
        count += 1
assert count == 3
print(count)
```

```text
3
```

这里只定义五个字母，其他字母系统需要调整规则。

</details>

## 练习 6 — 检查回文

忽略大小写和两端空白，判断 Kayak 是否正反相同。

<details><summary>提示</summary>

比较清理后的字符串及其反向切片。

</details>

<details><summary>查看解答与讲解</summary>

```python
def is_palindrome(text):
    normalized = text.strip().casefold()
    return normalized == normalized[::-1]

assert is_palindrome(" Kayak ")
assert not is_palindrome("Python")
print(is_palindrome("Kayak"))
```

```text
True
```

内部空格与标点仍保留，整句需要另外定义规范化。

</details>

## 练习 7 — 正数之和

只累加 [3, -2, 0, 5] 中严格大于零的值。

<details><summary>提示</summary>

创建总数，只在正数时相加。

</details>

<details><summary>查看解答与讲解</summary>

```python
values = [3, -2, 0, 5]
total = 0
for value in values:
    if value > 0:
        total += value
assert total == 8
print(total)
```

```text
8
```

空列表或全负数列表应得到零。

</details>

## 练习 8 — 筛选偶数

从 [1, 2, 3, 4, 5, 6] 创建只含偶数的新列表。

<details><summary>提示</summary>

推导式可组合遍历与条件。

</details>

<details><summary>查看解答与讲解</summary>

```python
values = [1, 2, 3, 4, 5, 6]
even = [value for value in values if value % 2 == 0]
assert even == [2, 4, 6]
assert len(values) == 6
print(even)
```

```text
[2, 4, 6]
```

原列表保持不变，也测试空列表。

</details>

## 练习 9 — 保序去重

对 [3, 1, 3, 2, 1] 去重，保留首次出现顺序。

<details><summary>提示</summary>

字典键唯一，并保留插入顺序。

</details>

<details><summary>查看解答与讲解</summary>

```python
values = [3, 1, 3, 2, 1]
unique = list(dict.fromkeys(values))
assert unique == [3, 1, 2]
print(unique)
```

```text
[3, 1, 2]
```

元素必须可哈希；嵌套列表需其他方法。

</details>

## 练习 10 — 统计词组

统计 Python rend les idées concrètes 中按空白分隔的组数。

<details><summary>提示</summary>

无参数 split 将连续空白视为分隔。

</details>

<details><summary>查看解答与讲解</summary>

```python
text = "Python rend les idées concrètes"
words = text.split()
assert len(words) == 5
assert "   ".split() == []
print(len(words))
```

```text
5
```

这是空白分组，不是标点或语言学分析。

</details>

## 练习 11 — 统计词频

为 code test code python test code 创建频数字典。

<details><summary>提示</summary>

递增前用 get 取得默认零。

</details>

<details><summary>查看解答与讲解</summary>

```python
counts = {}
for word in "code test code python test code".split():
    counts[word] = counts.get(word, 0) + 1
assert counts == {"code": 3, "test": 2, "python": 1}
print(counts)
```

```text
{'code': 3, 'test': 2, 'python': 1}
```

显示顺序取决于每个键首次出现的位置，也测试空字符串。

</details>

## 练习 12 — 计算平均值

编写拒绝空列表的平均值函数。

<details><summary>提示</summary>

求和除以数量前先检查是否为空。

</details>

<details><summary>查看解答与讲解</summary>

```python
def average(values):
    if not values:
        raise ValueError("At least one value is required")
    return sum(values) / len(values)

assert average([10, 14, 18]) == 14
assert average([7]) == 7
try:
    average([])
except ValueError:
    pass
else:
    raise AssertionError("An empty list was accepted")
print(average([10, 14, 18]))
```

```text
14.0
```

异常明确表达空输入，凭空返回零会改变数据含义。

</details>

## 练习 13 — 返回最小与最大

返回 [8, 3, 12] 两端值，并解包结果。

<details><summary>提示</summary>

函数可返回双元素元组。

</details>

<details><summary>查看解答与讲解</summary>

```python
def extremes(values):
    if not values:
        raise ValueError("At least one value is required")
    return min(values), max(values)

low, high = extremes([8, 3, 12])
assert (low, high) == (3, 12)
print(low, high)
```

```text
3 12
```

两个名称对应元组位置，也测试单个元素。

</details>

## 练习 14 — 筛选记录

从三条成绩记录中显示分数至少 10 的姓名。

<details><summary>提示</summary>

遍历各字典并检查分数字段。

</details>

<details><summary>查看解答与讲解</summary>

```python
records = [
    {"name": "Lina", "score": 14},
    {"name": "Sam", "score": 8},
    {"name": "Noe", "score": 10},
]
passed = [row["name"] for row in records if row["score"] >= 10]
assert passed == ["Lina", "Noe"]
print(passed)
```

```text
['Lina', 'Noe']
```

比较包含 10；记录列表可保留同名者。

</details>

## 练习 15 — 交换 JSON

将含阿拉伯姓名和成绩的报告转成 JSON，再解析回来。

<details><summary>提示</summary>

使用 json.dumps 与 json.loads，保留易读 Unicode。

</details>

<details><summary>查看解答与讲解</summary>

```python
import json

report = {"name": "لينا", "scores": [14, 17]}
text = json.dumps(report, ensure_ascii=False)
restored = json.loads(text)
assert restored == report
assert "لينا" in text
print(restored["name"])
```

```text
لينا
```

本程序只操作内存，引导项目再演示文件写入。

</details>

## 下一个程序

将三个练习组合为函数，读取记录、计算报告并保存结果。完成[成绩与 JSON 项目](/zh-hans/tutoriels/mini-projet-notes-json-python/)，或尝试[40 个图案](/zh-hans/exercices/motifs-python/)。
