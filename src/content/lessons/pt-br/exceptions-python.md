---
title: "Exceções em Python com try, except, else e finally"
description: "Leia mensagens de erro em Python e trate exceções esperadas com try e except. Exemplos de ValueError, raise, else, finally e encadeamento de exceções."
category: cours
label: "Aula 10 · Exceções"
minutes: 12
order: 10
published: 2026-12-09
updated: 2026-12-09
related: ["input-python", "indentation-python"]
locale: pt-BR
translationKey: exceptions-python
---
Uma exceção sinaliza que uma operação não terminou normalmente. Ler uma chave ausente, converter texto inválido ou abrir um arquivo inexistente pode causar uma exceção. Use `try` e um `except` específico quando o programa souber como reagir.

## Ler a mensagem antes de corrigir

A última linha de um traceback costuma apresentar o tipo de exceção e a mensagem. As anteriores mostram o caminho das chamadas e os locais envolvidos. Procure primeiro a operação que falhou.

`ValueError` geralmente indica um valor incompatível. `TypeError` envolve um tipo inadequado. `KeyError` indica uma chave ausente e `FileNotFoundError`, um arquivo não encontrado. Um erro de sintaxe ou de [indentação](/pt-br/tutoriels/indentation-python/) pode impedir o início da execução.

## Tratar uma falha de conversão esperada

Coloque no `try` a operação que pode falhar e descreva o caso que você sabe tratar.

```python
text = "twelve"
try:
    quantity = int(text)
except ValueError:
    print("The quantity must be an integer")
```

O programa mostra `The quantity must be an integer` e depois continua. Mantenha o bloco `try` curto para identificar a origem. Evite `except:` sem tipo, que capturaria também eventos que você provavelmente não quer esconder.

## Entender else e finally

`else` é executado quando o bloco `try` termina sem exceção. `finally` é executado na saída da construção, tanto no sucesso quanto na falha.

```python
events = []
try:
    number = int("12")
except ValueError:
    events.append("invalid")
else:
    events.append(number * 2)
finally:
    events.append("finished")

assert events == [24, "finished"]
print(events)
```

O resultado é `[24, 'finished']`. Se a conversão falhar, `except` substitui o cálculo, mas a inclusão final ainda acontece. Para fechar arquivos, geralmente prefira `with`, que expressa diretamente o período de uso do recurso.

## Sinalizar uma entrada inválida com raise

Um valor pode ter o tipo certo e estar fora do intervalo permitido. A função deve comunicar essa recusa a quem a chamou.

```python
def validate_score(score):
    if isinstance(score, bool) or not isinstance(score, (int, float)):
        raise TypeError("A numeric score is required")
    if not 0 <= score <= 20:
        raise ValueError("The score must be between 0 and 20")
    return score

assert validate_score(14) == 14
for invalid in [-1, 21, float("nan")]:
    try:
        validate_score(invalid)
    except ValueError:
        pass
    else:
        raise AssertionError("An invalid score was accepted")
print("Scores checked")
```

O programa mostra `Scores checked`. Ele exclui booleanos explicitamente, pois `bool` é um subtipo de `int`. O teste do intervalo também rejeita `NaN`. A validação de entrada precisa continuar ativa, então use uma condição e `raise` em vez de apenas uma asserção.

## Preservar a causa de um erro

Quando uma função traduz um erro técnico para uma mensagem útil a quem a chama, `raise ... from ...` mantém a causa original.

```python
def read_record(record):
    try:
        return int(record["quantity"])
    except KeyError as error:
        raise ValueError("The quantity field is missing") from error
    except ValueError as error:
        raise ValueError("The quantity field is not an integer") from error

assert read_record({"quantity": "3"}) == 3
try:
    read_record({})
except ValueError as error:
    assert isinstance(error.__cause__, KeyError)
    print(error)
```

O resultado é `The quantity field is missing`. O `KeyError` original continua acessível como causa. A outra alternativa trata uma conversão inválida. Se o valor tiver um tipo que a função não prevê, um `TypeError` ainda poderá se propagar. Capturar apenas os casos atendidos deixa esse contrato visível.

## Exercício e bons hábitos

Escreva uma função que converta uma string em um inteiro entre `1` e `5`. Teste `1`, `5`, `0`, `6`, um texto vazio e `abc`. Mostre a mensagem na parte que chama a função, mantendo a validação independente da interface.

Depois de um erro, escolha uma ação real, como pedir outra entrada ou interromper a operação. Evite capturar uma exceção e continuar com um valor incoerente. A [aula de input](/pt-br/cours/input-python/) mostra novas tentativas. O [tutorial oficial de exceções](https://docs.python.org/pt-br/3.13/tutorial/errors.html) aprofunda as construções.
