---
title: "Tuple Python: membuat, mengakses dan unpacking"
description: "Pahami tuple kosong dan satu elemen, indeks, slicing, unpacking, imutabilitas, hashability dan pengembalian beberapa hasil di Python."
category: cours
label: "Pelajaran 07 · Tuple"
minutes: 9
order: 7
published: 2026-12-09
updated: 2026-12-09
related: [listes-python, python-reference-complete]
locale: id
translationKey: tuples-python
---
Tuple adalah urutan dengan posisi tetap setelah dibuat, cocok untuk dimensi, koordinat atau hasil pengukuran yang berhubungan.

## Membuat tuple kosong atau berisi

Tuple satu elemen memerlukan koma: `(1280,)`. `(1280)` tetap integer. `dimensions = 1280, 720` juga membentuk tuple; kurung sering memperjelas pengelompokan.

```python
vide = ()
dimensions = (1280, 720)
une_valeur = (1280,)

assert isinstance(vide, tuple)
assert len(dimensions) == 2
assert isinstance(une_valeur, tuple)
```

## Membaca elemen dan slice

Indeks mulai dari nol; indeks negatif dihitung dari akhir. Slice mengecualikan batas akhir dan menghasilkan tuple baru. `count` menghitung kemunculan; `index` mencari posisi pertama dan memicu `ValueError` jika tidak ditemukan.

```python
mesures = (12, 18, 25, 31)

assert mesures[0] == 12
assert mesures[-1] == 31
assert mesures[1:3] == (18, 25)
assert len(mesures) == 4
assert 25 in mesures
```

## Memahami imutabilitas

Penugasan `mesures[0]` memicu `TypeError`. Penggabungan dengan `(40,)` membuat tuple baru. List di dalam tuple tetap dapat berubah. Agar tuple dapat menjadi kunci dictionary, semua elemennya harus hashable; list tidak memenuhi syarat.

```python
commande = ("carnet", ["bleu"])
commande[1].append("vert")

assert commande[1] == ["bleu", "vert"]
```

## Membongkar nilai dengan unpacking

Jumlah nama harus cocok dengan jumlah elemen. Nama bertanda bintang menampung sisanya sebagai list. Tukar nilai dengan `largeur, hauteur = hauteur, largeur`.

```python
dimensions = (1280, 720)
largeur, hauteur = dimensions
assert largeur == 1280
assert hauteur == 720

premier, *milieu, dernier = (3, 6, 9, 12)
assert premier == 3
assert milieu == [6, 9]
assert dernier == 12
```

## Mengembalikan beberapa hasil

Ekspresi `return` membentuk tuple yang bisa disimpan utuh atau dibongkar pemanggil. Untuk banyak komponen, struktur bernama atau kelas dapat menjelaskan maknanya.

```python
def analyser(notes):
    if not notes:
        raise ValueError("Au moins une note est nécessaire")
    return min(notes), max(notes)

minimum, maximum = analyser([13, 8, 17])
assert (minimum, maximum) == (8, 17)
```

## Konversi list dan tuple

`tuple(list)` dan `list(tuple)` menyalin struktur luar secara dangkal; referensi objek bersarang dapat tetap bersama.

```python
initial = (2, 4)
modifiable = list(initial)
modifiable.append(6)
final = tuple(modifiable)

assert initial == (2, 4)
assert final == (2, 4, 6)
```

## Latihan

Bandingkan [list dan tuple](/id/tutoriels/liste-ou-tuple-python/). Buat fungsi perpindahan dari `(1, 4)` ke `(5, 9)` yang menghasilkan `(4, 5)`; uji titik identik. Baca [Python Doctor](https://python.doctor/page-apprendre-tuples-tuple-python) dan [dokumentasi tuple](https://docs.python.org/3.13/tutorial/datastructures.html#tuples-and-sequences).
