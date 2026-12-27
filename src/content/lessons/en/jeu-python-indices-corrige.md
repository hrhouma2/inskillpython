---
title: "A 14-token Python game with hints and worked solutions"
description: "Build a turn-based Python game, trace a winning move and test your strategy against a greedy bot. Four exercises with runnable examples and expected results."
category: exercices
label: "Workshop · Logic game"
minutes: 25
order: 24
published: 2026-12-26
updated: 2026-12-26
related: ["boucle-for-python", "exercices-python-debutant"]
locale: en
translationKey: jeu-python-indices-corrige
---
Six tokens remain. Should you take three? Try it with six scraps of paper and a friend. Take turns removing one, two or three tokens. Whoever takes the last one wins. If you start by taking three, what can your opponent do?

A starts every round. Save each of the four standalone Python 3 programs in its own file. No packages or keyboard input are needed. Review [loops](/en/cours/boucles-python/) and [functions](/en/cours/fonctions-python/) if needed.

## 1. Replay a round on paper

Start with 14 tokens. The players take `2, 3, 1, 1, 3, 2, 2` in order. Write down the player, the number taken and the number left after each turn. Who wins? What if the final player tries to take three?

<details><summary>Reveal the trace and spot the illegal move</summary>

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

`enumerate` counts turns from zero. The remainder after division by 2 alternates between 0 and 1, selecting A and B in turn. A takes the last two tokens. Change the final 2 to 3 and the check raises `ValueError` before subtraction. The pile never goes negative.

</details>

## 2. Find the pattern

With 1, 2 or 3 tokens you can take the lot. With 4, every move hands your opponent a win on the next turn. Starting from 14, how many should you take to set a similar trap?

<details><summary>Hint</summary>

If the other player takes `k` tokens, look for a reply that makes the two moves add up to four.

</details>

<details><summary>Test the rule on the first eight pile sizes</summary>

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

The columns show the starting pile, your move and the pile you leave. Take 2 from 14 to leave 12. Answer each subsequent move `k` with `4 - k`. The piles you leave shrink from 12 to 8 to 4 to 0.

`%` gives the remainder. On a multiple of 4 the remainder is zero. Taking zero would stall play. The function picks 1, a legal move with no guarantee of winning against perfect play.

</details>

## 3. Play against a greedy bot

B always takes as many tokens as the rules allow. Try two versions of A with 6 tokens. The first copies B. The second uses your strategy. Then predict what happens with 12 and 14.

<details><summary>Compare the full games</summary>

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

Each line shows the starting pile, the winner and the moves. With 6, taking just 2 lets you claim the last token. With 12, A starts in a trap and B keeps the advantage. Check for a win before switching players. Reverse those steps and you announce the loser as the winner.

</details>

## 4. Check the strategy without the formula

Now allow players to take 1 to 4 tokens. Find every losing start up to 20. Work upwards from zero without using `%`. A position is winning if at least one move leaves the other player in a losing position.

<details><summary>See the independent check</summary>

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

`winning[0]` is `False` because the previous player took the last token. With 5 under the new rule, every move leaves 1, 2, 3 or 4 for the opponent to take in one go. The cycle is now 5.

Remove the `+ 1` in the inner loop and rerun the test. `range` excludes its upper bound. With only one token left, the loop now tries no moves at all. Restore the bound and try a limit of 2. Expect `[3, 6, 9, 12, 15, 18]`.

</details>

Read the [range documentation](https://docs.python.org/3/tutorial/controlflow.html#the-range-function) and the [Python arithmetic reference](https://docs.python.org/3/reference/expressions.html#binary-arithmetic-operations), then try [more Python games](/en/jeux/).
