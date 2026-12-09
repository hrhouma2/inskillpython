---
title: "Listas em Python e acesso aos elementos"
description: "Crie listas em Python, leia e altere elementos com append, len e fatiamento. Entenda índices, enumerate e como evitar IndexError."
category: cours
label: "Aula 05 · Listas"
minutes: 7
order: 5
published: 2026-12-09
updated: 2026-12-09
related: [fonctions-python, boucle-for-python, dictionnaires-python]
locale: pt-BR
translationKey: listes-python
---
Uma lista reúne vários elementos em uma ordem definida. Você pode ler, acrescentar, modificar ou remover os elementos. As listas são escritas entre colchetes.

## Criar uma lista e ler um elemento

```python
langages = ["Python", "JavaScript", "Rust"]

print(langages[0])
print(langages[-1])
print(len(langages))
```

O resultado é `Python`, depois `Rust` e depois `3`. O primeiro elemento tem índice `0`. O índice `-1` acessa o último. A função `len` retorna a quantidade de elementos.

Nesta lista, os índices positivos válidos são `0`, `1` e `2`. A expressão `langages[3]` causaria `IndexError`, pois não existe um quarto elemento.

## Adicionar e modificar elementos

```python
taches = ["installer Python", "lire la leçon"]
taches.append("écrire un programme")
taches[1] = "pratiquer les listes"

print(taches)
assert len(taches) == 3
```

O método `append` acrescenta um elemento ao final. A atribuição `taches[1] = ...` substitui o segundo elemento. Depois, a lista contém três tarefas.

Escreva `taches.append(...)` em sua própria linha. O método modifica a lista e retorna `None`. Ao escrever `taches = taches.append(...)`, você substituiria a variável por `None`.

## Extrair uma parte da lista

Uma fatia usa um índice inicial e um final separados por dois-pontos. O índice final não é incluído.

```python
notes = [12, 15, 9, 18]
premieres_notes = notes[0:2]

print(premieres_notes)
assert premieres_notes == [12, 15]
```

Use `notes[:2]` para começar do início ou `notes[2:]` para ir até o final. Uma fatia cria uma nova lista. Quando há objetos mutáveis dentro da lista, esses objetos continuam compartilhados entre as duas estruturas.

## Percorrer com uma numeração

A função `enumerate` fornece um contador junto com cada elemento.

```python
etapes = ["Comprendre", "Essayer", "Construire"]

for numero, etape in enumerate(etapes, start=1):
    print(f"{numero}. {etape}")
```

O programa mostra as três etapas numeradas de `1` a `3`. Assim, você não precisa administrar um contador manualmente.

## Experimente por conta própria

Crie uma lista com três nomes. Adicione um quarto usando `append` e depois mostre apenas os dois primeiros. Use `len` para conferir que a lista completa ainda tem quatro elementos.

A [documentação de estruturas de dados](https://docs.python.org/pt-br/3.13/tutorial/datastructures.html) apresenta os métodos das listas. Agora você pode agrupar operações em [funções Python](/pt-br/cours/fonctions-python/).
