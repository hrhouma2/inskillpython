---
title: "Patrones en Python: 40 ejercicios resueltos con bucles"
description: "Practica Python con 40 patrones: triángulos, pirámides, rombos, números y letras, con resultados esperados, algoritmos y soluciones comprobadas."
category: exercices
label: "Taller · Bucles anidados"
minutes: 70
order: 21
published: 2026-12-09
updated: 2026-12-09
related: [boucles-python, python-reference-complete]
locale: es
translationKey: motifs-python
---
Construye los patrones fila por fila. Un bucle elige la fila y otra regla determina sus caracteres. Predice el resultado antes de abrir la solución. Usa alturas pequeñas para comprobar cada detalle.

La [colección de PYnative](https://pynative.com/print-pattern-python-examples/) inspiró las familias de figuras; los algoritmos y las variantes se escribieron para este sitio. Repasa range, cadenas y comprensiones en la [referencia completa](/es/guides/python-reference-complete/).

## Cómo resolver un patrón

Identifica la altura, la anchura de cada fila y los espacios iniciales. Dibuja una cuadrícula si hace falta. Define una fila antes de repetir su regla con un bucle.

Las soluciones guardan las filas en `lignes` y las unen con `"\n".join(lignes)`. Separar los datos de su presentación facilita las pruebas. Las filas numéricas separan los valores con espacios; las figuras también usan espacios como parte del dibujo. Los bloques compartidos conservan los identificadores y comentarios originales.

## Triángulo creciente

La anchura aumenta un carácter por fila.

```text
#
##
###
####
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
for largeur in range(1, 5):
    lignes.append("#" * largeur)

print("\n".join(lignes))
```
```text
#
##
###
####
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Triángulo decreciente

Recorre las anchuras en orden inverso.

```text
####
###
##
#
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
for largeur in range(4, 0, -1):
    lignes.append("#" * largeur)

print("\n".join(lignes))
```
```text
####
###
##
#
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Triángulo alineado a la derecha

Los espacios iniciales compensan los caracteres que faltan.

```text
   #
  ##
 ###
####
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
for largeur in range(1, 5):
    lignes.append(" " * (4 - largeur) + "#" * largeur)

print("\n".join(lignes))
```
```text
   #
  ##
 ###
####
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Triángulo invertido alineado a la derecha

Mantén fijo el borde derecho y reduce la anchura.

```text
####
 ###
  ##
   #
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
for largeur in range(4, 0, -1):
    lignes.append(" " * (4 - largeur) + "#" * largeur)

print("\n".join(lignes))
```
```text
####
 ###
  ##
   #
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Pirámide centrada

Las anchuras impares mantienen un eje central.

```text
   #
  ###
 #####
#######
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
for niveau in range(4):
    espaces = 3 - niveau
    symboles = 2 * niveau + 1
    lignes.append(" " * espaces + "#" * symboles)

print("\n".join(lignes))
```
```text
   #
  ###
 #####
#######
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Pirámide invertida

Reutiliza las mismas anchuras en orden descendente.

```text
#######
 #####
  ###
   #
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
for niveau in range(3, -1, -1):
    lignes.append(" " * (3 - niveau) + "#" * (2 * niveau + 1))

print("\n".join(lignes))
```
```text
#######
 #####
  ###
   #
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Rombo sólido

La distancia al centro determina la anchura de cada fila.

```text
   #
  ###
 #####
#######
 #####
  ###
   #
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
for position in range(7):
    niveau = 3 - abs(3 - position)
    lignes.append(" " * (3 - niveau) + "#" * (2 * niveau + 1))

print("\n".join(lignes))
```
```text
   #
  ###
 #####
#######
 #####
  ###
   #
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Rombo hueco

Coloca un carácter en ambos extremos de cada fila.

```text
   #
  # #
 #   #
#     #
 #   #
  # #
   #
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
for position in range(7):
    niveau = 3 - abs(3 - position)
    bord = "#" if niveau == 0 else "#" + " " * (2 * niveau - 1) + "#"
    lignes.append(" " * (3 - niveau) + bord)

print("\n".join(lignes))
```
```text
   #
  # #
 #   #
#     #
 #   #
  # #
   #
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Reloj de arena

La anchura disminuye hacia el centro y después aumenta.

```text
#######
 #####
  ###
   #
  ###
 #####
#######
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
for position in range(7):
    distance = abs(3 - position)
    lignes.append(" " * (3 - distance) + "#" * (2 * distance + 1))

print("\n".join(lignes))
```
```text
#######
 #####
  ###
   #
  ###
 #####
#######
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Dos triángulos contiguos

Construye dos grupos iguales separados por espacios.

```text
#        #
##      ##
###    ###
####  ####
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
for largeur in range(1, 5):
    groupe = "#" * largeur
    lignes.append(groupe + " " * (2 * (4 - largeur) + 2) + groupe)

print("\n".join(lignes))
```
```text
#        #
##      ##
###    ###
####  ####
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Ala simétrica

Aumenta y después reduce la longitud de la mitad de la figura.

```text
#
##
###
####
###
##
#
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
for position in range(7):
    largeur = 4 - abs(3 - position)
    lignes.append("#" * largeur)

print("\n".join(lignes))
```
```text
#
##
###
####
###
##
#
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Ala simétrica alineada a la derecha

Combina longitudes variables con alineación a la derecha.

```text
   #
  ##
 ###
####
 ###
  ##
   #
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
for position in range(7):
    largeur = 4 - abs(3 - position)
    lignes.append(" " * (4 - largeur) + "#" * largeur)

print("\n".join(lignes))
```
```text
   #
  ##
 ###
####
 ###
  ##
   #
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Cuadrado sólido

Los dos bucles recorren una cuadrícula de dimensiones constantes.

```text
####
####
####
####
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
for ligne in range(4):
    caracteres = []
    for colonne in range(4):
        caracteres.append("#")
    lignes.append("".join(caracteres))

print("\n".join(lignes))
```
```text
####
####
####
####
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Marco cuadrado

Solo las celdas del borde reciben un carácter.

```text
####
#  #
#  #
####
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
for ligne in range(4):
    caracteres = []
    for colonne in range(4):
        est_bord = ligne in (0, 3) or colonne in (0, 3)
        caracteres.append("#" if est_bord else " ")
    lignes.append("".join(caracteres))

print("\n".join(lignes))
```
```text
####
#  #
#  #
####
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Tablero alternado

La paridad de la suma de coordenadas alterna los caracteres.

```text
#.#.#.
.#.#.#
#.#.#.
.#.#.#
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
for ligne in range(4):
    caracteres = []
    for colonne in range(6):
        caracteres.append("#" if (ligne + colonne) % 2 == 0 else ".")
    lignes.append("".join(caracteres))

print("\n".join(lignes))
```
```text
#.#.#.
.#.#.#
#.#.#.
.#.#.#
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Diagonales cruzadas

Comprueba la diagonal principal y la opuesta.

```text
#   #
 # # 
  #  
 # # 
#   #
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
for ligne in range(5):
    caracteres = []
    for colonne in range(5):
        est_diagonale = colonne == ligne or colonne == 4 - ligne
        caracteres.append("#" if est_diagonale else " ")
    lignes.append("".join(caracteres))

print("\n".join(lignes))
```
```text
#   #
 # # 
  #  
 # # 
#   #
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Números de fila repetidos

El número de fila determina tanto el valor como la longitud.

```text
1
2 2
3 3 3
4 4 4 4
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
for niveau in range(1, 5):
    lignes.append(" ".join([str(niveau)] * niveau))

print("\n".join(lignes))
```
```text
1
2 2
3 3 3
4 4 4 4
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Triángulo de secuencias crecientes

Cada fila empieza en uno y termina un número más adelante.

```text
1
1 2
1 2 3
1 2 3 4
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
for niveau in range(1, 5):
    nombres = [str(nombre) for nombre in range(1, niveau + 1)]
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
1
1 2
1 2 3
1 2 3 4
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Secuencias crecientes invertidas

El límite final disminuye en cada fila.

```text
1 2 3 4
1 2 3
1 2
1
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
for largeur in range(4, 0, -1):
    nombres = [str(nombre) for nombre in range(1, largeur + 1)]
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
1 2 3 4
1 2 3
1 2
1
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Valor fijo y anchura decreciente

Repite un dígito una cantidad variable de veces.

```text
7 7 7 7
7 7 7
7 7
7
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
for largeur in range(4, 0, -1):
    lignes.append(" ".join(["7"] * largeur))

print("\n".join(lignes))
```
```text
7 7 7 7
7 7 7
7 7
7
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Valor creciente y anchura decreciente

El valor de la fila aumenta mientras su anchura disminuye.

```text
1 1 1 1
2 2 2
3 3
4
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
for niveau in range(1, 5):
    lignes.append(" ".join([str(niveau)] * (5 - niveau)))

print("\n".join(lignes))
```
```text
1 1 1 1
2 2 2
3 3
4
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Valor y anchura decrecientes

El valor mostrado coincide con la anchura restante.

```text
4 4 4 4
3 3 3
2 2
1
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
for largeur in range(4, 0, -1):
    lignes.append(" ".join([str(largeur)] * largeur))

print("\n".join(lignes))
```
```text
4 4 4 4
3 3 3
2 2
1
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Números impares con while

Un contador controla la altura y una fórmula genera los impares.

```text
1
3 3
5 5 5
7 7 7 7
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
niveau = 1
while niveau <= 4:
    impair = 2 * niveau - 1
    lignes.append(" ".join([str(impair)] * niveau))
    niveau += 1

print("\n".join(lignes))
```
```text
1
3 3
5 5 5
7 7 7 7
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Números pares

Multiplica el número de fila por dos.

```text
2
4 4
6 6 6
8 8 8 8
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
for niveau in range(1, 5):
    lignes.append(" ".join([str(2 * niveau)] * niveau))

print("\n".join(lignes))
```
```text
2
4 4
6 6 6
8 8 8 8
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Secuencias descendentes

Cada fila empieza en su propio número y desciende hasta uno.

```text
1
2 1
3 2 1
4 3 2 1
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
for niveau in range(1, 5):
    nombres = [str(nombre) for nombre in range(niveau, 0, -1)]
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
1
2 1
3 2 1
4 3 2 1
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Cuenta atrás truncada

El primer número permanece fijo y la cantidad de elementos disminuye.

```text
9 8 7 6
9 8 7
9 8
9
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
for largeur in range(4, 0, -1):
    nombres = [str(9 - decalage) for decalage in range(largeur)]
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
9 8 7 6
9 8 7
9 8
9
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Triángulo de Floyd

El contador continúa de una fila a la siguiente.

```text
1
2 3
4 5 6
7 8 9 10
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
valeur = 1
for largeur in range(1, 5):
    nombres = []
    for colonne in range(largeur):
        nombres.append(str(valeur))
        valeur += 1
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
1
2 3
4 5 6
7 8 9 10
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Triángulo de Pascal

Los coeficientes binomiales construyen cada nivel.

```text
1
1 1
1 2 1
1 3 3 1
1 4 6 4 1
```

<details><summary>Ver la solución explicada</summary>

```python
from math import comb

lignes = []
for niveau in range(5):
    nombres = [str(comb(niveau, colonne)) for colonne in range(niveau + 1)]
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
1
1 1
1 2 1
1 3 3 1
1 4 6 4 1
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Cuadrado numérico

Repite la misma secuencia de columnas en cada fila.

```text
1 2 3 4
1 2 3 4
1 2 3 4
1 2 3 4
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
for ligne in range(4):
    lignes.append(" ".join(str(nombre) for nombre in range(1, 5)))

print("\n".join(lignes))
```
```text
1 2 3 4
1 2 3 4
1 2 3 4
1 2 3 4
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Tabla de multiplicar

Cada celda contiene el producto de sus coordenadas.

```text
1 2 3 4
2 4 6 8
3 6 9 12
4 8 12 16
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
for facteur in range(1, 5):
    produits = [str(facteur * colonne) for colonne in range(1, 5)]
    lignes.append(" ".join(produits))

print("\n".join(lignes))
```
```text
1 2 3 4
2 4 6 8
3 6 9 12
4 8 12 16
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Pirámide de múltiplos

La fila limita cuántos productos se calculan.

```text
1
2 4
3 6 9
4 8 12 16
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
for facteur in range(1, 5):
    produits = [str(facteur * colonne) for colonne in range(1, facteur + 1)]
    lignes.append(" ".join(produits))

print("\n".join(lignes))
```
```text
1
2 4
3 6 9
4 8 12 16
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Potencias sucesivas

El número de columna se convierte en exponente.

```text
1
1 2
1 2 4
1 2 4 8
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
for largeur in range(1, 5):
    puissances = [str(2 ** exposant) for exposant in range(largeur)]
    lignes.append(" ".join(puissances))

print("\n".join(lignes))
```
```text
1
1 2
1 2 4
1 2 4 8
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Números en espejo

Una secuencia aumenta hacia el centro y después disminuye.

```text
1
1 2 1
1 2 3 2 1
1 2 3 4 3 2 1
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
for sommet in range(1, 5):
    nombres = list(range(1, sommet + 1)) + list(range(sommet - 1, 0, -1))
    lignes.append(" ".join(str(nombre) for nombre in nombres))

print("\n".join(lignes))
```
```text
1
1 2 1
1 2 3 2 1
1 2 3 4 3 2 1
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Triángulo de letras

Convierte una posición del alfabeto en un carácter.

```text
A
A B
A B C
A B C D
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
for largeur in range(1, 5):
    lettres = [chr(ord("A") + position) for position in range(largeur)]
    lignes.append(" ".join(lettres))

print("\n".join(lignes))
```
```text
A
A B
A B C
A B C D
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Letra repetida

La fila elige la letra y la anchura determina las repeticiones.

```text
A
B B
C C C
D D D D
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
for niveau in range(4):
    lettre = chr(ord("A") + niveau)
    lignes.append(" ".join([lettre] * (niveau + 1)))

print("\n".join(lignes))
```
```text
A
B B
C C C
D D D D
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Prefijos de una palabra

Un segmento creciente revela la palabra poco a poco.

```text
C
CO
COD
CODE
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
mot = "CODE"
for fin in range(1, len(mot) + 1):
    lignes.append(mot[:fin])

print("\n".join(lignes))
```
```text
C
CO
COD
CODE
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Pirámide alfabética centrada

Centra una secuencia de letras de longitud impar.

```text
   A
  ABC
 ABCDE
ABCDEFG
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
for niveau in range(4):
    lettres = "".join(chr(ord("A") + position) for position in range(2 * niveau + 1))
    lignes.append(" " * (3 - niveau) + lettres)

print("\n".join(lignes))
```
```text
   A
  ABC
 ABCDE
ABCDEFG
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Cuadrícula seudoaleatoria reproducible

Una semilla local fija la secuencia de elecciones aleatorias.

```text
2 6 6 4
7 3 7 8
2 8 8 3
0 0 5 9
```

<details><summary>Ver la solución explicada</summary>

```python
import random

generateur = random.Random(21)
lignes = []
for ligne in range(4):
    nombres = [str(generateur.randrange(10)) for colonne in range(4)]
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
2 6 6 4
7 3 7 8
2 8 8 3
0 0 5 9
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Triángulo mixto

Alterna un número y un símbolo según la columna.

```text
1
1 #
1 # 3
1 # 3 #
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
for largeur in range(1, 5):
    valeurs = []
    for colonne in range(1, largeur + 1):
        valeurs.append(str(colonne) if colonne % 2 else "#")
    lignes.append(" ".join(valeurs))

print("\n".join(lignes))
```
```text
1
1 #
1 # 3
1 # 3 #
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Doble ala numérica

Dos grupos numéricos rodean un espacio central.

```text
1        1
12      21
123    321
1234  4321
```

<details><summary>Ver la solución explicada</summary>

```python
lignes = []
for largeur in range(1, 5):
    groupe = "".join(str(nombre) for nombre in range(1, largeur + 1))
    lignes.append(groupe + " " * (2 * (4 - largeur) + 2) + groupe[::-1])

print("\n".join(lignes))
```
```text
1        1
12      21
123    321
1234  4321
```

Cambia la altura o el valor repetido y comprueba tu nueva predicción.

</details>

## Del dibujo al programa

Convierte tres patrones en funciones que reciban una altura y devuelvan una lista de cadenas. Define qué significan las alturas cero y negativas. Comprueba algunas filas con assert.

Un triángulo de altura cuatro tiene cuatro filas. Una pirámide sólida de esa altura termina con siete símbolos. Las anchuras del rombo son simétricas respecto de su fila central. Estas propiedades permiten probar las figuras sin comparar manualmente cada carácter.

Continúa con los [ejercicios del bucle for](/es/exercices/boucle-for-python/) o la [referencia de Python](/es/guides/python-reference-complete/).
