---
title: "Funções em Python com def e return"
description: "Escreva suas primeiras funções Python com def, parâmetros e return. Entenda a diferença entre mostrar e retornar um resultado e teste seus cálculos."
category: cours
label: "Aula 06 · Funções"
minutes: 8
order: 6
published: 2026-12-09
updated: 2026-12-09
related: [lire-csv-point-virgule-python, boucle-for-python]
locale: pt-BR
translationKey: fonctions-python
---
Uma função reúne instruções sob um nome. Você pode chamá-la várias vezes com valores diferentes. Isso deixa o programa mais fácil de ler e evita repetir o mesmo processamento.

## Definir e chamar uma função

```python
def saluer(prenom):
    return f"Bonjour {prenom} !"

message = saluer("Lina")
print(message)
```

A palavra-chave `def` inicia a definição. O nome `saluer` descreve a ação. O parâmetro `prenom` recebe o valor passado na chamada. `return` devolve o resultado ao ponto em que a função foi chamada.

A definição, sozinha, não executa o corpo. A chamada `saluer("Lina")` inicia a execução. O programa mostra `Bonjour Lina !`.

## Diferenciar print de return

`print` mostra um valor. `return` entrega um valor ao restante do programa e encerra a chamada da função. Para reutilizar um cálculo, retorne o resultado.

```python
def calculer_total(quantite, prix_unitaire):
    return quantite * prix_unitaire

total = calculer_total(3, 4)
total_avec_livraison = total + 5

print(total_avec_livraison)
assert total_avec_livraison == 17
```

Se a função apenas mostrasse o cálculo com `print`, ela retornaria implicitamente `None`. A adição seguinte falharia.

## Escolher parâmetros claros

Você pode passar argumentos pelo nome. Isso facilita a leitura quando vários valores são parecidos.

```python
def prix_remise(prix, taux=0.10):
    return prix * (1 - taux)

print(prix_remise(prix=100))
print(prix_remise(prix=100, taux=0.20))
```

O resultado contém `90.0` e depois `80.0`. O parâmetro `taux` tem um valor padrão. A chamada pode usar esse valor ou informar outro. Neste exemplo, a taxa é um número entre `0` e `1`.

## Testar uma função

Exemplos de entrada e saída ajudam a conferir o comportamento. Lembre de uma entrada vazia e de um valor limite.

```python
def compter_reussites(notes):
    total = 0
    for note in notes:
        if note >= 10:
            total += 1
    return total

assert compter_reussites([8, 10, 15]) == 2
assert compter_reussites([]) == 0
print("Les deux vérifications passent")
```

O contador é criado dentro da função. Cada chamada começa com um novo total. A função pressupõe uma lista de números que podem ser comparados com `10`.

## Crie seu próximo programa

Você já conhece variáveis, condições, laços, listas e funções. Crie uma função que receba uma lista de vendas e retorne a soma. Confira o resultado com `[12, 8, 15, 5]` e depois com uma lista vazia.

A [documentação de funções](https://docs.python.org/pt-br/3.13/tutorial/controlflow.html#defining-functions) explica os parâmetros em mais detalhes. Para trabalhar com dados reais, continue com a [leitura de CSV](/pt-br/tutoriels/lire-csv-point-virgule-python/).
