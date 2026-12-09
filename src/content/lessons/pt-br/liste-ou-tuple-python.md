---
title: "Lista ou tupla em Python — qual estrutura escolher?"
description: "Compare list e tuple em Python com exemplos práticos. Entenda alteração, desempacotamento, cópia rasa e chaves de dicionários para escolher a estrutura."
category: tutoriels
label: "Tutorial · Escolha de coleções"
minutes: 9
order: 12
published: 2026-12-09
updated: 2026-12-09
related: [tuples-python, listes-python]
locale: pt-BR
translationKey: liste-ou-tuple-python
---
Escolha uma **lista** quando precisar adicionar, remover ou substituir elementos. Escolha uma **tupla** para agrupar valores cujas posições devem ficar fixas, como coordenadas ou os resultados de uma medição.

As duas preservam a ordem, aceitam repetições e permitem acesso por índice. A diferença importa quando o programa modifica os dados ou usa a estrutura como chave de dicionário.

## Comparar as operações

| Necessidade | Lista | Tupla |
| --- | --- | --- |
| Criar uma coleção | `[3, 8]` | `(3, 8)` |
| Ler o primeiro elemento | `valeurs[0]` | `valeurs[0]` |
| Substituir um elemento | `valeurs[0] = 5` | Criar uma nova tupla |
| Adicionar ao final | `valeurs.append(5)` | Construir uma nova tupla |
| Desempacotar valores | `x, y = valeurs` | `x, y = valeurs` |
| Ser chave de dicionário | Uma lista não pode | Pode, se todos os elementos forem hashable |

Imutabilidade se refere às posições da tupla. Os objetos que ela contém podem ter seu próprio comportamento de alteração.

## Lista para uma coleção que muda

Uma lista serve para acompanhar aulas que ainda faltam. Você acrescenta uma aula e remove a que acabou de concluir.

```python
a_etudier = ["variables", "boucles"]
a_etudier.append("fonctions")
terminee = a_etudier.pop(0)

assert terminee == "variables"
assert a_etudier == ["boucles", "fonctions"]
```

`append` modifica a lista. `pop` também modifica a lista e retorna o elemento removido. Faça uma cópia antes dessas operações se precisar manter a versão inicial.

## Tupla para valores agrupados

Uma posição tem dois componentes relacionados. O desempacotamento torna seus papéis visíveis.

```python
def deplacer(position, decalage):
    x, y = position
    dx, dy = decalage
    return x + dx, y + dy

depart = (3, 8)
arrivee = deplacer(depart, (2, -1))

assert arrivee == (5, 7)
assert depart == (3, 8)
```

A função retorna uma nova tupla. `depart` mantém seus valores. Se houver muitos componentes para nomear, uma estrutura como `dataclass` pode tornar o modelo mais claro.

## Imutabilidade e objetos internos

Uma tupla pode conter uma lista. Essa lista continua aceitando alterações.

```python
profil = ("Lina", ["variables"])
profil[1].append("boucles")

assert profil == ("Lina", ["variables", "boucles"])
```

A tupla ainda referencia os mesmos objetos, mas o conteúdo da lista mudou. Isso também explica por que uma tupla contendo uma lista não pode ser chave de dicionário.

## Usar um par como chave

Uma chave precisa ser hashable. Um par de inteiros pode representar uma célula de uma grade.

```python
cases = {(2, 4): "départ", (5, 7): "arrivée"}
assert cases[(2, 4)] == "départ"

cle = ("cours", ["python"])
try:
    hash(cle)
except TypeError:
    print("La clé contient un élément non hachable")
```

Para essa tarefa, a compatibilidade dos elementos com hash importa tanto quanto a escolha do contêiner.

## Conversão e cópia rasa

`tuple(liste)` constrói uma tupla com os elementos da lista. `list(tuple_existant)` constrói uma lista. Os próprios elementos podem continuar compartilhados.

```python
liste = [[1, 2], [3, 4]]
tuple_converti = tuple(liste)
liste[0].append(5)

assert tuple_converti[0] == [1, 2, 5]
assert tuple_converti[0] is liste[0]
```

Converter o contêiner não cria automaticamente cópias independentes de todos os objetos internos. Use cópia profunda quando o modelo exigir essa independência e os objetos oferecerem suporte.

## Escolher para seu programa

Para uma lista de compras, uma fila de tarefas ou valores que serão acrescentados, comece com uma lista. Para coordenadas, dimensões ou vários resultados retornados juntos, uma tupla costuma ser adequada.

Baseie a escolha nas operações e no significado dos dados. Se desempenho se tornar uma restrição medida, teste o programa com dados reais antes de mudar a representação.

A [documentação de sequências](https://docs.python.org/pt-br/3.13/library/stdtypes.html#sequence-types-list-tuple-range) descreve as operações comuns. As aulas de [listas](/pt-br/cours/listes-python/) e [tuplas](/pt-br/cours/tuples-python/) permitem praticar cada estrutura.
