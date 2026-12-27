---
title: "Lista ou tupla em Python — por que o recibo de ontem mudou?"
description: "Reproduza um erro com listas aninhadas que transforma 800 centavos em 475. Crie um recibo imutável e teste uma venda com dois preços para o mesmo produto."
category: tutoriels
label: "Oficina · Cópias do carrinho"
minutes: 16
order: 23
published: 2026-12-26
updated: 2026-12-26
related: [liste-ou-tuple-python, mini-projet-notes-json-python]
locale: pt-BR
translationKey: liste-tuple-copie-panier-python
---
Ontem o recibo mostrava **800 centavos**. Hoje mostra **475**. Você só alterou o carrinho do cliente seguinte. Que objeto as duas operações ainda compartilham?

Cada linha guarda `[código do produto, quantidade, preço unitário em centavos]`. Duas unidades de A a 325 e uma de B a 150 somam `2 × 325 + 150 = 800`. Todos os valores são inteiros. Execute cada um dos três programas separadamente com Python 3, sem instalar pacotes.

## 1. Duas alterações que revelam uma linha compartilhada

Quais versões vão mostrar a quantidade caindo de duas unidades para uma? Quais também vão incluir o novo item C? Faça sua previsão antes de rodar o exemplo. O [guia de listas e tuplas](/pt-br/tutoriels/liste-ou-tuple-python/) mostra as operações aceitas por cada estrutura.

```python
def total(rows):
    return sum(qty * cents for sku, qty, cents in rows)


cart = [["A", 2, 325], ["B", 1, 150]]
alias = cart
shallow = cart.copy()
outer_tuple = tuple(cart)

assert total(cart) == 800
assert alias is cart
assert shallow is not cart
assert shallow[0] is outer_tuple[0] is cart[0]

cart[0][1] = 1
cart.append(["C", 1, 50])

print(total(alias), total(shallow), total(outer_tuple))
assert [len(x) for x in (alias, shallow, outer_tuple)] == [3, 2, 2]
```

```text
525 475 475
```

- **525** em `alias`. Os dois nomes apontam para o mesmo carrinho. A quantidade mudou e C entrou.
- **475** em `shallow`. A lista externa é nova e não inclui C. A primeira linha ainda é compartilhada com o carrinho e agora tem apenas uma unidade de A.
- **475** em `outer_tuple`. A tupla mantém as duas referências. A primeira aponta para uma lista cuja quantidade acabou de mudar.

Se você testar apenas `append`, as duas cópias parecem funcionar. A alteração de `cart[0][1]` revela a linha compartilhada. Use `==` para comparar valores e `is` para verificar se o objeto é o mesmo.

## 2. Registrar os valores no fechamento da compra

Mantenha o carrinho como lista durante a compra. No caixa, monte uma tupla por linha com o código do produto e dois inteiros. Reúna essas linhas em outra tupla. Assim você pode reutilizar o carrinho sem alterar os preços ou as quantidades do recibo.

```python
def snapshot(cart):
    lines = []
    for n, row in enumerate(cart, start=1):
        if type(row) not in (list, tuple) or len(row) != 3:
            raise ValueError(f"row {n}: expected 3 fields")
        sku, qty, cents = row
        if type(sku) is not str or not sku.strip():
            raise ValueError(f"row {n}: sku")
        if type(qty) is not int or qty < 1:
            raise ValueError(f"row {n}: qty")
        if type(cents) is not int or cents < 0:
            raise ValueError(f"row {n}: cents")
        lines.append((sku.strip(), qty, cents))
    return tuple(lines)


def total(rows):
    return sum(qty * cents for sku, qty, cents in rows)


cart = [["A", 2, 325], ["B", 1, 150]]
receipt = snapshot(cart)
cart[0][1] = 1
cart.append(["C", 1, 50])

assert receipt == (("A", 2, 325), ("B", 1, 150))
print(total(receipt), total(cart))
assert total(snapshot([])) == 0
assert snapshot([[" G ", 1, 0]]) == (("G", 1, 0),)

for bad in [["A", 1], [" ", 1, 5], ["A", True, 5],
            ["A", 0, 5], ["A", 1, -1], ["A", 1, 1.5]]:
    try:
        snapshot([bad])
    except ValueError:
        continue
    raise AssertionError(bad)
```

```text
800 525
```

O primeiro número é o total do recibo. O segundo é o do carrinho alterado. O teste de `receipt` confere também as linhas individuais. Dois erros podem se compensar e deixar o total aparentemente correto.

**Por que aceitar preço zero e rejeitar quantidade zero?** A loja permite brindes. Para retirar um artigo, remova a linha. O carrinho vazio soma zero na simulação. O teste do tipo exato rejeita `True`, que vale um em operações aritméticas do Python. Se aparecer `row 2: cents`, confira o terceiro campo da segunda linha.

## 3. Desafio — um produto com dois preços

Outro recibo tem duas unidades de A a 325, uma terceira em promoção a 200 e uma de B a 150. Hoje A custa 400 e B custa 150. Calcule o valor pago, o custo da mesma compra hoje e a diferença. Guarde as três linhas para explicar o resultado.

<details><summary>Conferir a conta e entender um total de 750</summary>

```python
def subtotals(receipt):
    amounts = {}
    for sku, qty, cents in receipt:
        amounts[sku] = amounts.get(sku, 0) + qty * cents
    return amounts


receipt = (("A", 2, 325), ("A", 1, 200), ("B", 1, 150))
catalog = {"A": 400, "B": 150}

by_sku = subtotals(receipt)
paid = sum(by_sku.values())
today = sum(qty * catalog[sku] for sku, qty, _ in receipt)

assert by_sku == {"A": 850, "B": 150}
assert subtotals(()) == {}
print(paid, today, today - paid)

catalog["A"] = 999
revised = sum(qty * catalog[sku] for sku, qty, _ in receipt)
assert (today, revised) == (1350, 3147)
assert sum(subtotals(receipt).values()) == 1000
```

```text
1000 1350 350
```

As três unidades de A custaram `650 + 200 = 850`. Com B, a compra saiu por `1.000`. Hoje só as três unidades de A custariam `1.200`. Se você chegou a `750`, talvez tenha usado o último preço de A nas três unidades. Calcule o valor de cada linha antes de agrupar por produto. O último teste altera o catálogo de novo para confirmar que os preços atuais não afetam a venda anterior.

</details>

## 4. Qual cópia usar no seu programa?

Para simular um desconto alterando as linhas, `copy.deepcopy(cart)` cria uma cópia independente e editável deste carrinho. Para guardar uma venda, `snapshot` conserva apenas os valores necessários. Se você incluir uma lista de opções por item, converta essa lista em uma tupla de strings no fechamento da compra.

O recibo na memória desaparece ao encerrar o programa. Para salvá-lo, experimente o [projeto de escrita e leitura de JSON](/pt-br/tutoriels/mini-projet-notes-json-python/). Com `json.loads`, cada array JSON volta como lista. Passe as linhas recuperadas para `snapshot` para validá-las e reconstruir as tuplas.

Consulte a documentação do Python sobre [cópias rasas e profundas](https://docs.python.org/3/library/copy.html) e [identidade e valor dos objetos](https://docs.python.org/3/reference/datamodel.html#objects-values-and-types).
