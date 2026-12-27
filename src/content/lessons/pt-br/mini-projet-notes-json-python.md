---
title: "Projeto Python — analisar notas e exportar um relatório JSON"
description: "Crie um pequeno projeto Python completo. Valide notas, calcule uma média e exporte um relatório JSON com código para baixar, testes e explicações."
category: tutoriels
label: "Tutorial · Projeto guiado"
minutes: 15
order: 13
published: 2026-12-09
updated: 2026-12-26
related: [fonctions-python, python-reference-complete]
locale: pt-BR
translationKey: mini-projet-notes-json-python
---
As notas de três estudantes já saíram quando chega uma quarta prova. Aya tirou `9` de `20`. Antes de executar o programa, tente prever o que vai acontecer com a média, o número de aprovações e a taxa de aprovação. Você só precisa da biblioteca padrão do Python 3.

## Definir o resultado esperado

As três pessoas têm notas `14`, `8` e `17`. A média esperada é `13`, a menor nota é `8` e a maior é `17`. Duas pessoas atingem o limite de aprovação definido como `10`.

Cada entrada tem um nome em texto e uma nota numérica entre `0` e `20`. O programa informa uma entrada inválida antes de gravar o relatório.

## Preparar e executar o projeto

Baixe o código pelo botão no início da página e extraia o ZIP em uma pasta de trabalho. Abra um terminal nessa pasta. No Windows, execute `py exemple-01.py`. No macOS e Linux, use `python3 exemple-01.py`.

Cada execução bem-sucedida cria ou substitui `resultats.json` e `variante.json` na pasta do script. Use uma pasta dedicada e os dados fictícios do exemplo.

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
            or (isinstance(note, float) and not math.isfinite(note))
            or not 0 <= note <= 20
        ):
            raise ValueError("La note doit être un nombre fini entre 0 et 20")

        notes.append(note)
        apprenants.append({"prenom": prenom.strip(), "note": note})

    reussites = sum(note >= 10 for note in notes)
    return {
        "effectif": len(notes),
        "moyenne": round(sum(notes) / len(notes), 2),
        "minimum": min(notes),
        "maximum": max(notes),
        "reussites": reussites,
        "taux_reussite_pct": round(100 * reussites / len(notes), 2),
        "apprenants": apprenants,
    }


def exporter(bilan, fichier):
    chemin = Path(__file__).with_name(fichier)
    chemin.write_text(
        json.dumps(bilan, ensure_ascii=False, indent=2, allow_nan=False),
        encoding="utf-8",
    )
    if json.loads(chemin.read_text(encoding="utf-8")) != bilan:
        raise ValueError(f"JSON != bilan ({fichier})")
    print(f"{fichier} | {bilan['moyenne']:.2f} | "
          f"{bilan['reussites']}/{bilan['effectif']}")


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
    assert bilan["taux_reussite_pct"] == 66.67

    avec_aya = dossiers + [{"prenom": "Aya", "note": 9}]
    variante = analyser_notes(avec_aya)
    assert variante["moyenne"] == 12
    assert variante["effectif"] == 4
    assert variante["reussites"] == 2
    assert len(dossiers) == 3

    for note, reussites in [(0, 0), (9, 0), (10, 1), (20, 1)]:
        essai = analyser_notes([{"prenom": "Test", "note": note}])
        assert essai["reussites"] == reussites

    cas_invalides = [
        [],
        [{"prenom": "  ", "note": 10}],
        [{"prenom": "Test", "note": -1}],
        [{"prenom": "Test", "note": 21}],
        [{"prenom": "Test", "note": True}],
        [{"prenom": "Test", "note": float("nan")}],
    ]
    for cas in cas_invalides:
        try:
            analyser_notes(cas)
        except ValueError:
            pass
        else:
            raise AssertionError(f"Données invalides acceptées : {cas}")

    exporter(bilan, "resultats.json")
    exporter(variante, "variante.json")
```

```text
resultats.json | 13.00 | 2/3
variante.json | 12.00 | 2/4
```

## Entender as decisões do programa

A validação vem antes do cálculo para que todas as notas participem de um relatório coerente. Booleanos são tratados explicitamente, pois `bool` pertence à hierarquia dos inteiros em Python. `math.isfinite` descarta valores como `NaN`, que poderiam prejudicar as estatísticas.

O nome é limpo com `strip`. Cada registro continua sendo uma entrada distinta. Assim, duas pessoas podem ter o mesmo nome sem que suas notas sejam combinadas.

A função retorna um dicionário independentemente da gravação do arquivo. Você pode reutilizar o cálculo em outro programa e escolher outro formato de saída. `ensure_ascii=False` mantém os caracteres legíveis no JSON. A leitura final verifica se o que foi salvo corresponde ao relatório.

## Evoluir o projeto

Abra os dois arquivos lado a lado e procure `apprenants`. Aya só deve aparecer em `variante.json`. A expressão `dossiers + [...]` cria outra lista. Usar `dossiers.append(...)` alteraria a original e faria o teste `len(dossiers) == 3` falhar.

**Duas aprovações nos dois relatórios. E a porcentagem?** As três primeiras notas somam `39`. Com Aya, a média passa a `48 / 4 = 12`. O número de aprovações continua em dois, mas a taxa cai de `2 / 3 ≈ 66,7%` para `2 / 4 = 50%`. A última coluna do terminal mostra a fração de cada turma.

**Sua vez.** Mantenha as três primeiras notas. Em `avec_aya`, troque a nota de Aya de `9` para `10`. Por que o programa para se a nota é válida?

<details><summary>Entenda o erro e confira o novo relatório</summary>

Neste caso, `AssertionError` indica que o teste ainda espera o resultado anterior. A soma agora é `49` e a nota `10` já conta como aprovação. Nos testes de `variante`, altere o valor esperado de `moyenne` para `12.25` e o de `reussites` para `3`. Mantenha `effectif` em `4`. Execute novamente e confira se a última linha mostra `variante.json | 12.25 | 3/4`.

Os testes rodam antes das duas chamadas a `exporter`. Se algum falhar, um arquivo antigo pode continuar no disco. Confira o terminal antes de usar o JSON. Um `ValueError` em `analyser_notes` indica dados inválidos, como um nome só com espaços. Os testes de `cas_invalides` capturam esse erro de propósito.

</details>

Você pode ler os registros de um JSON, acrescentar um argumento de linha de comando para escolher a saída e criar testes com `unittest`. O [guia completo de Python](/pt-br/guides/python-reference-complete/) reúne esses conceitos.

A [documentação de json](https://docs.python.org/pt-br/3.13/library/json.html) explica a serialização. A de [statistics](https://docs.python.org/pt-br/3.13/library/statistics.html) apresenta cálculos que você pode acrescentar.
