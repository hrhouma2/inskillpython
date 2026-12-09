---
title: "15 exercícios de Python para iniciantes com dicas e soluções"
description: "Pratique Python com 15 exercícios resolvidos para iniciantes. Cálculos, condições, strings, laços, listas, dicionários, funções e JSON com resultados testados."
category: exercices
label: "Oficina · Fundamentos"
minutes: 50
order: 22
published: 2026-12-09
updated: 2026-12-09
related: ["boucle-for-python", "mini-projet-notes-json-python"]
locale: pt-BR
translationKey: exercices-python-debutant
---
Estes 15 exercícios Python avançam de cálculos simples para listas, dicionários e funções. Tente cada problema antes de abrir a solução. Os programas são independentes e usam apenas a biblioteca padrão. Você pode baixar todos os arquivos pelo botão no início da página.

## Antes de começar

Você precisa saber [executar um arquivo Python](/pt-br/cours/installer-python/) e reconhecer uma [variável](/pt-br/cours/variables-types-python/). Os primeiros exercícios usam condições. Os seguintes pedem [laços](/pt-br/cours/boucles-python/), [listas](/pt-br/cours/listes-python/) e [funções](/pt-br/cours/fonctions-python/). Volte à aula correspondente quando encontrar um conceito novo.

Anote o resultado esperado antes de executar. Depois de acertar, mude um valor e teste um caso limite. As asserções das soluções deixam as hipóteses visíveis.

## Exercício 1 — Calcular uma duração

Calcule o total para 20 minutos por dia durante 7 dias.

<details><summary>Uma dica</summary>

Multiplique o tempo diário pela quantidade de dias.

</details>

<details><summary>Ver a solução explicada</summary>

```python
minutes = 20 * 7
assert minutes == 140
print(minutes)
```

```text
140
```

O resultado continua numérico até a exibição. Depois experimente 15 minutos durante 4 dias.

</details>

## Exercício 2 — Converter uma temperatura

Converta 25 graus Celsius para Fahrenheit com C × 9 / 5 + 32.

<details><summary>Uma dica</summary>

Guarde o cálculo em uma variável e formate apenas a saída.

</details>

<details><summary>Ver a solução explicada</summary>

```python
celsius = 25
fahrenheit = celsius * 9 / 5 + 32
assert fahrenheit == 77
print(f"{fahrenheit:.1f}")
```

```text
77.0
```

Teste também zero grau Celsius, que deve produzir 32 graus Fahrenheit.

</details>

## Exercício 3 — Reconhecer um número par

Escreva uma função que retorne True para inteiros pares, incluindo zero e inteiros negativos.

<details><summary>Uma dica</summary>

Use o resto da divisão por 2.

</details>

<details><summary>Ver a solução explicada</summary>

```python
def is_even(number):
    return number % 2 == 0

assert is_even(0)
assert is_even(-4)
assert not is_even(7)
print(is_even(12))
```

```text
True
```

A função retorna um booleano que pode ser reutilizado em uma condição.

</details>

## Exercício 4 — Encontrar o maior valor

Encontre o maior valor entre 8, 3 e 12 usando condições.

<details><summary>Uma dica</summary>

Guarde o melhor candidato e compare os próximos valores.

</details>

<details><summary>Ver a solução explicada</summary>

```python
values = [8, 3, 12]
largest = values[0]
for value in values[1:]:
    if value > largest:
        largest = value
assert largest == 12
print(largest)
```

```text
12
```

A inicialização pressupõe uma lista não vazia. Para calcular diretamente, você também pode usar max.

</details>

## Exercício 5 — Contar vogais

Conte as letras a, e, i, o e u em Programming, sem diferenciar maiúsculas.

<details><summary>Uma dica</summary>

Converta para minúsculas e teste se a letra pertence ao grupo.

</details>

<details><summary>Ver a solução explicada</summary>

```python
text = "Programming"
count = 0
for letter in text.lower():
    if letter in "aeiou":
        count += 1
assert count == 3
print(count)
```

```text
3
```

A definição está limitada às cinco letras indicadas. Para outro alfabeto, altere a regra.

</details>

## Exercício 6 — Verificar um palíndromo

Confira se Kayak pode ser lido nos dois sentidos, ignorando maiúsculas e espaços nas extremidades.

<details><summary>Uma dica</summary>

Compare o texto normalizado à sua fatia invertida.

</details>

<details><summary>Ver a solução explicada</summary>

```python
def is_palindrome(text):
    normalized = text.strip().casefold()
    return normalized == normalized[::-1]

assert is_palindrome(" Kayak ")
assert not is_palindrome("Python")
print(is_palindrome("Kayak"))
```

```text
True
```

A regra mantém espaços internos e pontuação. Defina outra normalização se quiser comparar frases.

</details>

## Exercício 7 — Somar valores positivos

Some somente os valores estritamente positivos de [3, -2, 0, 5].

<details><summary>Uma dica</summary>

Inicialize um total e acrescente apenas os valores positivos.

</details>

<details><summary>Ver a solução explicada</summary>

```python
values = [3, -2, 0, 5]
total = 0
for value in values:
    if value > 0:
        total += value
assert total == 8
print(total)
```

```text
8
```

Com uma lista vazia ou somente valores negativos, o total deve permanecer zero.

</details>

## Exercício 8 — Filtrar números pares

