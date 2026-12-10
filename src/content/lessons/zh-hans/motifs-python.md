---
title: "Python 图案：40 道循环练习与解答"
description: "练习 40 种 Python 图案：三角形、金字塔、菱形、数字与字母，包含预期输出、算法及测试解答。"
category: exercices
label: "实训 · 嵌套循环"
minutes: 70
order: 21
published: 2026-12-09
updated: 2026-12-09
related: [boucles-python, python-reference-complete]
locale: zh-Hans
translationKey: motifs-python
---
逐行构建图案：循环选择当前行，规则确定字符。展开解答前先预测输出。使用较小高度，方便检查每个细节。

图案类型参考 [PYnative 图案集合](https://pynative.com/print-pattern-python-examples/)，算法与变式为本站编写。在[完整参考](/zh-hans/guides/python-reference-complete/)复习 range、字符串及推导式。

## 如何求解图案

确定高度、每行宽度和左侧空格。需要时画网格。先定义一行，再将规则放进循环。

解答把各行保存在 `lignes`，用 `"\n".join(lignes)` 连接。数据与显示分开，便于测试。数字间的空格是分隔符，图形中的空格也可能是形状的一部分。共享代码与算法块保留原始名称和注释。

## 递增三角形

每行宽度增加一个字符。

```text
#
##
###
####
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
for largeur in range(1, 5):
    lignes.append("#" * largeur)

print("\n".join(lignes))
```
```text
#
##
###
####
```

改变高度或重复值，再检查新的预测。

</details>

## 递减三角形

按反向顺序遍历宽度。

```text
####
###
##
#
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
for largeur in range(4, 0, -1):
    lignes.append("#" * largeur)

print("\n".join(lignes))
```
```text
####
###
##
#
```

改变高度或重复值，再检查新的预测。

</details>

## 右对齐三角形

前导空格补足缺少的字符。

```text
   #
  ##
 ###
####
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
for largeur in range(1, 5):
    lignes.append(" " * (4 - largeur) + "#" * largeur)

print("\n".join(lignes))
```
```text
   #
  ##
 ###
####
```

改变高度或重复值，再检查新的预测。

</details>

## 倒置右对齐三角形

减小宽度，同时保持右边缘固定。

```text
####
 ###
  ##
   #
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
for largeur in range(4, 0, -1):
    lignes.append(" " * (4 - largeur) + "#" * largeur)

print("\n".join(lignes))
```
```text
####
 ###
  ##
   #
```

改变高度或重复值，再检查新的预测。

</details>

## 居中金字塔

奇数宽度保持中心轴。

```text
   #
  ###
 #####
#######
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
for niveau in range(4):
    espaces = 3 - niveau
    symboles = 2 * niveau + 1
    lignes.append(" " * espaces + "#" * symboles)

print("\n".join(lignes))
```
```text
   #
  ###
 #####
#######
```

改变高度或重复值，再检查新的预测。

</details>

## 倒金字塔

按降序使用相同宽度。

```text
#######
 #####
  ###
   #
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
for niveau in range(3, -1, -1):
    lignes.append(" " * (3 - niveau) + "#" * (2 * niveau + 1))

print("\n".join(lignes))
```
```text
#######
 #####
  ###
   #
```

改变高度或重复值，再检查新的预测。

</details>

## 实心菱形

到中心的距离决定每行宽度。

```text
   #
  ###
 #####
#######
 #####
  ###
   #
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
for position in range(7):
    niveau = 3 - abs(3 - position)
    lignes.append(" " * (3 - niveau) + "#" * (2 * niveau + 1))

print("\n".join(lignes))
```
```text
   #
  ###
 #####
#######
 #####
  ###
   #
```

改变高度或重复值，再检查新的预测。

</details>

## 空心菱形

只在每行两端放置字符。

```text
   #
  # #
 #   #
#     #
 #   #
  # #
   #
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
for position in range(7):
    niveau = 3 - abs(3 - position)
    bord = "#" if niveau == 0 else "#" + " " * (2 * niveau - 1) + "#"
    lignes.append(" " * (3 - niveau) + bord)

print("\n".join(lignes))
```
```text
   #
  # #
 #   #
#     #
 #   #
  # #
   #
```

改变高度或重复值，再检查新的预测。

</details>

## 沙漏

宽度向中心递减，再逐渐增大。

```text
#######
 #####
  ###
   #
  ###
 #####
#######
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
for position in range(7):
    distance = abs(3 - position)
    lignes.append(" " * (3 - distance) + "#" * (2 * distance + 1))

print("\n".join(lignes))
```
```text
#######
 #####
  ###
   #
  ###
 #####
#######
```

改变高度或重复值，再检查新的预测。

</details>

## 两个相邻三角形

构建两个相等字符组，中间用空格分开。

```text
#        #
##      ##
###    ###
####  ####
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
for largeur in range(1, 5):
    groupe = "#" * largeur
    lignes.append(groupe + " " * (2 * (4 - largeur) + 2) + groupe)

print("\n".join(lignes))
```
```text
#        #
##      ##
###    ###
####  ####
```

改变高度或重复值，再检查新的预测。

</details>

## 对称翼形

半边长度先增加再减少。

```text
#
##
###
####
###
##
#
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
for position in range(7):
    largeur = 4 - abs(3 - position)
    lignes.append("#" * largeur)

print("\n".join(lignes))
```
```text
#
##
###
####
###
##
#
```

改变高度或重复值，再检查新的预测。

</details>

## 右对齐对称翼形

将长度变化与右对齐结合。

```text
   #
  ##
 ###
####
 ###
  ##
   #
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
for position in range(7):
    largeur = 4 - abs(3 - position)
    lignes.append(" " * (4 - largeur) + "#" * largeur)

print("\n".join(lignes))
```
```text
   #
  ##
 ###
####
 ###
  ##
   #
```

改变高度或重复值，再检查新的预测。

</details>

## 实心正方形

两个循环遍历固定尺寸的网格。

```text
####
####
####
####
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
for ligne in range(4):
    caracteres = []
    for colonne in range(4):
        caracteres.append("#")
    lignes.append("".join(caracteres))

print("\n".join(lignes))
```
```text
####
####
####
####
```

改变高度或重复值，再检查新的预测。

</details>

## 正方形边框

仅边界单元填充字符。

```text
####
#  #
#  #
####
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
for ligne in range(4):
    caracteres = []
    for colonne in range(4):
        est_bord = ligne in (0, 3) or colonne in (0, 3)
        caracteres.append("#" if est_bord else " ")
    lignes.append("".join(caracteres))

print("\n".join(lignes))
```
```text
####
#  #
#  #
####
```

改变高度或重复值，再检查新的预测。

</details>

## 棋盘格

坐标和的奇偶性决定交替字符。

```text
#.#.#.
.#.#.#
#.#.#.
.#.#.#
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
for ligne in range(4):
    caracteres = []
    for colonne in range(6):
        caracteres.append("#" if (ligne + colonne) % 2 == 0 else ".")
    lignes.append("".join(caracteres))

print("\n".join(lignes))
```
```text
#.#.#.
.#.#.#
#.#.#.
.#.#.#
```

改变高度或重复值，再检查新的预测。

</details>

## 交叉对角线

检查主对角线与另一条对角线。

```text
#   #
 # # 
  #  
 # # 
#   #
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
for ligne in range(5):
    caracteres = []
    for colonne in range(5):
        est_diagonale = colonne == ligne or colonne == 4 - ligne
        caracteres.append("#" if est_diagonale else " ")
    lignes.append("".join(caracteres))

print("\n".join(lignes))
```
```text
#   #
 # # 
  #  
 # # 
#   #
```

改变高度或重复值，再检查新的预测。

</details>

## 重复行号

行号同时决定数值和长度。

```text
1
2 2
3 3 3
4 4 4 4
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
for niveau in range(1, 5):
    lignes.append(" ".join([str(niveau)] * niveau))

print("\n".join(lignes))
```
```text
1
2 2
3 3 3
4 4 4 4
```

改变高度或重复值，再检查新的预测。

</details>

## 递增数列三角形

每行从一开始，终点逐步延长。

```text
1
1 2
1 2 3
1 2 3 4
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
for niveau in range(1, 5):
    nombres = [str(nombre) for nombre in range(1, niveau + 1)]
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
1
1 2
1 2 3
1 2 3 4
```

改变高度或重复值，再检查新的预测。

</details>

## 倒置递增数列

每行的结束值逐渐减小。

```text
1 2 3 4
1 2 3
1 2
1
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
for largeur in range(4, 0, -1):
    nombres = [str(nombre) for nombre in range(1, largeur + 1)]
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
1 2 3 4
1 2 3
1 2
1
```

改变高度或重复值，再检查新的预测。

</details>

## 固定值与递减宽度

重复同一数字，次数随行变化。

```text
7 7 7 7
7 7 7
7 7
7
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
for largeur in range(4, 0, -1):
    lignes.append(" ".join(["7"] * largeur))

print("\n".join(lignes))
```
```text
7 7 7 7
7 7 7
7 7
7
```

改变高度或重复值，再检查新的预测。

</details>

## 递增值与递减宽度

行值增大，宽度减小。

```text
1 1 1 1
2 2 2
3 3
4
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
for niveau in range(1, 5):
    lignes.append(" ".join([str(niveau)] * (5 - niveau)))

print("\n".join(lignes))
```
```text
1 1 1 1
2 2 2
3 3
4
```

改变高度或重复值，再检查新的预测。

</details>

## 值与宽度同时递减

显示数值等于剩余宽度。

```text
4 4 4 4
3 3 3
2 2
1
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
for largeur in range(4, 0, -1):
    lignes.append(" ".join([str(largeur)] * largeur))

print("\n".join(lignes))
```
```text
4 4 4 4
3 3 3
2 2
1
```

改变高度或重复值，再检查新的预测。

</details>

## 用 while 输出奇数

计数器控制高度，公式生成奇数。

```text
1
3 3
5 5 5
7 7 7 7
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
niveau = 1
while niveau <= 4:
    impair = 2 * niveau - 1
    lignes.append(" ".join([str(impair)] * niveau))
    niveau += 1

print("\n".join(lignes))
```
```text
1
3 3
5 5 5
7 7 7 7
```

改变高度或重复值，再检查新的预测。

</details>

## 偶数图案

将行号乘以二。

```text
2
4 4
6 6 6
8 8 8 8
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
for niveau in range(1, 5):
    lignes.append(" ".join([str(2 * niveau)] * niveau))

print("\n".join(lignes))
```
```text
2
4 4
6 6 6
8 8 8 8
```

改变高度或重复值，再检查新的预测。

</details>

## 递减数列

每行从自己的行号倒数到一。

```text
1
2 1
3 2 1
4 3 2 1
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
for niveau in range(1, 5):
    nombres = [str(nombre) for nombre in range(niveau, 0, -1)]
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
1
2 1
3 2 1
4 3 2 1
```

改变高度或重复值，再检查新的预测。

</details>

## 截短倒计数

首个数字固定，元素数量减少。

```text
9 8 7 6
9 8 7
9 8
9
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
for largeur in range(4, 0, -1):
    nombres = [str(9 - decalage) for decalage in range(largeur)]
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
9 8 7 6
9 8 7
9 8
9
```

改变高度或重复值，再检查新的预测。

</details>

## 弗洛伊德三角形

计数器跨行连续增加。

```text
1
2 3
4 5 6
7 8 9 10
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
valeur = 1
for largeur in range(1, 5):
    nombres = []
    for colonne in range(largeur):
        nombres.append(str(valeur))
        valeur += 1
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
1
2 3
4 5 6
7 8 9 10
```

改变高度或重复值，再检查新的预测。

</details>

## 帕斯卡三角形

二项式系数构成每层。

```text
1
1 1
1 2 1
1 3 3 1
1 4 6 4 1
```

<details><summary>查看解答与讲解</summary>

```python
from math import comb

lignes = []
for niveau in range(5):
    nombres = [str(comb(niveau, colonne)) for colonne in range(niveau + 1)]
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
1
1 1
1 2 1
1 3 3 1
1 4 6 4 1
```

改变高度或重复值，再检查新的预测。

</details>

## 数字正方形

每行重复相同列序列。

```text
1 2 3 4
1 2 3 4
1 2 3 4
1 2 3 4
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
for ligne in range(4):
    lignes.append(" ".join(str(nombre) for nombre in range(1, 5)))

print("\n".join(lignes))
```
```text
1 2 3 4
1 2 3 4
1 2 3 4
1 2 3 4
```

改变高度或重复值，再检查新的预测。

</details>

## 乘法表

每个单元保存坐标乘积。

```text
1 2 3 4
2 4 6 8
3 6 9 12
4 8 12 16
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
for facteur in range(1, 5):
    produits = [str(facteur * colonne) for colonne in range(1, 5)]
    lignes.append(" ".join(produits))

print("\n".join(lignes))
```
```text
1 2 3 4
2 4 6 8
3 6 9 12
4 8 12 16
```

改变高度或重复值，再检查新的预测。

</details>

## 倍数金字塔

行号限制计算的乘积数量。

```text
1
2 4
3 6 9
4 8 12 16
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
for facteur in range(1, 5):
    produits = [str(facteur * colonne) for colonne in range(1, facteur + 1)]
    lignes.append(" ".join(produits))

print("\n".join(lignes))
```
```text
1
2 4
3 6 9
4 8 12 16
```

改变高度或重复值，再检查新的预测。

</details>

## 连续幂

列号成为指数。

```text
1
1 2
1 2 4
1 2 4 8
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
for largeur in range(1, 5):
    puissances = [str(2 ** exposant) for exposant in range(largeur)]
    lignes.append(" ".join(puissances))

print("\n".join(lignes))
```
```text
1
1 2
1 2 4
1 2 4 8
```

改变高度或重复值，再检查新的预测。

</details>

## 镜像数字

数列向中心递增，然后递减。

```text
1
1 2 1
1 2 3 2 1
1 2 3 4 3 2 1
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
for sommet in range(1, 5):
    nombres = list(range(1, sommet + 1)) + list(range(sommet - 1, 0, -1))
    lignes.append(" ".join(str(nombre) for nombre in nombres))

print("\n".join(lignes))
```
```text
1
1 2 1
1 2 3 2 1
1 2 3 4 3 2 1
```

改变高度或重复值，再检查新的预测。

</details>

## 字母三角形

将字母表位置转换为字符。

```text
A
A B
A B C
A B C D
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
for largeur in range(1, 5):
    lettres = [chr(ord("A") + position) for position in range(largeur)]
    lignes.append(" ".join(lettres))

print("\n".join(lignes))
```
```text
A
A B
A B C
A B C D
```

改变高度或重复值，再检查新的预测。

</details>

## 重复字母

行号选择字母，宽度决定重复次数。

```text
A
B B
C C C
D D D D
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
for niveau in range(4):
    lettre = chr(ord("A") + niveau)
    lignes.append(" ".join([lettre] * (niveau + 1)))

print("\n".join(lignes))
```
```text
A
B B
C C C
D D D D
```

改变高度或重复值，再检查新的预测。

</details>

## 单词前缀

逐步扩大的切片揭示单词。

```text
C
CO
COD
CODE
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
mot = "CODE"
for fin in range(1, len(mot) + 1):
    lignes.append(mot[:fin])

print("\n".join(lignes))
```
```text
C
CO
COD
CODE
```

改变高度或重复值，再检查新的预测。

</details>

## 居中字母金字塔

居中排列奇数长度的字母序列。

```text
   A
  ABC
 ABCDE
ABCDEFG
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
for niveau in range(4):
    lettres = "".join(chr(ord("A") + position) for position in range(2 * niveau + 1))
    lignes.append(" " * (3 - niveau) + lettres)

print("\n".join(lignes))
```
```text
   A
  ABC
 ABCDE
ABCDEFG
```

改变高度或重复值，再检查新的预测。

</details>

## 可重现伪随机网格

局部种子固定随机选择序列。

```text
2 6 6 4
7 3 7 8
2 8 8 3
0 0 5 9
```

<details><summary>查看解答与讲解</summary>

```python
import random

generateur = random.Random(21)
lignes = []
for ligne in range(4):
    nombres = [str(generateur.randrange(10)) for colonne in range(4)]
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
2 6 6 4
7 3 7 8
2 8 8 3
0 0 5 9
```

改变高度或重复值，再检查新的预测。

</details>

## 混合三角形

按列交替输出数字和符号。

```text
1
1 #
1 # 3
1 # 3 #
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
for largeur in range(1, 5):
    valeurs = []
    for colonne in range(1, largeur + 1):
        valeurs.append(str(colonne) if colonne % 2 else "#")
    lignes.append(" ".join(valeurs))

print("\n".join(lignes))
```
```text
1
1 #
1 # 3
1 # 3 #
```

改变高度或重复值，再检查新的预测。

</details>

## 双数字翼形

两组数字围住中间空格。

```text
1        1
12      21
123    321
1234  4321
```

<details><summary>查看解答与讲解</summary>

```python
lignes = []
for largeur in range(1, 5):
    groupe = "".join(str(nombre) for nombre in range(1, largeur + 1))
    lignes.append(groupe + " " * (2 * (4 - largeur) + 2) + groupe[::-1])

print("\n".join(lignes))
```
```text
1        1
12      21
123    321
1234  4321
```

改变高度或重复值，再检查新的预测。

</details>

## 从图案到程序

把三个图案写成函数，接收高度并返回字符串列表。定义零高度及负高度的含义，用 assert 检查选定的行。

高度四的三角形有四行；同高度实心金字塔最后一行有七个符号；菱形宽度围绕中心行对称。利用这些性质可减少逐字符手工比较。

继续完成[for 循环练习](/zh-hans/exercices/boucle-for-python/)或阅读[Python 参考](/zh-hans/guides/python-reference-complete/)。
