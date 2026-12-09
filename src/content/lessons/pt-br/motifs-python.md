---
title: "Padrões em Python — 40 exercícios de laços resolvidos"
description: "Pratique Python com 40 padrões resolvidos. Triângulos, pirâmides, losangos, números e letras com resultados esperados, algoritmos e exemplos testados."
category: exercices
label: "Oficina · Laços aninhados"
minutes: 70
order: 21
published: 2026-12-09
updated: 2026-12-09
related: [boucles-python, python-reference-complete]
locale: pt-BR
translationKey: motifs-python
---
Esta oficina ensina a construir padrões linha por linha. Um laço escolhe a linha e uma segunda regra escolhe os caracteres. Tente prever a saída antes de abrir a solução. Os exemplos usam alturas pequenas para manter cada resultado legível.

A [coleção de padrões do PYnative, em inglês](https://pynative.com/print-pattern-python-examples/), serviu de referência para as famílias de formas. Esta página apresenta algoritmos e variações próprios. Consulte `range`, strings e compreensões no [guia completo de Python](/pt-br/guides/python-reference-complete/).

## Como resolver um padrão

Identifique a altura, a largura de cada linha e a quantidade de espaços à esquerda. Desenhe uma grade no papel se precisar. Escreva a regra de uma linha antes de colocá-la no laço.

Nas soluções, `lignes` contém as linhas do desenho. `"\n".join(lignes)` junta essas linhas para a saída. Separar construção e exibição permite testar o desenho como dado. Em padrões numéricos, `" ".join(...)` separa os valores. Em desenhos gráficos, os espaços podem fazer parte da forma.

## Triângulo crescente

A largura aumenta um caractere a cada linha.

```text
#
##
###
####
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Triângulo decrescente

Percorra as larguras na ordem inversa.

```text
####
###
##
#
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Triângulo alinhado à direita

Os espaços iniciais compensam os caracteres que faltam.

```text
   #
  ##
 ###
####
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Triângulo invertido à direita

Mantenha a borda direita enquanto reduz a largura.

```text
####
 ###
  ##
   #
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Pirâmide centralizada

Uma largura ímpar mantém um eixo central.

```text
   #
  ###
 #####
#######
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Pirâmide invertida

Reutilize as mesmas larguras descendo os níveis.

```text
#######
 #####
  ###
   #
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Losango preenchido

A distância ao centro determina a largura da linha.

```text
   #
  ###
 #####
#######
 #####
  ###
   #
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Losango vazado

Coloque um caractere nas duas bordas de cada linha.

```text
   #
  # #
 #   #
#     #
 #   #
  # #
   #
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Ampulheta

A largura diminui até o centro e depois aumenta.

```text
#######
 #####
  ###
   #
  ###
 #####
#######
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Dois triângulos lado a lado

Construa dois grupos iguais separados por espaços.

```text
#        #
##      ##
###    ###
####  ####
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Asa simétrica

Aumente e depois diminua o comprimento de uma metade.

```text
#
##
###
####
###
##
#
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Asa simétrica à direita

Combine a variação de comprimento com alinhamento à direita.

```text
   #
  ##
 ###
####
 ###
  ##
   #
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Quadrado preenchido

Os dois laços percorrem uma grade de dimensões constantes.

```text
####
####
####
####
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Moldura quadrada

Somente as células da borda recebem um caractere.

```text
####
#  #
#  #
####
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Tabuleiro

A paridade da soma das coordenadas alterna os caracteres.

```text
#.#.#.
.#.#.#
#.#.#.
.#.#.#
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Diagonais cruzadas

Teste a diagonal principal e a diagonal oposta.

```text
#   #
 # # 
  #  
 # # 
#   #
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Triângulo de números repetidos

O nível determina o valor e a quantidade de repetições.

```text
1
2 2
3 3 3
4 4 4 4
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Triângulo de sequências crescentes

Cada linha recomeça em um e termina mais adiante.

```text
1
1 2
1 2 3
1 2 3 4
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Sequências crescentes invertidas

O limite final diminui em cada linha.

```text
1 2 3 4
1 2 3
1 2
1
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Valor fixo e largura decrescente

Um dígito se repete uma quantidade variável de vezes.

```text
7 7 7 7
7 7 7
7 7
7
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Valor crescente e largura decrescente

O valor da linha aumenta enquanto sua largura diminui.

```text
1 1 1 1
2 2 2
3 3
4
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Valor e largura decrescentes

O valor mostrado corresponde à largura restante.

```text
4 4 4 4
3 3 3
2 2
1
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Números ímpares com while

Um contador controla a altura e uma fórmula produz os ímpares.

```text
1
3 3
5 5 5
7 7 7 7
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Números pares

Multiplique o número da linha por dois.

```text
2
4 4
6 6 6
8 8 8 8
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Sequências decrescentes

Cada linha começa em seu número e volta até um.

```text
1
2 1
3 2 1
4 3 2 1
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Contagem regressiva reduzida

O primeiro número é fixo e a quantidade de elementos diminui.

```text
9 8 7 6
9 8 7
9 8
9
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Triângulo de Floyd

O contador continua de uma linha para a próxima.

```text
1
2 3
4 5 6
7 8 9 10
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Triângulo de Pascal

Os coeficientes binomiais constroem cada nível.

```text
1
1 1
1 2 1
1 3 3 1
1 4 6 4 1
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Quadrado de números

O mesmo percurso de colunas se repete a cada linha.

```text
1 2 3 4
1 2 3 4
1 2 3 4
1 2 3 4
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Tabuada

A célula contém o produto de suas coordenadas.

```text
1 2 3 4
2 4 6 8
3 6 9 12
4 8 12 16
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Pirâmide de múltiplos

A linha limita a quantidade de produtos calculados.

```text
1
2 4
3 6 9
4 8 12 16
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Potências sucessivas

O número da coluna se torna um expoente.

```text
1
1 2
1 2 4
1 2 4 8
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Espelho de números

A sequência cresce até o centro e depois diminui.

```text
1
1 2 1
1 2 3 2 1
1 2 3 4 3 2 1
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Triângulo de letras

Transforme a posição no alfabeto em um caractere.

```text
A
A B
A B C
A B C D
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Letra repetida

A letra depende da linha e se repete conforme a largura.

```text
A
B B
C C C
D D D D
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Prefixos de uma palavra

Uma fatia crescente revela a palavra aos poucos.

```text
C
CO
COD
CODE
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Pirâmide alfabética centralizada

Centralize uma sequência de letras de comprimento ímpar.

```text
   A
  ABC
 ABCDE
ABCDEFG
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Grade pseudoaleatória reproduzível

Uma semente local fixa o cenário de geração.

```text
2 6 6 4
7 3 7 8
2 8 8 3
0 0 5 9
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Triângulo misto

Alterne entre número e símbolo de acordo com a coluna.

```text
1
1 #
1 # 3
1 # 3 #
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Asa numérica dupla

Dois grupos numéricos cercam um espaço central.

```text
1        1
12      21
123    321
1234  4321
```

<details><summary>Ver a solução explicada</summary>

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

Mude a altura ou o valor repetido e confira sua nova previsão.

</details>

## Do desenho ao programa

Escolha três padrões e transforme cada construção em uma função. Ela receberá a altura e retornará uma lista de strings. Defina o comportamento para altura zero e negativa, depois confira algumas linhas com `assert`.

Retome a aula de [laços](/pt-br/cours/boucles-python/) se precisar e pratique separar o processamento da exibição com [funções](/pt-br/cours/fonctions-python/).
