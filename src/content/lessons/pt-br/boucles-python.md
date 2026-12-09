---
title: "Laços for e while em Python"
description: "Entenda os laços for e while em Python. Percorra listas, use range, calcule um total e confira como uma repetição termina com exemplos explicados."
category: cours
label: "Aula 04 · Laços"
minutes: 8
order: 4
published: 2026-12-09
updated: 2026-12-09
related: [boucle-for-python, listes-python, exercices-python-debutant]
locale: pt-BR
translationKey: boucles-python
---
Um laço repete um bloco de instruções. Em Python, `for` percorre os elementos de um objeto, como uma lista. `while` repete instruções enquanto uma condição é verdadeira.

## Percorrer uma lista com for

```python
prenoms = ["Lina", "Sam", "Noé"]

for prenom in prenoms:
    print(f"Bonjour {prenom}")
```

O Python atribui cada elemento da lista a `prenom`, em sequência. O bloco indentado é executado três vezes. Os resultados são `Bonjour Lina`, `Bonjour Sam` e `Bonjour Noé`, cada um em uma linha.

`prenom` foi escolhido para descrever o dado. Você pode usar outro nome válido. A palavra-chave `in` liga esse nome à coleção percorrida.

## Repetir com range

A função `range` produz uma sequência de inteiros. O limite final não é incluído.

```python
for nombre in range(1, 4):
    print(nombre)
```

O programa mostra `1`, `2` e `3`. Com `range(3)`, os valores seriam `0`, `1` e `2`. O terceiro argumento define o passo, como em `range(0, 10, 2)`, que produz `0`, `2`, `4`, `6` e `8`.

## Calcular um total

Um acumulador guarda um resultado que muda a cada passagem pelo laço. Inicialize-o antes do laço.

```python
ventes = [12, 8, 15, 5]
total = 0

for vente in ventes:
    total += vente

print(total)
assert total == 40
```

O resultado é `40`. `total += vente` acrescenta a venda atual ao total. O `print` depois do laço mostra o resultado final uma única vez. A instrução `assert` verifica aqui o valor esperado.

Para calcular diretamente uma soma, você também pode usar `sum(ventes)`. O acumulador ajuda a entender os passos desse cálculo.

## Repetir enquanto uma condição for verdadeira

```python
compteur = 3

while compteur > 0:
    print(compteur)
    compteur -= 1

print("Départ !")
```

O programa mostra `3`, `2`, `1` e depois `Départ !`. O contador diminui a cada volta até chegar a `0`, tornando a condição falsa.

Ao usar `while`, confira se o programa consegue sair do laço. Se o contador nunca mudar, esta repetição continuará indefinidamente. No terminal, `Ctrl+C` geralmente interrompe o programa.

## Pratique com três desafios

Agora você consegue percorrer valores, contar elementos e calcular um total. Resolva os [exercícios de for com soluções](/pt-br/exercices/boucle-for-python/) para conferir o que entendeu.

A [documentação de for e range](https://docs.python.org/pt-br/3.13/tutorial/controlflow.html#for-statements) traz mais exemplos. A próxima aula apresenta as [listas](/pt-br/cours/listes-python/).
