---
title: "Laço for em Python — três exercícios resolvidos"
description: "Pratique for em Python com três exercícios progressivos. Mostre uma lista, calcule um total e percorra um CSV com dicas e soluções explicadas."
category: exercices
label: "Exercícios · Laço for"
minutes: 20
order: 9
published: 2026-12-09
updated: 2026-12-26
related: [boucles-python, lire-csv-point-virgule-python]
locale: pt-BR
translationKey: boucle-for-python
---
Os exercícios usam a biblioteca padrão do Python 3. Crie um arquivo `.py` e tente cada desafio antes de abrir a solução. Se precisar lembrar a sintaxe, retome a [aula de laços](/pt-br/cours/boucles-python/).

## Exercício 1 — mostrar cada nome

Chegaram quatro inscrições para uma oficina. Imprima um crachá numerado para cada nome preenchido. Pule campos em branco e mantenha os nomes repetidos. Qual é o número de Jo?

`[" Ana ", "  ", "Jo", "Ana"]`

<details><summary>Uma dica</summary>

Use `strip()` antes de decidir se deve incrementar o contador.

</details>

<details><summary>Ver a solução explicada</summary>

```python
prenoms = [" Ana ", "  ", "Jo", "Ana"]
numero = 0
for brut in prenoms:
    prenom = brut.strip()
    if prenom:
        numero += 1
        print(numero, prenom)
```

```text
1 Ana
2 Jo
3 Ana
```

Jo recebe o número 2. O segundo campo só tem espaços. Se Jo recebe o 3, você está contando linhas. Avance o contador ao emitir o crachá. Duas pessoas se chamam Ana.

</details>

## Exercício 2 — calcular um total

O caixa registra as quatro vendas da página inicial. Depois, um cliente recebe um reembolso de 8. Calcule o saldo antes e depois do reembolso. E se o dia não tiver movimentação?

`[12, 8, 15, 5]`

<details><summary>Uma dica</summary>

Crie uma [função](/pt-br/cours/fonctions-python/) que comece em zero a cada chamada. Registre o reembolso com sinal negativo e preserve a lista original.

</details>

<details><summary>Ver a solução explicada</summary>

```python
def solde(mouvements):
    total = 0
    for montant in mouvements:
        total += montant
    return total


ventes = [12, 8, 15, 5]
print(solde(ventes))
print(solde(ventes + [-8]))
assert solde(ventes) == 40
assert solde(ventes + [-8]) == 32
assert solde([]) == 0
assert solde([-8]) == -8
```

```text
40
32
```

O saldo passa por `12 → 20 → 35 → 40 → 32`. Se der −8, veja se o total volta a zero dentro do laço. Se der 48, confira o sinal. A lista vazia e o reembolso isolado têm testes separados.

</details>

## Exercício 3 — contar unidades em um CSV

O caixa mostra duas linhas de venda. A equipe vai separar dois itens ou cinco? Descompacte o ZIP e deixe [ventes.csv](/exemples/ventes.csv) ao lado de `exemple-03.py`. Conte as unidades sem usar o preço.

<details><summary>Uma dica</summary>

Confira o separador no [tutorial de CSV](/pt-br/tutoriels/lire-csv-point-virgule-python/). Converta cada `quantite` em inteiro antes de somar.

</details>

<details><summary>Ver a solução explicada</summary>

```python
import csv
from pathlib import Path


def compter(lignes):
    unites = 0
    for ligne in csv.DictReader(lignes, delimiter=";"):
        unites += int(ligne["quantite"])
    return unites


test = ["produit;quantite", "A;2", "B;3"]
assert compter(test) == 5
assert compter(test + ["C;4"]) == 9
assert compter(test + ["C;0"]) == 5

chemin = Path(__file__).with_name("ventes.csv")
with chemin.open(encoding="utf-8-sig", newline="") as fichier:
    print(compter(fichier))
```

```text
5
```

Dois cadernos e três canetas somam cinco itens. Os testes usam dados separados. A última chamada lê o arquivo real. Você pode alterar sua cópia sem afetar os testes.

</details>

## Confira o que entendeu

Acrescente a linha abaixo no fim do CSV, salve e execute outra vez. O total deve ser 9. Troque 4 por 0. O resultado volta a 5, mesmo com três linhas de venda.

`gomme;4;0.80`

Se ainda aparecer 5 na primeira tentativa, adicione `print(chemin)` logo após definir `chemin` para conferir o caminho. Se ocorrer `KeyError` para `quantite`, verifique o cabeçalho e o separador.
