---
title: "Un juego de Python con 14 fichas, pistas y soluciones"
description: "Aprende Python con un juego de lógica. Simula una partida, descubre la jugada ganadora y comprueba tu estrategia con cuatro ejercicios resueltos paso a paso."
category: exercices
label: "Taller · Juego de lógica"
minutes: 25
order: 24
published: 2026-12-26
updated: 2026-12-26
related: ["boucle-for-python", "exercices-python-debutant"]
locale: es
translationKey: jeu-python-indices-corrige
---
Quedan seis fichas. ¿Conviene llevarse tres? Prueba con seis trocitos de papel y otra persona. Por turnos, cada participante retira una, dos o tres fichas. Gana quien recoge la última. Si empiezas retirando tres, ¿qué puede hacer tu rival?

A empieza cada partida. Guarda cada uno de los cuatro programas en un archivo de Python 3 distinto. No necesitas instalar paquetes ni introducir datos. Si lo necesitas, repasa los [bucles](/es/cours/boucles-python/) y las [funciones](/es/cours/fonctions-python/).

## 1. Reconstruye la partida en papel

Empieza con 14 fichas. Los jugadores retiran `2, 3, 1, 1, 3, 2, 2` fichas, en ese orden. Anota en cada turno quién juega, cuántas retira y cuántas quedan. ¿Quién gana? ¿Qué pasa si al final se intenta retirar tres?

<details><summary>Ver la partida y detectar la jugada ilegal</summary>

```python
left = 14
moves = (2, 3, 1, 1, 3, 2, 2)
for turn, take in enumerate(moves):
    player = "AB"[turn % 2]
    if not 1 <= take <= min(3, left):
        raise ValueError((player, left, take))
    left -= take
    print(player, take, left)

assert left == 0
```

```text
A 2 12
B 3 9
A 1 8
B 1 7
A 3 4
B 2 2
A 2 0
```

`enumerate` cuenta los turnos desde cero. El resto de dividir el turno entre 2 alterna entre 0 y 1, por eso se eligen A y B por turnos. Al final, A se lleva las dos fichas que quedan. Si cambias el último 2 por un 3, la comprobación lanza `ValueError` antes de restar. La cantidad nunca baja de cero.

</details>

## 2. Descubre la regla

Si quedan 1, 2 o 3 fichas, puedes llevártelas todas. Con 4, cualquier jugada deja al rival la victoria en su siguiente turno. Si empiezas con 14, ¿cuántas debes retirar para tenderle una trampa parecida?

<details><summary>Una pista</summary>

Si tu rival retira `k` fichas, busca una respuesta que haga que entre ambos retiren exactamente cuatro.

</details>

<details><summary>Comprobar la regla con las primeras ocho cantidades</summary>

```python
def choose(left):
    if left < 1:
        raise ValueError(left)
    rest = left % 4
    return rest if rest else 1


for left in range(1, 9):
    take = choose(left)
    assert 1 <= take <= min(3, left)
    print(left, take, left - take)
```

```text
1 1 0
2 2 0
3 3 0
4 1 3
5 1 4
6 2 4
7 3 4
8 1 7
```

Las columnas muestran cuántas fichas había, cuántas retiras y cuántas dejas. De 14 retira 2 para dejar 12. A partir de ahí, cada vez que tu rival retire `k`, responde con `4 - k`. Después de tus jugadas quedarán 12, 8, 4 y finalmente 0.

`%` calcula el resto de la división. Si la cantidad es múltiplo de 4, el resto es cero. Retirar cero impediría avanzar. La función elige 1, una jugada legal que no garantiza ganar frente a un rival que juega a la perfección.

</details>

## 3. Enfréntate al robot que siempre retira el máximo

B siempre se lleva todas las fichas que puede. Prueba dos versiones de A con 6 fichas. La primera imita a B. La segunda aplica tu estrategia. Predice después qué ocurrirá con 12 y con 14.

<details><summary>Comparar las partidas completas</summary>

```python
def play(start, smart):
    if start < 1:
        raise ValueError(start)
    left = start
    player = "A"
    moves = []
    while left:
        if player == "A" and smart:
            take = left % 4 or 1
        else:
            take = min(3, left)
        moves.append(take)
        left -= take
        if left == 0:
            return player, moves
        player = "B" if player == "A" else "A"


for start, smart, expected in [(6, False, "B"), (6, True, "A"),
                               (12, True, "B"), (14, True, "A")]:
    winner, moves = play(start, smart)
    assert winner == expected
    print(start, winner, moves)
```

```text
6 B [3, 3]
6 A [2, 3, 1]
12 B [1, 3, 1, 3, 1, 3]
14 A [2, 3, 1, 3, 1, 3, 1]
```

Cada línea muestra la cantidad inicial, el ganador y las fichas retiradas en cada turno. Con 6, retirar solo 2 te permite quedarte con la última. Con 12, A empieza en una posición perdedora y B mantiene la ventaja. Comprueba si la partida ha terminado antes de cambiar de jugador. Si inviertes el orden, el programa dará la victoria al perdedor.

</details>

## 4. Pon a prueba la estrategia sin usar la fórmula

Ahora se permite retirar de 1 a 4 fichas. Encuentra todas las posiciones iniciales perdedoras hasta 20. Empieza desde cero sin usar `%`. Una posición es ganadora si existe al menos una jugada que deje al rival en una posición perdedora.

<details><summary>Ver la comprobación independiente</summary>

```python
def find_traps(limit):
    winning = [False]
    for left in range(1, 21):
        can_win = False
        for take in range(1, min(limit, left) + 1):
            if not winning[left - take]:
                can_win = True
                break
        winning.append(can_win)
    return [n for n in range(1, 21) if not winning[n]]


assert find_traps(3) == [4, 8, 12, 16, 20]
assert find_traps(4) == [5, 10, 15, 20]
print(find_traps(3))
print(find_traps(4))
```

```text
[4, 8, 12, 16, 20]
[5, 10, 15, 20]
```

`winning[0]` vale `False` porque quien jugó antes se llevó la última ficha. Si quedan 5 con la nueva regla, cualquier jugada deja 1, 2, 3 o 4 al rival. Puede llevárselas todas. El ciclo pasa a ser de 5.

Elimina el `+ 1` del bucle interior y vuelve a ejecutar la prueba. `range` excluye el límite superior. Si queda una sola ficha, el bucle ya no prueba ninguna jugada. Recupera el límite correcto y prueba con un máximo de 2. Deberías obtener `[3, 6, 9, 12, 15, 18]`.

</details>

Consulta la [documentación de range](https://docs.python.org/3/tutorial/controlflow.html#the-range-function) y los [operadores aritméticos de Python](https://docs.python.org/3/reference/expressions.html#binary-arithmetic-operations). Después puedes probar [otros juegos para aprender Python](/es/jeux/).
