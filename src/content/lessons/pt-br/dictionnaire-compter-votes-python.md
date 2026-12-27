---
title: "Dicionário em Python — contar votos e tratar empates"
description: "Acompanhe cinco votos válidos em um dicionário Python. Descubra por que três somem, corrija a contagem com dict.get e teste empates e votos em branco."
category: tutoriels
label: "Tutorial · Apuração de votos"
minutes: 14
order: 25
published: 2026-12-26
updated: 2026-12-26
related: [dictionnaires-python, parcourir-dictionnaire-python]
locale: pt-BR
translationKey: dictionnaire-compter-votes-python
---
O clube está escolhendo a cor das camisetas. Chegam seis respostas e o primeiro programa anuncia um empate com um voto para cada cor. Mas você se lembra de ter lido Blue na primeira e na última cédula. Para onde foram os outros votos?

## Defina quais votos entram na contagem

Cada texto da lista representa uma cédula diferente. Duas pessoas podem escolher a mesma cor, então mantenha as repetições. Ignore respostas vazias ou formadas apenas por espaços em branco.

No [dicionário Python](/pt-br/cours/dictionnaires-python/), a chave identifica a cor e o valor registra os votos. `strip()` remove espaços nas pontas. `casefold()` permite comparar textos sem distinguir maiúsculas de minúsculas. Assim, `" blue "` e `"Blue"` compartilham a chave `"blue"`. Como a resposta é livre e o programa não traduz nomes, `"Blue"` e `"Bleu"` continuam separados.

Os três scripts do ZIP funcionam de forma independente. Conte os votos válidos à mão antes de executar o primeiro.

## Encontre os três votos perdidos

```python
votes = ["Blue", "Red", " blue ", "", "RED", "Blue"]
scores = {}

for vote in votes:
    cle = vote.strip().casefold()
    if not cle:
        continue
    scores[cle] = 1

print(scores)
print(sum(scores.values()))
```

```text
{'blue': 1, 'red': 1}
2
```

O programa termina sem erro. Na terceira cédula, `scores[cle] = 1` troca o 1 de `blue` por outro 1. O mesmo acontece na quinta e na sexta cédulas. O resultado mostra quais cores apareceram, mas perde a frequência de cada uma.

`len(scores)` conta cores distintas. Já `sum(scores.values())` deveria corresponder à quantidade de votos válidos, cinco neste caso. Se cada participante escolhesse uma cor diferente, a falha passaria despercebida.

## Leia a contagem anterior antes de somar um

```python
votes = ["Blue", "Red", " blue ", "", "RED", "Blue"]
scores = {}

for ligne, vote in enumerate(votes, start=1):
    cle = vote.strip().casefold()
    if not cle:
        continue
    avant = scores.get(cle, 0)
    scores[cle] = scores.get(cle, 0) + 1
    print(ligne, cle, avant, "->", scores[cle])

print(scores)
assert scores == {"blue": 3, "red": 2}
assert sum(scores.values()) == 5
```

```text
1 blue 0 -> 1
2 red 0 -> 1
3 blue 1 -> 2
5 red 1 -> 2
6 blue 2 -> 3
{'blue': 3, 'red': 2}
```

A linha `3 blue 1 -> 2` mostra que a terceira cédula levou o azul de um voto para dois. `enumerate` mantém a numeração original. O número 4 não aparece porque `continue` pula o voto em branco.

Quando a cor é nova, `scores.get(cle, 0)` devolve zero sem criar a chave. O Python avalia o lado direito, soma um e grava o resultado. A variável `avant` guarda o valor anterior para mostrar a mudança. Você também pode escrever `scores[cle] = avant + 1`. Com uma chave ausente, `scores[cle] += 1` causaria um `KeyError`.

## Desafio — qual resultado o clube deve anunciar?

Chegam mais duas respostas, `" red "` e `"  "`. Quantos votos válidos há agora? Mostre todas as cores que dividem a liderança na mesma ordem, mesmo que o vermelho seja contado primeiro. Pense também no que devolver se todos votarem em branco.

<details><summary>Veja a apuração, o programa completo e os testes</summary>

O vermelho recebe mais um voto. O voto em branco não altera o placar. São seis votos válidos, três para cada cor. Se todas as cédulas estiverem em branco, não haverá vencedor.

```python
def compter(votes):
    scores = {}
    for vote in votes:
        cle = vote.strip().casefold()
        if cle:
            scores[cle] = scores.get(cle, 0) + 1
    return scores


def gagnants(scores):
    if not scores:
        return []
    maximum = max(scores.values())
    return sorted(cle for cle, n in scores.items() if n == maximum)


votes = ["Blue", "Red", " blue ", "", "RED", "Blue"]
scores = compter(votes)
egalite = compter(votes + [" red ", "  "])
vide = compter(["", "   "])

for resultat in (scores, egalite, vide):
    print(resultat, gagnants(resultat))

assert gagnants(scores) == ["blue"]
assert egalite == {"blue": 3, "red": 3}
assert gagnants(egalite) == ["blue", "red"]
assert gagnants(compter(["Red"] + votes)) == ["blue", "red"]
assert gagnants(vide) == []
assert compter([]) == {}
assert compter(["Blue", "Blue", "BLUE"]) == {"blue": 3}
assert compter(["Blue", "Bleu"]) == {"blue": 1, "bleu": 1}
```

```text
{'blue': 3, 'red': 2} ['blue']
{'blue': 3, 'red': 3} ['blue', 'red']
{} []
```

`compter` cria um novo dicionário a cada chamada. Se ele estiver vazio, `gagnants` devolve uma lista vazia antes de chamar `max`. Caso contrário, encontra a maior contagem e usa `items()` para selecionar todas as chaves com esse valor. `sorted` define a ordem de exibição sem desfazer o empate.

Experimente `max(scores, key=scores.get)` nas duas apurações empatadas. O resultado será só a primeira chave encontrada com a maior pontuação. O teste que começa com `["Red"]` mostra como esse atalho favoreceria a primeira cor lida.

</details>

## Adapte a regra para opções fixas

Se o clube aceitar apenas Blue e Red, conte respostas desconhecidas como `"Bleu"` após filtrar os votos em branco. Para `["Blue", "Bleu", " ", "RED"]`, espere dois votos válidos, uma opção desconhecida e um voto em branco. As três categorias devem somar quatro.

Pratique [como percorrer um dicionário com items()](/pt-br/tutoriels/parcourir-dictionnaire-python/) e consulte a documentação do Python sobre [casefold](https://docs.python.org/3.13/library/stdtypes.html#str.casefold), [dict.get](https://docs.python.org/3.13/library/stdtypes.html#dict.get) e [max](https://docs.python.org/3.13/library/functions.html#max).
