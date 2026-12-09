---
title: "Dicionários em Python — criar, ler e modificar um dict"
description: "Aprenda dict em Python com get, items e pop. Crie um estoque, conte ocorrências e organize uma lista de registros com exemplos testados e um exercício."
category: cours
label: "Aula 09 · Dicionários"
minutes: 12
order: 9
published: 2026-12-09
updated: 2026-12-09
related: ["parcourir-dictionnaire-python", "listes-python"]
locale: pt-BR
translationKey: dictionnaires-python
---
Um dicionário Python, ou `dict`, associa chaves a valores. Você encontra uma informação pelo nome em vez de sua posição. Um perfil pode ter as chaves `name` e `score`. Os valores do mesmo dicionário podem ter tipos diferentes.

## Criar um dicionário e ler um valor

As chaves externas delimitam pares separados por vírgulas. Dois-pontos separam cada chave de seu valor.

```python
profile = {"name": "Lina", "score": 14}
assert profile["name"] == "Lina"
assert profile.get("city", "unknown") == "unknown"
assert "city" not in profile
print(profile["score"])
```

O programa mostra `14`. O acesso por colchetes causa `KeyError` se a chave não existir. `get` fornece um valor padrão sem acrescentar a chave ao dicionário. Sem o segundo argumento, esse padrão é `None`. O teste `in` verifica a presença de uma chave.

## Adicionar, substituir e remover

A atribuição a uma chave existente substitui o valor. A atribuição a uma chave nova acrescenta uma entrada.

```python
stock = {"notebook": 4, "pen": 8}
stock["notebook"] = 6
stock["eraser"] = 2
removed = stock.pop("pen")
assert removed == 8
assert stock == {"notebook": 6, "eraser": 2}
print(stock)
```

`pop` remove a chave e retorna seu valor. Um dicionário preserva a ordem de inserção. Substituir o valor não muda a posição da chave. Você pode fornecer um padrão a `pop` para não receber uma exceção quando a chave estiver ausente.

## Percorrer chaves e valores

Um laço direto percorre as chaves do dicionário. `items()` fornece os pares, `keys()` as chaves e `values()` os valores.

```python
stock = {"notebook": 6, "eraser": 2}
for product, quantity in stock.items():
    print(f"{product}: {quantity}")

assert list(stock.keys()) == ["notebook", "eraser"]
assert sum(stock.values()) == 8
```

O resultado mostra `notebook: 6` e depois `eraser: 2`. As visões refletem as alterações do dicionário. Evite adicionar ou remover chaves durante o percurso. Para remover várias entradas, reúna primeiro as chaves em uma lista.

## Contar ocorrências

Um dicionário pode ser um contador por categoria. Cada palavra vira uma chave e sua quantidade aumenta quando ela aparece.

```python
words = ["python", "code", "python", "test", "code", "python"]
counts = {}
for word in words:
    counts[word] = counts.get(word, 0) + 1

assert counts == {"python": 3, "code": 2, "test": 1}
print(counts)
```

`get(word, 0)` fornece zero na primeira ocorrência. A atribuição guarda a nova contagem. Para situações comuns de contagem, `collections.Counter` oferece uma estrutura especializada da biblioteca padrão.

## Organizar vários registros

Uma lista de dicionários atende a várias pessoas com os mesmos campos. Cada dicionário representa um registro separado.

```python
learners = [
    {"name": "Lina", "score": 14},
    {"name": "Sam", "score": 8},
]
passed = [record["name"] for record in learners if record["score"] >= 10]
assert passed == ["Lina"]
print(passed)
```

Duas pessoas podem ter o mesmo nome e continuar como dois registros. Se o nome fosse a chave de um único dicionário, uma nova atribuição ao mesmo nome substituiria a entrada anterior.

## Escolher as chaves e praticar

Uma chave precisa ser hashable. Strings e inteiros servem, assim como uma tupla com todos os elementos hashable. Uma lista não pode ser chave. O dicionário vazio é `{}`, enquanto o conjunto vazio é `set()`.

Crie um estoque com três produtos. Acrescente um produto, aumente uma quantidade e mostre somente os estoques menores que `3`. Teste uma chave ausente e um dicionário vazio. Continue com [percursos de dicionários](/pt-br/tutoriels/parcourir-dictionnaire-python/) e consulte a [documentação de dict](https://docs.python.org/pt-br/3.13/library/stdtypes.html#mapping-types-dict).
