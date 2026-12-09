---
title: "Entrada de dados com input em Python e conversão de números"
description: "Use input em Python para ler texto, converter inteiros e validar entradas. Exemplos interativos, novas tentativas com while e explicação de ValueError."
category: cours
label: "Aula 08 · Entrada de dados"
minutes: 12
order: 8
published: 2026-12-09
updated: 2026-12-09
related: ["variables-types-python", "exceptions-python"]
exampleInputs: {"1": " Lina \n", "2": "4\n", "4": "abc\n-1\n3\n"}
locale: pt-BR
translationKey: input-python
---
`input()` lê uma linha digitada no terminal e retorna uma string. Para calcular com essa entrada, faça a conversão e confira se o valor atende às regras do programa. Esta aula pressupõe conhecimento de [variáveis](/pt-br/cours/variables-types-python/) e [condições](/pt-br/cours/conditions-python/).

## Ler texto com input

Salve o exemplo em um arquivo `.py` e execute-o no terminal. O programa espera sua entrada depois de `Name:`. Digite `Lina` e pressione Enter.

```python
name = input("Name: ").strip()
print(f"Hello {name}!")
```

O resultado final é `Hello Lina!`. `strip()` remove espaços das duas extremidades. O argumento de `input` é a mensagem de solicitação, enquanto o retorno contém a entrada sem a quebra de linha final. Se você pressionar Enter diretamente, a string pode ficar vazia.

## Converter uma entrada em inteiro

Digite `4` neste exemplo. A conversão acontece antes da multiplicação.

```python
quantity = int(input("Quantity: "))
print(f"Total = {quantity * 3}")
```

O programa mostra `Total = 12`. Sem `int`, o valor seria texto. Multiplicar a string `"4"` por `3` produziria `"444"`. O texto `"4.5"` não é aceito diretamente por `int`. Se a quantidade precisa ser inteira, informe o erro em vez de remover silenciosamente a parte decimal.

## Validar antes de calcular

Uma conversão pode funcionar e ainda produzir um valor proibido. Uma quantidade negativa pode ser inválida. Esta função separa a leitura do terminal da regra de validação para permitir testes com vários valores.

```python
def read_positive_integer(text):
    try:
        value = int(text.strip())
    except ValueError as error:
        raise ValueError("Enter an integer") from error
    if value < 0:
        raise ValueError("Enter zero or a positive integer")
    return value

assert read_positive_integer(" 12 ") == 12
assert read_positive_integer("0") == 0
for invalid in ["abc", "3.5", "-1", ""]:
    try:
        read_positive_integer(invalid)
    except ValueError:
        pass
    else:
        raise AssertionError("Invalid input was accepted")
print("Validation OK")
```

O exemplo verifica um positivo, zero e quatro entradas inválidas. Ele mostra `Validation OK`. `ValueError` representa aqui um texto incompatível ou um número fora da regra. A [aula de try e except](/pt-br/cours/exceptions-python/) explica esse tratamento.

## Pedir novamente depois de um erro

Experimente `abc`, depois `-1` e depois `3`. Um laço permite uma nova tentativa sem encerrar o programa inteiro.

```python
while True:
    text = input("Quantity: ")
    try:
        quantity = int(text)
    except ValueError:
        print("An integer is required")
        continue
    if quantity < 0:
        print("The quantity must be zero or positive")
        continue
    break

print(f"Accepted = {quantity}")
```

O programa explica as duas recusas e mostra `Accepted = 3`. `continue` recomeça o laço. `break` sai depois da validação. Em geral, o usuário pode interromper o programa com `Ctrl+C`. O fim da entrada sem uma linha disponível causa `EOFError`, que precisa de uma decisão adequada à aplicação.

## Erros comuns e exercício

Se a janela do programa fechar imediatamente, execute o arquivo a partir de um terminal que já esteja aberto. Se a ferramenta não disponibiliza entrada interativa, use seu terminal ou console apropriado.

Não use `eval` para transformar uma entrada em número. `int` e `float` expressam diretamente a conversão desejada. Para decimais com vírgula, defina primeiro a convenção de entrada e faça a validação.

Escreva uma função que aceite uma idade inteira entre `0` e `120`. Teste os limites, um texto vazio e `121`. Depois conecte a função a `input`. A [documentação de input](https://docs.python.org/pt-br/3.13/library/functions.html#input) detalha o comportamento.
