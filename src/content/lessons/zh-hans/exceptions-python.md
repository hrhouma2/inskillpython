---
title: "Python 异常：try、except、else 与 finally"
description: "学习阅读 Python traceback，处理 ValueError，并理解 raise、else、finally 和异常原因链。"
category: cours
label: "第 10 课 · 异常"
minutes: 12
order: 10
published: 2026-12-09
updated: 2026-12-09
related: ["input-python", "indentation-python"]
locale: zh-Hans
translationKey: exceptions-python
---
异常表示操作未正常完成。程序知道如何应对时，使用简短 try 和针对性的 except。

## 修复前先读错误

Traceback 最后一行通常给出类型和消息，前面显示调用路径。ValueError 是值不合适，TypeError 是类型不合适，KeyError 是缺键，FileNotFoundError 是缺文件。语法或[缩进错误](/zh-hans/tutoriels/indentation-python/)可能阻止运行。


## 处理预期的转换错误

将可能失败的操作放进短 try，只捕获支持的类型。示例输出 The quantity must be an integer 后继续。避免没有类型的 except，以免隐藏不应忽略的事件。

```python
text = "twelve"
try:
    quantity = int(text)
except ValueError:
    print("The quantity must be an integer")
```

## 理解 else 与 finally

try 成功后执行 else，离开结构时执行 finally，不论是否成功。示例结果是 [24, 'finished']；int 失败时仍会执行最后的 append。文件清理通常优先使用 with。

```python
events = []
try:
    number = int("12")
except ValueError:
    events.append("invalid")
else:
    events.append(number * 2)
finally:
    events.append("finished")

assert events == [24, "finished"]
print(events)
```

## 使用 raise 拒绝无效值

类型正确仍可能超出范围。示例显式拒绝 bool，因为它是 int 的子类型；区间检查也拒绝 NaN。输出 Scores checked。用户验证应使用条件与 raise，不能只依赖可被优化移除的 assert。

```python
def validate_score(score):
    if isinstance(score, bool) or not isinstance(score, (int, float)):
        raise TypeError("A numeric score is required")
    if not 0 <= score <= 20:
        raise ValueError("The score must be between 0 and 20")
    return score

assert validate_score(14) == 14
for invalid in [-1, 21, float("nan")]:
    try:
        validate_score(invalid)
    except ValueError:
        pass
    else:
        raise AssertionError("An invalid score was accepted")
print("Scores checked")
```

## 保留原始原因

raise ... from ... 转换错误消息时保留原因。The quantity field is missing 背后的 KeyError 仍可访问。无效转换另行处理；未预料的 TypeError 可以继续传播。

```python
def read_record(record):
    try:
        return int(record["quantity"])
    except KeyError as error:
        raise ValueError("The quantity field is missing") from error
    except ValueError as error:
        raise ValueError("The quantity field is not an integer") from error

assert read_record({"quantity": "3"}) == 3
try:
    read_record({})
except ValueError as error:
    assert isinstance(error.__cause__, KeyError)
    print(error)
```

## 练习与习惯

将文本转换为 1–5 的整数，测试 1、5、0、6、空文本和 abc。验证与界面分离，失败后重新询问或终止操作。阅读[input](/zh-hans/cours/input-python/)和[异常教程](https://docs.python.org/3.13/tutorial/errors.html)。
