---
title: "Tuplas em Python — criação, acesso e desempacotamento"
description: "Entenda as tuplas em Python com exemplos testados. Tupla vazia, elemento único, índices, desempacotamento, imutabilidade e retorno de vários valores."
category: cours
label: "Aula 07 · Tuplas"
minutes: 9
order: 7
published: 2026-12-09
updated: 2026-12-09
related: [listes-python, python-reference-complete]
locale: pt-BR
translationKey: tuples-python
---
Uma tupla é uma sequência ordenada cujas posições ficam fixas depois da criação. Ela agrupa valores relacionados, como as dimensões de uma imagem ou o resultado de várias medições.

## Criar uma tupla vazia ou preenchida

```python
vide = ()
dimensions = (1280, 720)
une_valeur = (1280,)

assert isinstance(vide, tuple)
assert len(dimensions) == 2
assert isinstance(une_valeur, tuple)
```

A vírgula é essencial em uma tupla de um único elemento. `(1280)` representa um inteiro entre parênteses, enquanto `(1280,)` representa uma tupla. Você também pode escrever `dimensions = 1280, 720`. Os parênteses costumam deixar o agrupamento mais visível.

## Ler elementos e extrair uma fatia

```python
mesures = (12, 18, 25, 31)

assert mesures[0] == 12
assert mesures[-1] == 31
assert mesures[1:3] == (18, 25)
assert len(mesures) == 4
assert 25 in mesures
```

Os índices começam em zero. Um índice negativo conta a partir do final. Uma fatia exclui seu limite final e produz uma nova tupla. `count` conta ocorrências de um valor e `index` encontra sua primeira posição. `index` causa `ValueError` quando o valor não existe.

## Entender a imutabilidade

Uma atribuição a `mesures[0]` causa `TypeError`. Uma concatenação, como `mesures + (40,)`, cria uma nova tupla. Você pode associar o nome `mesures` a esse novo resultado.

Uma tupla pode conter um objeto mutável.

```python
commande = ("carnet", ["bleu"])
commande[1].append("vert")

assert commande[1] == ["bleu", "vert"]
```

A tupla mantém as mesmas posições, mas o conteúdo da lista mudou. Para ser uma chave de dicionário, uma tupla deve conter somente elementos hashable, isto é, que aceitam uma operação de hash compatível com seu uso como chave. Uma tupla de números serve. Uma tupla com uma lista não serve.

## Desempacotar valores

```python
dimensions = (1280, 720)
largeur, hauteur = dimensions
assert largeur == 1280
assert hauteur == 720

premier, *milieu, dernier = (3, 6, 9, 12)
assert premier == 3
assert milieu == [6, 9]
assert dernier == 12
```

A quantidade de nomes deve corresponder à de elementos, exceto quando um nome precedido de `*` reúne o restante. Esse restante vira uma lista. O desempacotamento também permite trocar duas variáveis com `largeur, hauteur = hauteur, largeur`.

## Retornar vários resultados

```python
def analyser(notes):
    if not notes:
        raise ValueError("Au moins une note est nécessaire")
    return min(notes), max(notes)

minimum, maximum = analyser([13, 8, 17])
assert (minimum, maximum) == (8, 17)
```

A expressão depois de `return` constrói uma tupla. Quem chama a função pode guardar o resultado em um nome ou desempacotá-lo. Quando houver muitos valores, uma classe ou estrutura com campos nomeados pode deixar seus papéis mais claros.

## Converter entre lista e tupla

```python
initial = (2, 4)
modifiable = list(initial)
modifiable.append(6)
final = tuple(modifiable)

assert initial == (2, 4)
assert final == (2, 4, 6)
```

A conversão faz uma cópia rasa da estrutura. Se um elemento for mutável, as referências a ele podem continuar compartilhadas.

## Para praticar

Se estiver em dúvida sobre a estrutura, veja a [comparação entre lista e tupla](/pt-br/tutoriels/liste-ou-tuple-python/).

Escreva uma função que receba dois pontos `(x, y)` e retorne o deslocamento `(dx, dy)`. Com `(1, 4)` e `(5, 9)`, o resultado deve ser `(4, 5)`. Teste também dois pontos iguais.

Consulte a [página do Python Doctor sobre tuplas, em francês](https://python.doctor/page-apprendre-tuples-tuple-python) e a [documentação de tuplas e sequências](https://docs.python.org/pt-br/3.13/tutorial/datastructures.html#tuples-and-sequences).
