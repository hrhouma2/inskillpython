---
title: "Bucle for de Python: tres ejercicios resueltos"
description: "Practica for en Python con tres retos: mostrar nombres, sumar ventas y contar cantidades de un CSV. Incluye pistas, soluciones explicadas y código probado."
category: exercices
label: "Ejercicios · Bucle for"
minutes: 20
order: 9
published: 2026-12-09
updated: 2026-12-26
related: [boucles-python, lire-csv-point-virgule-python]
locale: es
translationKey: boucle-for-python
---
Estos ejercicios usan la biblioteca estándar de Python 3. Crea un archivo `.py` e intenta resolverlos antes de abrir el resultado. Repasa los [bucles](/es/cours/boucles-python/) si hace falta.

## Ejercicio 1 — mostrar cada nombre

Llegan cuatro inscripciones a un taller. Imprime una credencial numerada por cada nombre válido. Omite los espacios en blanco y conserva los nombres repetidos. ¿Qué número recibe Jo?

`[" Ana ", "  ", "Jo", "Ana"]`

<details><summary>Una pista</summary>

Usa `strip()` antes de decidir si debes aumentar el contador.

</details>

<details><summary>Ver la solución explicada</summary>

```python
prenoms = [" Ana ", "  ", "Jo", "Ana"]
numero = 0
for brut in prenoms:
    prenom = brut.strip()
    if prenom:
        numero += 1
        print(numero, prenom)
```

```text
1 Ana
2 Jo
3 Ana
```

Jo recibe el 2. El segundo campo solo contiene espacios. Si Jo recibe el 3, estás contando filas. Aumenta el contador al imprimir cada credencial. Hay dos personas llamadas Ana.

</details>

## Ejercicio 2 — calcular un total

La caja registra las cuatro ventas de la portada. Luego devuelve 8 a un cliente. Calcula el saldo antes y después de la devolución. ¿Qué ocurre un día sin movimientos?

`[12, 8, 15, 5]`

<details><summary>Una pista</summary>

Escribe una [función](/es/cours/fonctions-python/) que empiece en cero en cada llamada. Registra la devolución como importe negativo y conserva la lista original.

</details>

<details><summary>Ver la solución explicada</summary>

```python
def solde(mouvements):
    total = 0
    for montant in mouvements:
        total += montant
    return total


ventes = [12, 8, 15, 5]
print(solde(ventes))
print(solde(ventes + [-8]))
assert solde(ventes) == 40
assert solde(ventes + [-8]) == 32
assert solde([]) == 0
assert solde([-8]) == -8
```

```text
40
32
```

El saldo pasa por `12 → 20 → 35 → 40 → 32`. Si acaba en −8, revisa si reinicias el total dentro del bucle. Si da 48, comprueba el signo. Hay pruebas separadas para la lista vacía y para una única devolución.

</details>

## Ejercicio 3 — contar unidades de un CSV

Hay dos líneas de venta. ¿Hay que preparar dos artículos o cinco? Descomprime el ZIP y deja [ventes.csv](/exemples/ventes.csv) junto a `exemple-03.py`. Cuenta unidades sin usar el precio.

<details><summary>Una pista</summary>

Consulta el separador en el [tutorial de CSV](/es/tutoriels/lire-csv-point-virgule-python/). Convierte cada valor de `quantite` en entero antes de sumarlo.

</details>

<details><summary>Ver la solución explicada</summary>

```python
import csv
from pathlib import Path


def compter(lignes):
    unites = 0
    for ligne in csv.DictReader(lignes, delimiter=";"):
        unites += int(ligne["quantite"])
    return unites


test = ["produit;quantite", "A;2", "B;3"]
assert compter(test) == 5
assert compter(test + ["C;4"]) == 9
assert compter(test + ["C;0"]) == 5

chemin = Path(__file__).with_name("ventes.csv")
with chemin.open(encoding="utf-8-sig", newline="") as fichier:
    print(compter(fichier))
```

```text
5
```

Dos cuadernos y tres bolígrafos suman cinco artículos. Las pruebas usan filas independientes. La última llamada lee el archivo real, así que puedes modificar tu copia sin alterar las pruebas.

</details>

## Comprobar tu comprensión

Añade la siguiente línea al final del CSV, guarda y ejecuta de nuevo. Debes obtener 9. Cambia el 4 por 0. El resultado vuelve a 5 aunque siga habiendo tres líneas de venta.

`gomme;4;0.80`

Si la primera vez sigue dando 5, añade `print(chemin)` justo después de definir `chemin` y verifica la ruta. Si aparece `KeyError` para `quantite`, comprueba la cabecera y el separador.
