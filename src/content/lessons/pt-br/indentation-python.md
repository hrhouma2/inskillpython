---
title: "Corrigir erros de indentação em Python"
description: "Entenda IndentationError e TabError em Python. Confira espaços, alinhamento de blocos e a mistura de tabulações e espaços com exemplos explicados."
category: tutoriels
label: "Tutorial · Depuração"
minutes: 6
order: 8
published: 2026-12-09
updated: 2026-12-09
related: [conditions-python, boucles-python]
locale: pt-BR
translationKey: indentation-python
---
Em Python, a indentação define os blocos de código. As instruções de uma condição, laço ou função começam mais à direita. Um alinhamento incorreto pode impedir a execução ou mudar o comportamento.

## Entender a mensagem de erro

`IndentationError` indica que a estrutura dos blocos não corresponde ao que o Python espera. A mensagem pode apontar um bloco necessário depois de uma instrução ou um recuo inesperado.

`TabError` está relacionado a uma mistura inconsistente de tabulações e espaços. Esses caracteres podem parecer iguais no editor e ainda assim ser interpretados de formas diferentes.

Leia o número da linha e examine também a anterior. Uma linha que termina com dois-pontos geralmente anuncia um bloco indentado.

## Indentar depois dos dois-pontos

A instrução depois de `if`, `for`, `while` ou `def` deve pertencer a um bloco. A convenção usual é acrescentar quatro espaços por nível.

```python
score = 12

if score >= 10:
    print("Validé")
    print("Vous pouvez continuer")

print("Fin du programme")
```

Os dois primeiros `print` dependem da condição. O último voltou ao nível inicial e é executado em qualquer caso. Este programa mostra as três mensagens.

## Alinhar as alternativas

`else` e `elif` devem ficar alinhados com seu `if`. As instruções dessas alternativas ficam um nível mais à direita.

```python
stock = 0

if stock > 0:
    print("En stock")
else:
    print("À réapprovisionner")
```

O programa mostra `À réapprovisionner`. Se `else` ficar no mesmo nível do primeiro `print`, o Python não conseguirá associá-lo corretamente ao `if`.

## Conferir os espaços no editor

Ative a exibição dos caracteres de espaçamento. Configure a tecla Tab para inserir quatro espaços e use a opção de converter tabulações em espaços quando seu editor oferecer esse recurso.

Selecione o bloco e alinhe-o novamente. Uma única linha deslocada pode causar o erro. Ao corrigir um arquivo recebido de outra fonte, trabalhe em uma cópia e execute o programa depois do ajuste.

## Encontrar um bloco válido no lugar errado

Um programa pode ter sintaxe válida e ainda colocar uma instrução no bloco incorreto. Veja este cálculo de total.

```python
valeurs = [2, 3, 5]
total = 0

for valeur in valeurs:
    total += valeur

print(total)
assert total == 10
```

O resultado final aparece uma vez. Se você mover `print(total)` para dentro do laço, verá os totais parciais `2`, `5` e `10`. As duas versões são válidas, mas têm intenções diferentes.

A [PEP 8 recomenda quatro espaços por nível](https://peps.python.org/pep-0008/#indentation). Volte à aula de [laços em Python](/pt-br/cours/boucles-python/) para praticar vários blocos.
