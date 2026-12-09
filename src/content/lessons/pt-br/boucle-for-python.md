---
title: "Laço for em Python — três exercícios resolvidos"
description: "Pratique for em Python com três exercícios progressivos. Mostre uma lista, calcule um total e percorra um CSV com dicas e soluções explicadas."
category: exercices
label: "Exercícios · Laço for"
minutes: 15
order: 9
published: 2026-12-09
updated: 2026-12-09
related: [boucles-python, lire-csv-point-virgule-python]
locale: pt-BR
translationKey: boucle-for-python
---
Os exercícios usam a biblioteca padrão do Python 3. Crie um arquivo `.py` e tente cada desafio antes de abrir a solução. Se precisar lembrar a sintaxe, retome a [aula de laços](/pt-br/cours/boucles-python/).

## Exercício 1 — mostrar cada nome

Você tem a lista `["Lina", "Sam", "Noé"]`. Mostre um nome por linha, na mesma ordem. A saída deve ter três linhas.

<details><summary>Uma dica</summary>

Escreva um laço que comece com `for prenom in prenoms`. O bloco indentado contém a instrução de saída.

</details>

<details><summary>Ver a solução explicada</summary>

```python
prenoms = ["Lina", "Sam", "Noé"]

for prenom in prenoms:
    print(prenom)
```

A cada passagem, `prenom` recebe o próximo elemento. O `print` fica dentro do bloco para ser executado três vezes.

</details>

## Exercício 2 — calcular um total

A lista `ventes = [12, 8, 15, 5]` contém quatro valores inteiros. Calcule a soma com um laço e mostre o resultado uma única vez. Você deve obter `40`.

<details><summary>Uma dica</summary>

Crie `total = 0` antes do laço. Some a venda atual em cada passagem. Coloque a saída depois do laço.

</details>

<details><summary>Ver a solução explicada</summary>

```python
ventes = [12, 8, 15, 5]
total = 0

for vente in ventes:
    total += vente

print(total)
assert total == 40
```

O total passa por `12`, `20`, `35` e `40`. Se `total = 0` ficar dentro do laço, o acumulador recomeçará do zero a cada volta e guardará apenas a última venda.

Experimente uma lista vazia. O total deve continuar igual a `0`.

</details>

## Exercício 3 — contar unidades em um CSV

O arquivo de vendas tem dois cadernos e três canetas. Percorra as linhas para contar as unidades vendidas. O resultado deve ser `5`.

A solução usa um arquivo em memória para funcionar de forma independente. Você também pode [baixar o CSV](/exemples/ventes.csv) e usar o [tutorial de leitura de arquivos](/pt-br/tutoriels/lire-csv-point-virgule-python/).

<details><summary>Uma dica</summary>

Use `csv.DictReader` com `delimiter=";"`. Converta `quantite` com `int` antes de somar ao contador.

</details>

<details><summary>Ver a solução explicada</summary>

```python
import csv
from io import StringIO

donnees = "produit;quantite;prix_unitaire\ncarnet;2;4.50\nstylo;3;1.20\n"
lecteur = csv.DictReader(StringIO(donnees), delimiter=";")
unites = 0

for ligne in lecteur:
    unites += int(ligne["quantite"])

print(unites)
assert unites == 5
```

Cada linha vira um dicionário. O campo `quantite` é texto, por isso precisa da conversão. O programa conta as unidades vendidas. Há duas linhas de dados representando cinco unidades.

</details>

## Confira o que entendeu

Adicione ao CSV uma terceira linha com quantidade `4`. O resultado deve passar a `9`. Troque essa quantidade por `0` e confira novamente.

Para avançar, escreva uma [função](/pt-br/cours/fonctions-python/) que receba uma lista de quantidades e retorne a soma. Teste uma lista vazia e uma lista com um único valor.
