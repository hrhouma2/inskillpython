---
title: "Percorrer um dicionário Python com items"
description: "Percorra chaves e valores de um dicionário Python com items. Pratique condições, continue e break em exemplos independentes e entenda quando usar cada forma."
category: tutoriels
label: "Tutorial · Dicionários"
minutes: 7
order: 11
published: 2026-12-09
updated: 2026-12-09
related: [boucles-python, boucle-for-python]
locale: pt-BR
translationKey: parcourir-dictionnaire-python
---
Um dicionário associa uma chave a um valor. Ele serve, por exemplo, para um pequeno estoque em que cada produto tem uma quantidade. `items` permite percorrer as chaves junto com seus valores.

## Ler a chave e o valor

```python
stock = {"carnet": 8, "stylo": 0, "classeur": 3}

for produit, quantite in stock.items():
    print(f"{produit} = {quantite}")
```

O programa mostra `carnet = 8`, `stylo = 0` e `classeur = 3`. A cada volta, o Python fornece um par. `produit` e `quantite` recebem seus dois elementos.

O laço `for produit in stock` percorre as chaves. `stock.values()` percorre somente os valores. Escolha a forma conforme os dados necessários.

## Filtrar durante o percurso

Uma condição permite processar apenas algumas entradas. Este exemplo mostra os produtos disponíveis.

```python
stock = {"carnet": 8, "stylo": 0, "classeur": 3}

for produit, quantite in stock.items():
    if quantite > 0:
        print(produit)
```

A saída contém `carnet` e depois `classeur`. O filtro fica próximo da operação. Se o dicionário estiver vazio, o laço não será executado.

## Pular para a próxima entrada com continue

`continue` encerra a volta atual e inicia a próxima. É útil quando um caso deve ser ignorado no começo de um bloco mais longo.

```python
stock = {"carnet": 8, "stylo": 0, "classeur": 3}
disponibles = []

for produit, quantite in stock.items():
    if quantite == 0:
        continue
    disponibles.append(produit)

print(disponibles)
assert disponibles == ["carnet", "classeur"]
```

Ao encontrar a caneta, o programa passa diretamente à próxima entrada. A inclusão na lista não é executada para esse produto.

## Encerrar a busca com break

`break` encerra imediatamente o laço mais próximo. Ele serve a uma busca que para assim que encontra um resultado.

```python
stock = {"carnet": 8, "stylo": 0, "classeur": 3}
produit_epuise = None

for produit, quantite in stock.items():
    if quantite == 0:
        produit_epuise = produit
        break

print(produit_epuise)
assert produit_epuise == "stylo"
```

A inicialização com `None` representa a ausência de resultado. Se vários produtos estiverem esgotados, o programa retorna o primeiro na ordem de inserção do dicionário.

## Evitar alterações nas chaves durante o percurso

Adicionar ou remover chaves durante o percurso pode causar um erro. Para remover várias entradas, reúna primeiro as chaves em uma lista e faça as exclusões em uma segunda passagem.

A [documentação das técnicas de iteração](https://docs.python.org/pt-br/3.13/tutorial/datastructures.html#looping-techniques) apresenta `items` e `enumerate`. Continue com os [exercícios de for](/pt-br/exercices/boucle-for-python/) para praticar outros dados.
