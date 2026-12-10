---
title: "Python input：读取、转换与验证输入"
description: "使用 Python input 读取终端文本、转换整数、验证范围，并在错误后重新询问用户。"
category: cours
label: "第 08 课 · 用户输入"
minutes: 12
order: 8
published: 2026-12-09
updated: 2026-12-09
related: ["variables-types-python", "exceptions-python"]
exampleInputs: {"1": " Lina \n", "2": "4\n", "4": "abc\n-1\n3\n"}
locale: zh-Hans
translationKey: input-python
---
input() 读取一行并返回字符串，计算前必须转换和验证。先学习[变量](/zh-hans/cours/variables-types-python/)与[条件判断](/zh-hans/cours/conditions-python/)。

## 读取文本

从终端运行文件，在 Name: 后输入 Lina 并按回车，最终输出 Hello Lina!。strip 去掉两端空白。input 不返回末尾换行；直接按回车可能得到空字符串。

```python
name = input("Name: ").strip()
print(f"Hello {name}!")
```

## 转换为整数

输入 4 后结果为 Total = 12。不用 int 时，"4" * 3 得到 "444"。int 不能直接接受 "4.5"；要求整数时应报告无效小数，不能悄悄截断。

```python
quantity = int(input("Quantity: "))
print(f"Total = {quantity * 3}")
```

## 计算前验证

转换成功的负数仍可能违反数量规则。将验证逻辑与终端读取分开。示例检查正数、零和四个无效输入后输出 Validation OK。参阅[异常处理](/zh-hans/cours/exceptions-python/)。

```python
def read_positive_integer(text):
    try:
        value = int(text.strip())
    except ValueError as error:
        raise ValueError("Enter an integer") from error
    if value < 0:
        raise ValueError("Enter zero or a positive integer")
    return value

assert read_positive_integer(" 12 ") == 12
assert read_positive_integer("0") == 0
for invalid in ["abc", "3.5", "-1", ""]:
    try:
        read_positive_integer(invalid)
    except ValueError:
        pass
    else:
        raise AssertionError("Invalid input was accepted")
print("Validation OK")
```

## 错误后重新询问

依次试 abc、-1、3。前两个被拒绝，最后输出 Accepted = 3。continue 开始下一轮，break 退出。Ctrl+C 通常中断程序；输入流结束且没有一行时触发 EOFError。

```python
while True:
    text = input("Quantity: ")
    try:
        quantity = int(text)
    except ValueError:
        print("An integer is required")
        continue
    if quantity < 0:
        print("The quantity must be zero or positive")
        continue
    break

print(f"Accepted = {quantity}")
```

## 常见问题与练习

窗口立刻关闭时，从已打开的终端运行。使用 int 或 float 转数字，不要用 eval。明确小数逗号规则。编写接受 0–120 岁的函数，测试两端、空文本和 121，再连接 input。阅读[input 文档](https://docs.python.org/3.13/library/functions.html#input)。