Crie outra lista com os números pares de [1, 2, 3, 4, 5, 6].

<details><summary>Uma dica</summary>

Uma compreensão pode combinar percurso e condição.

</details>

<details><summary>Ver a solução explicada</summary>

```python
values = [1, 2, 3, 4, 5, 6]
even = [value for value in values if value % 2 == 0]
assert even == [2, 4, 6]
assert len(values) == 6
print(even)
```

```text
[2, 4, 6]
```

A lista original continua igual. Experimente o mesmo processamento com uma lista vazia.

</details>

## Exercício 9 — Remover repetições mantendo a ordem

Remova repetições de [3, 1, 3, 2, 1], preservando a primeira ocorrência.

<details><summary>Uma dica</summary>

Chaves de dicionário são únicas e mantêm a ordem de inserção.

</details>

<details><summary>Ver a solução explicada</summary>

```python
values = [3, 1, 3, 2, 1]
unique = list(dict.fromkeys(values))
assert unique == [3, 1, 2]
print(unique)
```

```text
[3, 1, 2]
```

A solução exige elementos hashable. Uma lista dentro da lista exigiria outro método.

</details>

## Exercício 10 — Contar palavras

Conte as palavras separadas por espaços em Python rend les idées concrètes.

<details><summary>Uma dica</summary>

split sem argumento reúne espaços consecutivos.

</details>

<details><summary>Ver a solução explicada</summary>

```python
text = "Python rend les idées concrètes"
words = text.split()
assert len(words) == 5
assert "   ".split() == []
print(len(words))
```

```text
5
```

Aqui contamos grupos separados por espaços, sem análise linguística da pontuação.

</details>

## Exercício 11 — Contar cada palavra

Crie um dicionário de contagem para code test code python test code.

<details><summary>Uma dica</summary>

Use get com zero como padrão antes de incrementar.

</details>

<details><summary>Ver a solução explicada</summary>

```python
counts = {}
for word in "code test code python test code".split():
    counts[word] = counts.get(word, 0) + 1
assert counts == {"code": 3, "test": 2, "python": 1}
print(counts)
```

```text
{'code': 3, 'test': 2, 'python': 1}
```

A ordem mostrada corresponde à primeira aparição de cada chave. Experimente uma string vazia.

</details>

## Exercício 12 — Calcular uma média

Escreva uma função que calcule a média e recuse uma lista vazia.

<details><summary>Uma dica</summary>

Confira o caso vazio antes de dividir a soma pela quantidade de valores.

</details>

<details><summary>Ver a solução explicada</summary>

```python
def average(values):
    if not values:
        raise ValueError("At least one value is required")
    return sum(values) / len(values)

assert average([10, 14, 18]) == 14
assert average([7]) == 7
try:
    average([])
except ValueError:
    pass
else:
    raise AssertionError("An empty list was accepted")
print(average([10, 14, 18]))
```

```text
14.0
```

A exceção torna o caso vazio explícito. Inventar um zero mudaria o significado dos dados.

</details>

## Exercício 13 — Retornar mínimo e máximo

Retorne os extremos de [8, 3, 12] juntos e desempacote o resultado.

<details><summary>Uma dica</summary>

Uma função pode retornar uma tupla com dois valores.

</details>

<details><summary>Ver a solução explicada</summary>

```python
def extremes(values):
    if not values:
        raise ValueError("At least one value is required")
    return min(values), max(values)

low, high = extremes([8, 3, 12])
assert (low, high) == (3, 12)
print(low, high)
```

```text
3 12
```

Os dois nomes correspondem às duas posições da tupla. Teste também uma lista com um único valor.

</details>

## Exercício 14 — Filtrar registros

A partir de três registros de notas, mostre os nomes de quem atingiu 10.

<details><summary>Uma dica</summary>

Percorra os dicionários e teste o campo score.

</details>

<details><summary>Ver a solução explicada</summary>

```python
records = [
    {"name": "Lina", "score": 14},
    {"name": "Sam", "score": 8},
    {"name": "Noe", "score": 10},
]
passed = [row["name"] for row in records if row["score"] >= 10]
assert passed == ["Lina", "Noe"]
print(passed)
```

```text
['Lina', 'Noe']
```

A comparação inclui o limite 10. Uma lista de registros preserva pessoas com o mesmo nome.

</details>

## Exercício 15 — Trocar dados com JSON

Converta um relatório com um nome árabe e uma lista de notas para JSON e leia-o novamente.

<details><summary>Uma dica</summary>

Use json.dumps e json.loads, mantendo os caracteres Unicode legíveis.

</details>

<details><summary>Ver a solução explicada</summary>

```python
import json

report = {"name": "لينا", "scores": [14, 17]}
text = json.dumps(report, ensure_ascii=False)
restored = json.loads(text)
assert restored == report
assert "لينا" in text
print(restored["name"])
```

```text
لينا
```

Este programa trabalha em memória. O projeto guiado mostra depois como gravar em arquivo.

</details>

## Seu próximo programa

Escolha três exercícios e reúna seus processamentos em funções. Escreva um programa pequeno que leia registros, calcule um relatório e guarde os resultados. O [projeto de notas e JSON](/pt-br/tutoriels/mini-projet-notes-json-python/) orienta essa construção. Para praticar a lógica dos laços, experimente os [40 padrões resolvidos](/pt-br/exercices/motifs-python/).
