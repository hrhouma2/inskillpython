---
title: "用 Python 玩 14 枚棋子的取子游戏，附提示与解答"
description: "用四道 Python 练习模拟取子游戏，预测每一步的结果，找出获胜策略，再用另一种算法验证。每道题都有可运行的代码和预期输出。"
category: exercices
label: "实训 · 逻辑游戏"
minutes: 25
order: 24
published: 2026-12-26
updated: 2026-12-26
related: ["boucle-for-python", "exercices-python-debutant"]
locale: zh-Hans
translationKey: jeu-python-indices-corrige
---
还剩六枚棋子，先拿三枚好吗？找一位朋友，用六张小纸片试一试。两人轮流拿走一到三张，拿走最后一张的人获胜。如果你先拿三张，对手会怎么做？

每局都由 A 先手。四个程序各自独立，分别存为 Python 3 文件即可运行，无需安装其他包或输入数据。需要时可复习[循环](/zh-hans/cours/boucles-python/)和[函数](/zh-hans/cours/fonctions-python/)。

## 1. 在纸上复盘

从 14 枚棋子开始。双方依次拿走 `2, 3, 1, 1, 3, 2, 2` 枚。每一步都写出玩家、取走的数量和剩余的数量。谁赢了？如果最后一步改为拿三枚，会发生什么？

<details><summary>查看每一步，找出违规操作</summary>

```python
left = 14
moves = (2, 3, 1, 1, 3, 2, 2)
for turn, take in enumerate(moves):
    player = "AB"[turn % 2]
    if not 1 <= take <= min(3, left):
        raise ValueError((player, left, take))
    left -= take
    print(player, take, left)

assert left == 0
```

```text
A 2 12
B 3 9
A 1 8
B 1 7
A 3 4
B 2 2
A 2 0
```

`enumerate` 从零开始计数。轮次除以 2 的余数在 0 和 1 之间交替，因此依次选中 A 和 B。最后 A 拿走剩余的两枚。如果把最后的 2 改为 3，程序会在相减之前引发 `ValueError`，剩余数量不会变成负数。

</details>

## 2. 找出规律

剩下 1、2 或 3 枚时，你可以一次拿完。剩下 4 枚时，无论你怎么拿，对手下一步都能赢。从 14 枚开始，你该拿几枚才能给对手设下类似的陷阱？

<details><summary>提示</summary>

如果对手拿走 `k` 枚，你要拿几枚才能让两步合计取走四枚？

</details>

<details><summary>用前八种数量验证规律</summary>

```python
def choose(left):
    if left < 1:
        raise ValueError(left)
    rest = left % 4
    return rest if rest else 1


for left in range(1, 9):
    take = choose(left)
    assert 1 <= take <= min(3, left)
    print(left, take, left - take)
```

```text
1 1 0
2 2 0
3 3 0
4 1 3
5 1 4
6 2 4
7 3 4
8 1 7
```

三列依次表示原来的数量、你拿走的数量和留给对手的数量。从 14 枚中拿走 2 枚，留下 12 枚。之后对手每拿走 `k` 枚，你就拿 `4 - k` 枚。你留下的数量依次为 12、8、4、0。

`%` 计算余数。遇到 4 的倍数时，余数为零。每次至少要拿一枚，所以函数选择 1。这一步合法，但如果对手没有失误，就无法保证获胜。

</details>

## 3. 对战每次都拿最多棋子的电脑

B 每次都拿规则允许的最大数量。用 6 枚棋子测试两种 A。第一种模仿 B，第二种使用你的策略。再预测以 12 枚和 14 枚开局的结果。

<details><summary>比较完整对局</summary>

```python
def play(start, smart):
    if start < 1:
        raise ValueError(start)
    left = start
    player = "A"
    moves = []
    while left:
        if player == "A" and smart:
            take = left % 4 or 1
        else:
            take = min(3, left)
        moves.append(take)
        left -= take
        if left == 0:
            return player, moves
        player = "B" if player == "A" else "A"


for start, smart, expected in [(6, False, "B"), (6, True, "A"),
                               (12, True, "B"), (14, True, "A")]:
    winner, moves = play(start, smart)
    assert winner == expected
    print(start, winner, moves)
```

```text
6 B [3, 3]
6 A [2, 3, 1]
12 B [1, 3, 1, 3, 1, 3]
14 A [2, 3, 1, 3, 1, 3, 1]
```

每一行依次显示初始数量、胜者和每步取走的数量。从 6 枚开始，只取 2 枚就能拿到最后一枚。从 12 枚开始，A 已经处于不利位置，B 保住了优势。先检查游戏是否结束，再切换玩家。顺序颠倒就会把输家当成赢家。

</details>

## 4. 不用公式也能验证策略

现在每次可以取 1 到 4 枚。找出 20 枚以内先手必败的开局。请从零开始推算，不使用 `%`。只要有一种走法能让对手进入必败状态，当前状态就是必胜状态。

<details><summary>查看独立验证方法</summary>

```python
def find_traps(limit):
    winning = [False]
    for left in range(1, 21):
        can_win = False
        for take in range(1, min(limit, left) + 1):
            if not winning[left - take]:
                can_win = True
                break
        winning.append(can_win)
    return [n for n in range(1, 21) if not winning[n]]


assert find_traps(3) == [4, 8, 12, 16, 20]
assert find_traps(4) == [5, 10, 15, 20]
print(find_traps(3))
print(find_traps(4))
```

```text
[4, 8, 12, 16, 20]
[5, 10, 15, 20]
```

`winning[0]` 为 `False`，因为上一位玩家拿走了最后一枚。在新规则下，剩 5 枚时无论怎么拿，都会给对手留下 1 到 4 枚。对手可以一次拿完，所以周期变成了 5。

去掉内层循环中的 `+ 1`，再次运行测试。`range` 不包含上限。只剩一枚时，循环就不会尝试任何走法。恢复正确的上限，把每步最多可取的数量改为 2，结果应该是 `[3, 6, 9, 12, 15, 18]`。

</details>

继续阅读 [range 文档](https://docs.python.org/3/tutorial/controlflow.html#the-range-function)和 [Python 算术运算符说明](https://docs.python.org/3/reference/expressions.html#binary-arithmetic-operations)，再试试[其他 Python 游戏](/zh-hans/jeux/)。
