---
title: "Listas Python y acceso a los elementos"
description: "Crea listas en Python y utiliza índices, append, len, cortes y enumerate. Comprende los errores de índice y practica con ejemplos verificados."
category: cours
label: "Lección 05 · Listas"
minutes: 7
order: 5
published: 2026-12-09
updated: 2026-12-09
related: [fonctions-python, boucle-for-python, dictionnaires-python]
locale: es
translationKey: listes-python
---
Una lista agrupa elementos en un orden definido. Permite leerlos, añadirlos, reemplazarlos y eliminarlos. Se escribe entre corchetes.

## Crear una lista y leer un elemento

```python
langages = ["Python", "JavaScript", "Rust"]

print(langages[0])
print(langages[-1])
print(len(langages))
```

El resultado es `Python`, `Rust` y `3`. El primer índice es `0`, `-1` accede al último elemento y `len` devuelve la cantidad. Aquí los índices positivos válidos son `0`, `1` y `2`; `langages[3]` produciría `IndexError`.

## Añadir y modificar elementos

```python
taches = ["installer Python", "lire la leçon"]
taches.append("écrire un programme")
taches[1] = "pratiquer les listes"

print(taches)
assert len(taches) == 3
```

`append` añade al final y `taches[1] = ...` reemplaza el segundo elemento. Después hay tres tareas. Escribe `taches.append(...)` en su propia línea: modifica la lista y devuelve `None`. `taches = taches.append(...)` sustituiría tu variable por `None`.

## Extraer parte de la lista

Un corte separa el inicio y el final mediante dos puntos; el final queda excluido.

```python
notes = [12, 15, 9, 18]
premieres_notes = notes[0:2]

print(premieres_notes)
assert premieres_notes == [12, 15]
```

`notes[:2]` empieza al principio y `notes[2:]` llega hasta el final. El corte crea una lista nueva, pero la copia es superficial: los objetos modificables internos pueden seguir compartidos.

## Recorrer con un contador

`enumerate` proporciona un contador y el elemento de cada vuelta.

```python
etapes = ["Comprendre", "Essayer", "Construire"]

for numero, etape in enumerate(etapes, start=1):
    print(f"{numero}. {etape}")
```

Muestra tres pasos numerados del `1` al `3`, sin actualizar manualmente un contador.

## Pruébalo por tu cuenta

Crea una lista de tres nombres, añade un cuarto y muestra solo los dos primeros. Comprueba con `len` que la lista completa conserva cuatro elementos. Consulta las [estructuras de datos](https://docs.python.org/es/3.13/tutorial/datastructures.html) y continúa con las [funciones](/es/cours/fonctions-python/).
