---
title: "Condições em Python com if, elif e else"
description: "Use if, elif e else para tomar decisões em Python. Entenda comparações, valores booleanos, combinação de condições e testes nos limites com exemplos."
category: cours
label: "Aula 03 · Condições"
minutes: 7
order: 3
published: 2026-12-09
updated: 2026-12-09
related: [boucles-python, indentation-python]
locale: pt-BR
translationKey: conditions-python
---
Uma condição permite executar parte do programa quando uma expressão é verdadeira. Você pode conferir uma nota, verificar uma quantidade ou mostrar uma mensagem adequada à situação.

## Escrever uma condição com if

```python
score = 75

if score >= 50:
    print("Exercice réussi")
```

A comparação `score >= 50` tem o valor `True`, então o Python executa o `print`. Os dois-pontos encerram a linha da condição. Os quatro espaços antes de `print` indicam que a instrução pertence ao bloco.

As comparações comuns são `==` para igualdade, `!=` para diferença, `<` e `>` para menor e maior, e `<=` e `>=` para incluir a igualdade. O sinal `=` atribui um valor.

## Acrescentar outro caso com else

```python
stock = 0

if stock > 0:
    print("Produit disponible")
else:
    print("Produit épuisé")
```

O resultado é `Produit épuisé`, que indica produto esgotado. Apenas um dos blocos é executado. O `else` fica no mesmo nível de indentação do `if`.

## Testar várias possibilidades com elif

O Python verifica as condições na ordem e para no primeiro caso verdadeiro.

```python
temperature = 18

if temperature < 10:
    print("Prenez un manteau")
elif temperature < 20:
    print("Prenez une veste")
else:
    print("Une tenue légère suffit")
```

O programa mostra `Prenez une veste`. A segunda condição só é avaliada depois que a primeira falha. Nesse ponto, a temperatura já é maior ou igual a `10`.

A ordem importa. Uma condição muito geral no começo pode impedir que um caso mais específico seja alcançado depois.

## Combinar condições

Use `and` quando duas condições precisam ser verdadeiras ao mesmo tempo. Use `or` quando basta uma delas ser verdadeira. O operador `not` inverte o valor booleano.

```python
age = 22
inscription_validee = True

if age >= 18 and inscription_validee:
    print("Accès autorisé")
```

O programa mostra `Accès autorisé`. Você também pode escrever `if inscription_validee` para testar diretamente um booleano.

## Testar os limites

Experimente um valor logo abaixo do limite, o limite exato e um valor logo acima. Para `score >= 50`, teste `49`, `50` e `51`. Isso ajuda a descobrir erros na comparação.

Escreva um programa que mostre `Livraison offerte` para uma compra de `50` ou mais e `Frais de livraison` nos outros casos.

A [documentação das instruções if](https://docs.python.org/pt-br/3.13/tutorial/controlflow.html#if-statements) explica o funcionamento. Para repetir um bloco, continue com os [laços em Python](/pt-br/cours/boucles-python/).
