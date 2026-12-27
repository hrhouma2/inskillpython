---
title: "Jogo das 14 fichas em Python com dicas e soluções"
description: "Crie um jogo de lógica em Python, descubra a jogada vencedora e teste sua estratégia contra um robô. Quatro exercícios resolvidos com resultados para conferir."
category: exercices
label: "Oficina · Jogo de lógica"
minutes: 25
order: 24
published: 2026-12-26
updated: 2026-12-26
related: ["boucle-for-python", "exercices-python-debutant"]
locale: pt-BR
translationKey: jeu-python-indices-corrige
---
Restam seis fichas. Vale a pena pegar três? Experimente com seis pedacinhos de papel e outra pessoa. Cada participante retira uma, duas ou três fichas por vez. Quem tirar a última ganha. Se você começar pegando três, o que seu adversário poderá fazer?

A começa todas as partidas. Salve cada um dos quatro programas em um arquivo separado de Python 3. Eles não exigem pacotes extras nem entrada pelo teclado. Se precisar, revise [laços](/pt-br/cours/boucles-python/) e [funções](/pt-br/cours/fonctions-python/).

## 1. Reconstrua a partida no papel

Comece com 14 fichas. Os jogadores retiram `2, 3, 1, 1, 3, 2, 2` fichas, nessa ordem. Anote quem jogou, quantas fichas retirou e quantas sobraram a cada rodada. Quem ganhou? O que acontece se a última jogada tentar retirar três?

<details><summary>Ver a sequência e identificar a jogada inválida</summary>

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

`enumerate` conta as jogadas a partir de zero. O resto da divisão por 2 alterna entre 0 e 1, selecionando A e B. A pega as duas últimas fichas. Troque o último 2 por 3 e a verificação lança `ValueError` antes da subtração. A quantidade nunca fica negativa.

</details>

## 2. Descubra o padrão

Com 1, 2 ou 3 fichas você pode pegar todas. Com 4, qualquer jogada deixa a vitória para o adversário na vez seguinte. Se há 14, quantas você deve pegar para preparar uma armadilha parecida?

<details><summary>Uma dica</summary>

Se o adversário pegar `k` fichas, procure uma resposta que faça a soma das duas jogadas dar quatro.

</details>

<details><summary>Testar a regra com as oito primeiras quantidades</summary>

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

As colunas mostram a quantidade inicial, a retirada e o que sobrou. Das 14 fichas, pegue 2 para deixar 12. A cada retirada `k` do adversário, responda com `4 - k`. Depois das suas jogadas, sobrarão 12, 8, 4 e 0.

`%` calcula o resto da divisão. Para múltiplos de 4, o resto é zero. Pegar zero impediria o avanço da partida. A função escolhe 1, uma jogada válida que não garante vitória contra quem joga sem errar.

</details>

## 3. Enfrente o robô que sempre pega o máximo

B sempre pega o máximo permitido. Teste duas versões de A com 6 fichas. A primeira imita B. A segunda usa sua estratégia. Depois tente prever os resultados com 12 e 14.

<details><summary>Comparar as partidas completas</summary>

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

Cada linha mostra a quantidade inicial, o vencedor e a sequência de retiradas. Com 6, pegar apenas 2 permite levar a última ficha. Com 12, A já começa numa armadilha e B mantém a vantagem. Verifique o fim da partida antes de trocar de jogador. Se inverter a ordem, o programa anunciará a vitória de quem perdeu.

</details>

## 4. Confira a estratégia sem usar a fórmula

Agora cada pessoa pode pegar de 1 a 4 fichas. Encontre as posições iniciais perdedoras até 20. Comece do zero, sem usar `%`. Uma posição é vencedora quando pelo menos uma jogada deixa o adversário em posição perdedora.

<details><summary>Ver a verificação independente</summary>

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

`winning[0]` vale `False` porque quem jogou antes levou a última ficha. Com 5 na nova regra, qualquer jogada deixa 1, 2, 3 ou 4 para o adversário pegar de uma vez. O ciclo passa a ser de 5.

Apague o `+ 1` do laço interno e execute o teste novamente. `range` exclui o limite superior. Com uma ficha, o laço deixa de testar qualquer jogada. Restaure o limite e experimente um máximo de 2. O resultado deve ser `[3, 6, 9, 12, 15, 18]`.

</details>

Consulte a [documentação de range](https://docs.python.org/3/tutorial/controlflow.html#the-range-function) e os [operadores aritméticos do Python](https://docs.python.org/3/reference/expressions.html#binary-arithmetic-operations). Depois explore [outros jogos em Python](/pt-br/jeux/).
