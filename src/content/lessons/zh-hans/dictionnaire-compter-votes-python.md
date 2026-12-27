---
title: "用 Python 字典统计选票，处理平票和空白票"
description: "社团收到六张选票，程序却只统计出两票。用 dict.get 逐步追踪计数，找出漏票原因，再用测试验证平票和全为空白的情况。"
category: tutoriels
label: "教程 · 计票"
minutes: 14
order: 25
published: 2026-12-26
updated: 2026-12-26
related: [dictionnaires-python, parcourir-dictionnaire-python]
locale: zh-Hans
translationKey: dictionnaire-compter-votes-python
---
社团要选队服颜色。收到了六份回复，程序却说两种颜色各得一票。你记得第一张和最后一张都选了 Blue。其余的票去哪儿了？

## 先约定计票规则

列表中每个字符串代表一张独立的选票。两个人可以选同一种颜色，所以重复的答案也要计数。空字符串和只有空白字符的回复都算空白票，跳过即可。

在 [Python 字典](/zh-hans/cours/dictionnaires-python/) 中，键表示颜色，值表示票数。`strip()` 去掉两端的空白字符，`casefold()` 让比较忽略大小写。这样，`" blue "` 和 `"Blue"` 就会归到同一个键 `"blue"` 下。这里允许自由填写，程序不会翻译颜色名，因此 `"Blue"` 和 `"Bleu"` 仍是两个选项。

压缩包中的三个脚本可以分别运行。先手算一下有几张有效票，再运行第一个脚本。

## 找出少算的三票

```python
votes = ["Blue", "Red", " blue ", "", "RED", "Blue"]
scores = {}

for vote in votes:
    cle = vote.strip().casefold()
    if not cle:
        continue
    scores[cle] = 1

print(scores)
print(sum(scores.values()))
```

```text
{'blue': 1, 'red': 1}
2
```

程序没有报错。问题出在第三张票。执行 `scores[cle] = 1` 时，`blue` 原来的值是 1，写回去的还是 1。第五张和第六张也遇到了同样的问题。这样只能看出哪些颜色出现过。

`len(scores)` 是颜色种数，`sum(scores.values())` 才应该等于有效票数，这里应为 5。如果每个人都选了不同的颜色，这个错误就很难发现。

## 先读旧值，再加一

```python
votes = ["Blue", "Red", " blue ", "", "RED", "Blue"]
scores = {}

for ligne, vote in enumerate(votes, start=1):
    cle = vote.strip().casefold()
    if not cle:
        continue
    avant = scores.get(cle, 0)
    scores[cle] = scores.get(cle, 0) + 1
    print(ligne, cle, avant, "->", scores[cle])

print(scores)
assert scores == {"blue": 3, "red": 2}
assert sum(scores.values()) == 5
```

```text
1 blue 0 -> 1
2 red 0 -> 1
3 blue 1 -> 2
5 red 1 -> 2
6 blue 2 -> 3
{'blue': 3, 'red': 2}
```

`3 blue 1 -> 2` 表示第三张票投给了蓝色，票数从 1 变成 2。`enumerate` 按原始顺序编号。第四张是空白票，`continue` 跳过了这一轮，所以输出中没有 4。

第一次遇到某种颜色时，`scores.get(cle, 0)` 返回 0，不会创建键。Python 先计算等号右边的值，再把结果写回字典。`avant` 保存旧值，方便观察变化。也可以直接写 `scores[cle] = avant + 1`。如果键还不存在，直接写 `scores[cle] += 1` 会引发 `KeyError`。

## 练习：并列第一时公布谁？

又收到了 `" red "` 和 `"  "` 两张票。现在有效票有几张？社团想列出所有并列第一的颜色，而且即使先统计红色，显示顺序也要一样。如果全是空白票，该返回什么？

<details><summary>展开查看计票过程、完整代码和测试</summary>

红色多了一票，空白票不改变结果。六张有效票中，两种颜色各得三票。如果全是空白票，就没有获胜者。

```python
def compter(votes):
    scores = {}
    for vote in votes:
        cle = vote.strip().casefold()
        if cle:
            scores[cle] = scores.get(cle, 0) + 1
    return scores


def gagnants(scores):
    if not scores:
        return []
    maximum = max(scores.values())
    return sorted(cle for cle, n in scores.items() if n == maximum)


votes = ["Blue", "Red", " blue ", "", "RED", "Blue"]
scores = compter(votes)
egalite = compter(votes + [" red ", "  "])
vide = compter(["", "   "])

for resultat in (scores, egalite, vide):
    print(resultat, gagnants(resultat))

assert gagnants(scores) == ["blue"]
assert egalite == {"blue": 3, "red": 3}
assert gagnants(egalite) == ["blue", "red"]
assert gagnants(compter(["Red"] + votes)) == ["blue", "red"]
assert gagnants(vide) == []
assert compter([]) == {}
assert compter(["Blue", "Blue", "BLUE"]) == {"blue": 3}
assert compter(["Blue", "Bleu"]) == {"blue": 1, "bleu": 1}
```

```text
{'blue': 3, 'red': 2} ['blue']
{'blue': 3, 'red': 3} ['blue', 'red']
{} []
```

`compter` 每次都创建一个新字典。字典为空时，`gagnants` 在调用 `max` 之前就返回空列表。否则，先找出最高票数，再通过 `items()` 保留票数达到最高值的所有键。`sorted` 只决定显示顺序。

试着在两种平票顺序下使用 `max(scores, key=scores.get)`。它只会返回最先遇到的最高票选项。以 `["Red"]` 开头的测试正好能暴露这个问题。

</details>

## 修改社团的计票规则

如果只能选 Blue 或 Red，就要单独记录 `"Bleu"` 这类未识别的答案。试着在跳过空白票后再检查颜色。对于 `["Blue", "Bleu", " ", "RED"]`，应该有两张有效票、一张未识别票和一张空白票。三类相加应等于收到的四张票。

接下来可以学习[用 items() 遍历字典](/zh-hans/tutoriels/parcourir-dictionnaire-python/)，并参阅 Python 官方文档中的 [casefold](https://docs.python.org/3.13/library/stdtypes.html#str.casefold)、[dict.get](https://docs.python.org/3.13/library/stdtypes.html#dict.get) 和 [max](https://docs.python.org/3.13/library/functions.html#max)。
