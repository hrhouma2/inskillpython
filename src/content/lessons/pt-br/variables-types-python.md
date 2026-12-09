---
title: "Variáveis e tipos de dados em Python"
description: "Aprenda a criar variáveis em Python e usar str, int, float e bool. Faça cálculos, converta textos em números e pratique com um exercício simples."
category: cours
label: "Aula 02 · Variáveis"
minutes: 7
order: 2
published: 2026-12-09
updated: 2026-12-09
related: [conditions-python, listes-python, input-python]
locale: pt-BR
translationKey: variables-types-python
---
Uma variável é um nome associado a um valor. Ela permite reutilizar esse valor e deixar os cálculos mais claros. Em Python, o sinal `=` faz uma atribuição.

## Criar e ler uma variável

```python
prenom = "Lina"
age = 24
print(prenom)
print(age)
```

O programa mostra `Lina` e depois `24`, um valor por linha. O nome da variável aparece sem aspas. As aspas delimitam uma string, ou cadeia de caracteres.

Escolha nomes que descrevam os dados, como `preco_unitario` e `numero_itens`. Um nome pode conter letras, números e sublinhados, mas não pode começar com um número. Maiúsculas e minúsculas fazem diferença, então `preco` e `Preco` são nomes distintos.

## Reconhecer os tipos mais comuns

`str` representa texto. `int` representa um número inteiro. `float` representa um número de ponto flutuante, escrito com ponto decimal no código. `bool` tem dois valores possíveis, `True` e `False`.

A função `type` permite consultar o tipo de um valor.

```python
produit = "carnet"
quantite = 2
prix = 4.5
disponible = True

print(type(produit).__name__)
print(type(quantite).__name__)
print(type(prix).__name__)
print(type(disponible).__name__)
```

O resultado apresenta, na sequência, `str`, `int`, `float` e `bool`.

## Fazer cálculos com variáveis

```python
quantite = 2
prix_unitaire = 4.5
total = quantite * prix_unitaire

print(f"Total à payer = {total:.2f} euros")
```

O programa mostra `Total à payer = 9.00 euros`. A expressão entre chaves insere o valor no texto. O formato `.2f` mostra duas casas depois do ponto decimal.

Os operadores `+`, `-`, `*` e `/` fazem adição, subtração, multiplicação e divisão. Use parênteses para explicitar a ordem dos cálculos.

## Converter um valor

O texto `"12"` e o número `12` têm tipos diferentes. Dados de um arquivo ou de uma entrada do usuário muitas vezes chegam como texto. Faça a conversão antes de calcular.

```python
quantite_texte = "12"
quantite = int(quantite_texte)
print(quantite + 3)
```

O resultado é `15`. A conversão `int("douze")` causaria `ValueError`, pois o texto não representa um inteiro. A função `float` aceita um ponto decimal, como em `float("4.50")`.

Quando um modelo exige valores decimais exatos, a biblioteca padrão oferece o módulo `decimal`. Os cálculos pequenos desta aula servem para entender os tipos.

## Seu primeiro exercício

Crie as variáveis `minutes_par_jour` com o valor `20` e `nombre_jours` com o valor `7`. Calcule e mostre o total de minutos. Você deve obter `140`.

Consulte a [introdução oficial a números e strings](https://docs.python.org/pt-br/3.13/tutorial/introduction.html) e depois aprenda a [tomar decisões com condições](/pt-br/cours/conditions-python/).
