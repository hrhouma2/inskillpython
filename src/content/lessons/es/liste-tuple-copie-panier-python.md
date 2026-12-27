---
title: "Lista o tupla en Python — por qué cambia el recibo de ayer"
description: "Reproduce un fallo que convierte 800 céntimos en 475 al copiar listas anidadas. Guarda un recibo inmutable y comprueba una venta con dos precios."
category: tutoriels
label: "Taller · Copias de la cesta"
minutes: 16
order: 23
published: 2026-12-26
updated: 2026-12-26
related: [liste-ou-tuple-python, mini-projet-notes-json-python]
locale: es
translationKey: liste-tuple-copie-panier-python
---
Ayer el recibo marcaba **800 céntimos**. Hoy marca **475**. Lo único que has tocado es la cesta del siguiente cliente. ¿Qué objeto comparten todavía las dos operaciones?

Cada línea contiene `[referencia, cantidad, precio unitario en céntimos]`. Dos unidades de A a 325 y una de B a 150 suman `2 × 325 + 150 = 800`. Los importes son enteros. Puedes ejecutar cada uno de los tres programas por separado con Python 3, sin instalar paquetes.

## 1. Dos cambios para detectar una fila compartida

¿Qué versiones verán bajar la cantidad de dos a una? ¿Cuáles verán también el nuevo artículo C? Haz tu predicción antes de ejecutar el código. La [comparación de listas y tuplas](/es/tutoriels/liste-ou-tuple-python/) repasa las operaciones que admite cada estructura.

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

- **525** para `alias`. Los dos nombres apuntan a la misma cesta. Cambia la cantidad y aparece C.
- **475** para `shallow`. La lista exterior es nueva y no contiene C. La primera fila se comparte con la cesta y ahora contiene una sola unidad de A.
- **475** para `outer_tuple`. La tupla conserva sus dos referencias. La primera apunta a una lista cuya cantidad acaba de cambiar.

Si solo pruebas `append`, las dos copias parecen funcionar. Al modificar `cart[0][1]` se ve el problema. Con `==` comparas los valores. Con `is` averiguas si se trata del mismo objeto.

## 2. Guardar los valores en el momento del cobro

Mientras el cliente compra, usa una lista. Al cobrar, construye una tupla por línea con el código de producto y dos enteros. Reúne las líneas en otra tupla. Así puedes reutilizar la cesta sin alterar los precios ni las cantidades del recibo.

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

El primer número corresponde al recibo y el segundo a la cesta modificada. La comprobación de `receipt` revisa también cada línea. Dos errores podrían compensarse y dejar un total aparentemente correcto.

**¿Por qué aceptar un precio cero y rechazar una cantidad cero?** La tienda admite regalos. Para quitar un artículo se elimina la línea. Una cesta vacía suma cero en la simulación. La comprobación del tipo exacto descarta `True`, que vale uno en operaciones aritméticas de Python. Si ves `row 2: cents`, revisa el tercer campo de la segunda fila.

## 3. Reto — una referencia con dos precios

Otro recibo incluye dos unidades de A a 325, una tercera en oferta a 200 y una de B a 150. Hoy A cuesta 400 y B cuesta 150. Calcula cuánto se pagó, cuánto costaría la misma compra hoy y cuál es la diferencia. Conserva las tres líneas para justificar las cifras.

<details><summary>Ver la solución y averiguar de dónde sale un total de 750</summary>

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

Las unidades de A costaron `650 + 200 = 850`. Con B, el total fue `1 000`. Hoy las tres unidades de A por sí solas costarían `1 200`. Si obtienes `750`, es posible que hayas aplicado el último precio de A a las tres unidades. Calcula el importe de cada línea antes de agrupar por referencia. La última prueba vuelve a cambiar el catálogo para comprobar que la venta anterior es independiente del precio actual.

</details>

## 4. Elegir una copia para tu aplicación

Para simular descuentos modificando las filas, `copy.deepcopy(cart)` genera una copia independiente y editable de esta cesta. Para conservar una venta, `snapshot` guarda solo los valores necesarios. Si añades una lista de opciones a cada línea, conviértela también en una tupla de cadenas al cobrar.

Al cerrar el programa pierdes el recibo en memoria. Para guardarlo, prueba el [proyecto de escritura y lectura de JSON](/es/tutoriels/mini-projet-notes-json-python/). Con `json.loads`, cada matriz JSON vuelve como una lista. Pasa las filas recuperadas a `snapshot` para validarlas y reconstruir las tuplas.

Consulta la documentación de Python sobre [copias superficiales y profundas](https://docs.python.org/3/library/copy.html) e [identidad y valor de los objetos](https://docs.python.org/3/reference/datamodel.html#objects-values-and-types).
