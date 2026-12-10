---
title: "Bucle for de Python: tres ejercicios resueltos"
description: "Practica for en Python con tres retos: mostrar nombres, sumar ventas y contar cantidades de un CSV. Incluye pistas, soluciones explicadas y código probado."
category: exercices
label: "Ejercicios · Bucle for"
minutes: 15
order: 9
published: 2026-12-09
updated: 2026-12-09
related: [boucles-python, lire-csv-point-virgule-python]
locale: es
translationKey: boucle-for-python
---
Estos ejercicios usan la biblioteca estándar de Python 3. Crea un archivo `.py` e intenta resolverlos antes de abrir el resultado. Repasa los [bucles](/es/cours/boucles-python/) si hace falta.

## Ejercicio 1 — mostrar cada nombre

Con `["Lina", "Sam", "Noé"]`, muestra un nombre por línea en el mismo orden. Debe haber tres líneas.

<details><summary>Una pista</summary>

Empieza por `for prenom in prenoms` y coloca la instrucción de salida dentro del bloque.

</details>

<details><summary>Ver la solución explicada</summary>

```python
prenoms = ["Lina", "Sam", "Noé"]

for prenom in prenoms:
    print(prenom)
```

`prenom` recibe un elemento en cada vuelta. `print` se ejecuta tres veces porque está dentro del bucle.

</details>

## Ejercicio 2 — calcular un total

Suma `ventes = [12, 8, 15, 5]` con un bucle y muestra una vez el resultado `40`.

<details><summary>Una pista</summary>

Crea `total = 0` antes, añade cada venta y muestra el total después del bucle.

</details>

<details><summary>Ver la solución explicada</summary>

```python
ventes = [12, 8, 15, 5]
total = 0

for vente in ventes:
    total += vente

print(total)
assert total == 40
```

El total pasa por `12`, `20`, `35` y `40`. Inicializarlo dentro lo reiniciaría en cada vuelta. Una lista vacía debe dejar el resultado en cero.

</details>

## Ejercicio 3 — contar unidades de un CSV

El archivo contiene dos cuadernos y tres bolígrafos: calcula las cinco unidades. La solución usa un archivo en memoria para ser autónoma. También puedes [descargar el CSV](/exemples/ventes.csv) y seguir el [tutorial de archivos](/es/tutoriels/lire-csv-point-virgule-python/).

<details><summary>Una pista</summary>

Usa `csv.DictReader` con `delimiter=";"` y convierte `quantite` con `int` antes de sumarlo.

</details>

<details><summary>Ver la solución explicada</summary>

```python
import csv
from io import StringIO

donnees = "produit;quantite;prix_unitaire\ncarnet;2;4.50\nstylo;3;1.20\n"
lecteur = csv.DictReader(StringIO(donnees), delimiter=";")
unites = 0

for ligne in lecteur:
    unites += int(ligne["quantite"])

print(unites)
assert unites == 5
```

Cada fila se convierte en diccionario y la cantidad llega como texto. Dos filas representan cinco unidades: contar filas no es sumar cantidades.

</details>

## Comprobar tu comprensión

Añade una fila con cantidad `4`: el resultado debe ser `9`. Prueba también cero. Crea una [función](/es/cours/fonctions-python/) para sumar cantidades y comprueba una lista vacía y otra de un solo elemento.
