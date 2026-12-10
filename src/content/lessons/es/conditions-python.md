---
title: "Condiciones Python con if, elif y else"
description: "Toma decisiones en Python con if, elif y else. Comprende comparaciones, operadores booleanos y pruebas de valores límite mediante ejemplos explicados."
category: cours
label: "Lección 03 · Condiciones"
minutes: 7
order: 3
published: 2026-12-09
updated: 2026-12-09
related: [boucles-python, indentation-python]
locale: es
translationKey: conditions-python
---
Una condición ejecuta parte del programa cuando una expresión es verdadera. Sirve para comprobar una nota, controlar cantidades o elegir un mensaje.

## Escribir una condición con if

```python
score = 75

if score >= 50:
    print("Exercice réussi")
```

`score >= 50` vale `True`, así que se ejecuta `print`. La línea termina con dos puntos y cuatro espacios indican el bloque. Las comparaciones habituales son `==`, `!=`, `<`, `>`, `<=` y `>=`. La asignación usa `=`.

## Añadir otro caso con else

```python
stock = 0

if stock > 0:
    print("Produit disponible")
else:
    print("Produit épuisé")
```

El resultado es `Produit épuisé`. Solo se ejecuta uno de los dos bloques. Alinea `else` con `if`.

## Probar varias posibilidades con elif

Python comprueba en orden y se detiene en la primera condición verdadera.

```python
temperature = 18

if temperature < 10:
    print("Prenez un manteau")
elif temperature < 20:
    print("Prenez une veste")
else:
    print("Une tenue légère suffit")
```

Muestra `Prenez une veste`. La segunda condición solo se evalúa tras fallar la primera; por tanto, la temperatura ya es de al menos `10`. Una condición demasiado general al principio puede impedir alcanzar un caso posterior más específico.

## Combinar condiciones

Usa `and` cuando ambas condiciones deben cumplirse, `or` cuando basta una, y `not` para invertir un booleano.

```python
age = 22
inscription_validee = True

if age >= 18 and inscription_validee:
    print("Accès autorisé")
```

El resultado es `Accès autorisé`. Puedes comprobar directamente un booleano con `if inscription_validee`.

## Probar los límites

Comprueba valores por debajo, exactamente en el límite y por encima. Para `score >= 50`, prueba `49`, `50` y `51`. Escribe un programa que muestre `Livraison offerte` para una compra de al menos `50` y `Frais de livraison` en los demás casos. Lee la [documentación de if](https://docs.python.org/es/3.13/tutorial/controlflow.html#if-statements) y continúa con [bucles](/es/cours/boucles-python/).
