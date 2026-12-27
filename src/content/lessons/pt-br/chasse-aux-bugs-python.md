---
title: "Caça aos bugs em Python com três contraexemplos"
description: "Descubra uma entrada que faz uma função Python falhar, reduza o caso a poucos valores e use assert para detectar se o erro voltar."
category: exercices
label: "Oficina · Depuração"
minutes: 18
order: 25
published: 2026-12-27
updated: 2026-12-27
related: ["conditions-python", "boucle-for-python", "fonctions-python"]
locale: pt-BR
translationKey: chasse-aux-bugs-python
---
Um sensor envia duas leituras. O contador aponta uma leitura válida, como previsto. Mesmo assim, ele errou **duas vezes**. Em que etapa você consegue perceber o primeiro erro?

Um **contraexemplo** é uma entrada cujo resultado contradiz a regra esperada. Cada contador começa em zero. Escolha de um a seis valores entre `-1`, `0` e `1`. Antes de cada tentativa, anote o que deveria acontecer. Execute os três programas separadamente com Python 3.

## 1. Descubra os dois erros do sensor

Só `-1` indica uma leitura ausente. Zero é uma medida válida. Para `[-1, 0]`, quantas leituras válidas deveria haver após cada etapa? Compare sua resposta com as duas últimas colunas, que mostram a contagem obtida e a esperada, nessa ordem.

```python
def readings(xs):
    return sum(1 for x in xs if x)


xs = [-1, 0]
for end in range(1, len(xs) + 1):
    part = xs[:end]
    print(part, readings(part), sum(x >= 0 for x in part))
```

```text
[-1] 1 0
[-1, 0] 1 1
```

A condição `if x` aceita `-1` porque ele é diferente de zero e depois ignora `0`. Os erros se compensam. A primeira linha já revela a falha. Tente `[0]` para isolar o segundo erro. Troque `if x` por `if x >= 0` e confira as duas entradas. Em Python, somar comparações conta quantas são verdadeiras.

## 2. Reduza o caso da bateria

A bateria começa vazia. O comando `-1` consome uma unidade se houver carga, `1` acrescenta uma e `0` mantém o nível. Tentar descarregar uma bateria vazia não gera dívida. Alguém somou todos os comandos e aplicou o limite mínimo de zero só no final. Quais comandos você pode apagar sem perder a falha?

```python
from itertools import combinations


def charge(xs):
    level = 0
    for x in xs:
        level = max(0, level + x)
    return level


def reduce_case(xs):
    if max(0, sum(xs)) == charge(xs):
        return []
    for size in range(1, len(xs) + 1):
        for part in combinations(xs, size):
            if max(0, sum(part)) != charge(part):
                return list(part)
    return []


xs = [-1, -1, 1, 1, 0]
for case in (xs, reduce_case(xs)):
    print(case, max(0, sum(case)), charge(case))
```

```text
[-1, -1, 1, 1, 0] 0 2
[-1, 1] 0 1
```

A soma total dá zero. Aplicar o limite a cada passo preserva as duas unidades de carga. A função testa primeiro cada comando sozinho e depois cada par. `combinations` mantém a ordem das posições, mesmo quando estão separadas.

O par `[-1, 1]` basta. A diferença cai de dois para um. Você encontrou uma das menores sequências que falham **removendo valores dessa entrada**. A busca não garante a mesma diferença nem o menor caso entre todas as entradas possíveis. Inverta o par. Por que os dois cálculos agora dão zero?

## 3. Faça uma versão antiga falhar

Em um treino, só `1` prolonga uma sequência de acertos. Tanto `0` quanto `-1` a interrompem. Queremos a maior sequência. Com `[1, 0, 1]`, contar todos os acertos daria dois. O primeiro teste guarda esse caso para detectar uma regressão.

```python
def longest(xs):
    run = best = 0
    for x in xs:
        run = run + 1 if x == 1 else 0
        best = max(best, run)
    return best


assert longest([1, 0, 1]) == 1
assert longest([1, 1, -1]) == 2
assert longest([0, -1]) == 0
print(longest([1, 1, 0, 1]))
```

```text
2
```

Substitua `return best` por `return xs.count(1)`. Rode o programa sem otimização e veja o `AssertionError` já no primeiro teste. Agora tente `return run`. Qual teste detecta que o recorde foi esquecido? O segundo, pois o último comando encerra uma sequência de dois acertos. Restaure `return best` e acrescente um teste em que a melhor sequência termine na última rodada.

Revise as [condições](/pt-br/cours/conditions-python/) e consulte a [documentação do Python sobre assert](https://docs.python.org/3/reference/simple_stmts.html#the-assert-statement).
