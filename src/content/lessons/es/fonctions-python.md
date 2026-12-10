---
title: "Funciones Python con def y return"
description: "Escribe funciones Python con def, parámetros y return. Distingue mostrar y devolver resultados, usa argumentos con nombre y prueba tus funciones."
category: cours
label: "Lección 06 · Funciones"
minutes: 8
order: 6
published: 2026-12-09
updated: 2026-12-09
related: [lire-csv-point-virgule-python, boucle-for-python]
locale: es
translationKey: fonctions-python
---
Una función reúne instrucciones bajo un nombre. Puedes llamarla varias veces con valores distintos para evitar repetir lógica y facilitar la lectura.

## Definir y llamar una función

```python
def saluer(prenom):
    return f"Bonjour {prenom} !"

message = saluer("Lina")
print(message)
```

`def` inicia la definición. `saluer` nombra la acción y `prenom` recibe el argumento. `return` entrega el resultado al lugar de la llamada. La definición no ejecuta el cuerpo: lo hace `saluer("Lina")`. El resultado es `Bonjour Lina !`.

## Distinguir print y return

`print` muestra un valor. `return` entrega un valor al resto del programa y termina la llamada. Devuelve los cálculos que quieras reutilizar.

```python
def calculer_total(quantite, prix_unitaire):
    return quantite * prix_unitaire

total = calculer_total(3, 4)
total_avec_livraison = total + 5

print(total_avec_livraison)
assert total_avec_livraison == 17
```

Si la función solo mostrara el cálculo con `print`, devolvería implícitamente `None` y fallaría la suma posterior.

## Elegir parámetros explícitos

Los argumentos con nombre aclaran llamadas con varios valores parecidos.

```python
def prix_remise(prix, taux=0.10):
    return prix * (1 - taux)

print(prix_remise(prix=100))
print(prix_remise(prix=100, taux=0.20))
```

Los resultados son `90.0` y `80.0`. `taux` tiene un valor predeterminado, que puedes conservar o sustituir. En el ejemplo la tasa se expresa entre `0` y `1`.

## Probar una función

Los pares de entrada y salida verifican su comportamiento. Incluye una entrada vacía o un caso límite.

```python
def compter_reussites(notes):
    total = 0
    for note in notes:
        if note >= 10:
            total += 1
    return total

assert compter_reussites([8, 10, 15]) == 2
assert compter_reussites([]) == 0
print("Les deux vérifications passent")
```

El contador se crea dentro de la función: cada llamada empieza de cero. Se presupone una lista de números comparables con `10`.

## Construir tu próximo programa

Escribe una función que reciba ventas y devuelva su suma. Prueba `[12, 8, 15, 5]` y una lista vacía. Lee la [documentación de funciones](https://docs.python.org/es/3.13/tutorial/controlflow.html#defining-functions) y continúa con [la lectura de CSV](/es/tutoriels/lire-csv-point-virgule-python/).
