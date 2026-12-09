---
title: "Projeto Python — analisar notas e exportar um relatório JSON"
description: "Crie um pequeno projeto Python completo. Valide notas, calcule uma média e exporte um relatório JSON com código para baixar, testes e explicações."
category: tutoriels
label: "Tutorial · Projeto guiado"
minutes: 15
order: 13
published: 2026-12-09
updated: 2026-12-09
related: [fonctions-python, python-reference-complete]
locale: pt-BR
translationKey: mini-projet-notes-json-python
---
Este projeto conecta listas, dicionários, condições, funções e arquivos. Você vai construir um relatório a partir de três notas e salvá-lo em JSON. O programa usa somente a biblioteca padrão do Python 3.

## Definir o resultado esperado

As três pessoas têm notas `14`, `8` e `17`. A média esperada é `13`, a menor nota é `8` e a maior é `17`. Duas pessoas atingem o limite de aprovação definido como `10`.

Cada entrada tem um nome em texto e uma nota numérica entre `0` e `20`. O programa informa uma entrada inválida antes de gravar o relatório.

## Preparar e executar o projeto

Baixe o código pelo botão no início da página e extraia o ZIP em uma pasta de trabalho. Abra um terminal nessa pasta. No Windows, execute `py exemple-01.py`. No macOS e Linux, use `python3 exemple-01.py`.

A execução cria ou substitui `resultats.json` na pasta do script. Use uma pasta dedicada para manter o resultado junto do código.

## O programa completo

A função `analyser_notes` valida as entradas e constrói o relatório. O bloco principal fornece os dados, verifica o resultado e grava o JSON.

```python
import json
import math
from pathlib import Path


def analyser_notes(dossiers):
    """Valide les dossiers et calcule un bilan de notes sur vingt."""
    if not dossiers:
        raise ValueError("Ajoutez au moins une note")

    notes = []
    apprenants = []
    for dossier in dossiers:
        if not isinstance(dossier, dict):
            raise ValueError("Chaque dossier doit être un dictionnaire")

        prenom = dossier.get("prenom")
        note = dossier.get("note")
        if not isinstance(prenom, str) or not prenom.strip():
            raise ValueError("Le prénom doit contenir du texte")
        if (
            isinstance(note, bool)
            or not isinstance(note, (int, float))
            or not math.isfinite(note)
            or not 0 <= note <= 20
        ):
            raise ValueError("La note doit être un nombre fini entre 0 et 20")

        notes.append(note)
        apprenants.append({"prenom": prenom.strip(), "note": note})

    return {
        "effectif": len(notes),
        "moyenne": round(sum(notes) / len(notes), 2),
        "minimum": min(notes),
        "maximum": max(notes),
        "reussites": sum(note >= 10 for note in notes),
        "apprenants": apprenants,
    }


if __name__ == "__main__":
    dossiers = [
        {"prenom": "Lina", "note": 14},
        {"prenom": "Sam", "note": 8},
        {"prenom": "Noé", "note": 17},
    ]
    bilan = analyser_notes(dossiers)
    assert bilan["moyenne"] == 13
    assert bilan["effectif"] == 3
    assert bilan["reussites"] == 2
    assert analyser_notes([{"prenom": "Test", "note": 0}])["minimum"] == 0

    for note_invalide in (-1, 21, True, float("nan")):
        try:
            analyser_notes([{"prenom": "Test", "note": note_invalide}])
        except ValueError:
            pass
        else:
            raise AssertionError("Une note invalide a été acceptée")

    chemin = Path(__file__).with_name("resultats.json")
    chemin.write_text(
        json.dumps(bilan, ensure_ascii=False, indent=2, allow_nan=False),
        encoding="utf-8",
    )
    bilan_relu = json.loads(chemin.read_text(encoding="utf-8"))
    assert bilan_relu == bilan
    print(f"Moyenne = {bilan['moyenne']:.2f}")
    print(f"Réussites = {bilan['reussites']}/{bilan['effectif']}")
```

```text
Moyenne = 13.00
Réussites = 2/3
```

## Entender as decisões do programa

A validação vem antes do cálculo para que todas as notas participem de um relatório coerente. Booleanos são tratados explicitamente, pois `bool` pertence à hierarquia dos inteiros em Python. `math.isfinite` descarta valores como `NaN`, que poderiam prejudicar as estatísticas.

O nome é limpo com `strip`. Cada registro continua sendo uma entrada distinta. Assim, duas pessoas podem ter o mesmo nome sem que suas notas sejam combinadas.

A função retorna um dicionário independentemente da gravação do arquivo. Você pode reutilizar o cálculo em outro programa e escolher outro formato de saída. `ensure_ascii=False` mantém os caracteres legíveis no JSON. A leitura final verifica se o que foi salvo corresponde ao relatório.

## Evoluir o projeto

Acrescente uma quarta nota igual a `9`. A média deve passar a `12` e a quantidade de aprovações deve continuar em `2`. Depois tente uma nota `20`, um nome vazio e uma lista vazia para observar as validações.

Você pode ler os registros de um JSON, acrescentar um argumento de linha de comando para escolher a saída e criar testes com `unittest`. O [guia completo de Python](/pt-br/guides/python-reference-complete/) reúne esses conceitos.

A [documentação de json](https://docs.python.org/pt-br/3.13/library/json.html) explica a serialização. A de [statistics](https://docs.python.org/pt-br/3.13/library/statistics.html) apresenta cálculos que você pode acrescentar.
