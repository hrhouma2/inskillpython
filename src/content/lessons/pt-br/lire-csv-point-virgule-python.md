---
title: "Ler um CSV separado por ponto e vírgula em Python"
description: "Leia um CSV separado por ponto e vírgula com csv.DictReader. Baixe os dados de exemplo, converta os valores e calcule um total sem dependências externas."
category: tutoriels
label: "Tutorial · Arquivos CSV"
minutes: 9
order: 7
published: 2026-12-09
updated: 2026-12-09
related: [boucle-for-python, fonctions-python]
locale: pt-BR
translationKey: lire-csv-point-virgule-python
---
Você abriu um CSV e todos os valores ficaram na mesma coluna? Talvez o arquivo use ponto e vírgula enquanto o leitor espera vírgulas. O módulo `csv` da biblioteca padrão permite escolher esse separador.

## Preparar os dados

[Baixe o arquivo ventes.csv](/exemples/ventes.csv) e coloque-o junto do programa. Ele contém um cabeçalho e duas linhas de vendas.

```text
produit;quantite;prix_unitaire
carnet;2;4.50
stylo;3;1.20
```

Cada linha tem três campos. Os preços usam ponto decimal. A primeira venda vale `9.00` euros e a segunda `3.60`, somando `12.60` euros.

## Ler o arquivo com DictReader

Use `delimiter=";"` para definir o separador. `DictReader` usa a primeira linha como nomes de colunas. Cada linha seguinte vira um dicionário.

```python file
import csv
from pathlib import Path

chemin = Path(__file__).with_name("ventes.csv")

with chemin.open(encoding="utf-8-sig", newline="") as fichier:
    lecteur = csv.DictReader(fichier, delimiter=";")
    for ligne in lecteur:
        print(ligne["produit"], ligne["quantite"])
```

O programa mostra `carnet 2` e depois `stylo 3`. O caminho é construído a partir do arquivo Python para encontrar o CSV na mesma pasta. Salve o programa em um arquivo `.py` e execute-o no terminal.

A codificação `utf-8-sig` aceita a marca BOM presente em alguns arquivos UTF-8. A opção `newline=""` deixa o módulo `csv` administrar as quebras de linha. Se o arquivo usa outra codificação, escolha a que realmente corresponde aos dados.

## Converter números e calcular

Os campos lidos por `DictReader` são strings. Converta a quantidade e o preço antes de multiplicar. Este exemplo independente usa um arquivo em memória para ser executado diretamente.

```python
import csv
from decimal import Decimal
from io import StringIO

donnees = "produit;quantite;prix_unitaire\ncarnet;2;4.50\nstylo;3;1.20\n"
fichier = StringIO(donnees)
total = Decimal("0")

for ligne in csv.DictReader(fichier, delimiter=";"):
    quantite = int(ligne["quantite"])
    prix = Decimal(ligne["prix_unitaire"])
    total += quantite * prix

print(f"Total = {total:.2f} euros")
assert total == Decimal("12.60")
```

O resultado é `Total = 12.60 euros`. O tipo `Decimal` mantém aqui uma representação decimal exata dos valores.

## Resolver erros comuns

Um `KeyError` em `produit` indica que essa chave não existe. Inspecione os cabeçalhos com `print(lecteur.fieldnames)`. Confira o separador, a grafia, os espaços e a codificação.

`FileNotFoundError` indica um caminho que não corresponde a um arquivo acessível. Confira se `ventes.csv` está junto do script quando usar o exemplo com `Path(__file__)`.

Se o preço estiver escrito como `4,50`, `Decimal` não fará a conversão diretamente. Quando você conhece a convenção do formato, pode trocar a vírgula decimal por ponto antes de converter. Valide também campos ausentes ou inválidos se os arquivos vierem de fontes variáveis.

## Reutilizar a leitura

Adapte os nomes das colunas e substitua o arquivo pelo seu. Comece com duas linhas cujo total você consegue calcular à mão.

A [documentação de csv](https://docs.python.org/pt-br/3.13/library/csv.html) explica as opções de leitura. Os [exercícios de for](/pt-br/exercices/boucle-for-python/) retomam os mesmos dados.
