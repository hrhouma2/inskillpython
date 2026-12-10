---
title: "List atau tuple Python: mana yang dipilih?"
description: "Bandingkan list dan tuple Python berdasarkan perubahan data, unpacking, salinan dangkal dan penggunaan sebagai kunci dictionary."
category: tutoriels
label: "Tutorial · Memilih koleksi"
minutes: 9
order: 12
published: 2026-12-09
updated: 2026-12-09
related: [tuples-python, listes-python]
locale: id
translationKey: liste-ou-tuple-python
---
Pilih list untuk menambah, menghapus atau mengganti elemen. Pilih tuple untuk nilai terkait dengan posisi tetap, misalnya koordinat. Keduanya berurutan, menerima duplikat dan mendukung indeks.

## Membandingkan operasi

Buat list `[3, 8]` atau tuple `(3, 8)`. Keduanya mendukung indeks 0 dan unpacking. List mendukung penugasan indeks serta append; tuple membutuhkan objek baru. List tidak bisa menjadi kunci dict; tuple bisa jika semua elemennya hashable. Imutabilitas posisi tidak menjamin objek bersarang tidak berubah.


## List untuk koleksi yang berubah

append menambah tugas; pop menghapus dan mengembalikan tugas selesai. Keduanya mengubah list. Salin terlebih dahulu bila struktur awal harus dipertahankan.

```python
a_etudier = ["variables", "boucles"]
a_etudier.append("fonctions")
terminee = a_etudier.pop(0)

assert terminee == "variables"
assert a_etudier == ["boucles", "fonctions"]
```

## Tuple untuk nilai berkelompok

Dua koordinat menyatakan satu posisi; unpacking menamai masing-masing peran. Fungsi mengembalikan tuple baru sehingga depart tidak berubah. dataclass dapat memperjelas model dengan banyak komponen.

```python
def deplacer(position, decalage):
    x, y = position
    dx, dy = decalage
    return x + dx, y + dy

depart = (3, 8)
arrivee = deplacer(depart, (2, -1))

assert arrivee == (5, 7)
assert depart == (3, 8)
```

## Imutabilitas dan objek bersarang

Tuple dapat menyimpan list yang masih dapat berubah. Referensi tiap posisi tetap sama. Tuple dengan list tidak dapat menjadi kunci dictionary.

```python
profil = ("Lina", ["variables"])
profil[1].append("boucles")

assert profil == ("Lina", ["variables", "boucles"])
```

## Pasangan sebagai kunci

Tuple dua integer dapat menjadi kunci sel kisi karena integer hashable. Sifat elemen sama pentingnya dengan wadah luar.

```python
cases = {(2, 4): "départ", (5, 7): "arrivée"}
assert cases[(2, 4)] == "départ"

cle = ("cours", ["python"])
try:
    hash(cle)
except TypeError:
    print("La clé contient un élément non hachable")
```

## Konversi dan salinan dangkal

tuple(list) dan list(tuple) membuat wadah luar baru, tetapi objek bersarang tetap dapat dipakai bersama. Salinan mendalam mungkin diperlukan bila model menuntut independensi dan objek mendukungnya.

```python
liste = [[1, 2], [3, 4]]
tuple_converti = tuple(liste)
liste[0].append(5)

assert tuple_converti[0] == [1, 2, 5]
assert tuple_converti[0] is liste[0]
```

## Memilih untuk program Anda

List cocok untuk belanja, antrean tugas atau data yang bertambah; tuple untuk koordinat, dimensi atau beberapa hasil sekaligus. Dasarkan pilihan pada makna dan operasi; ukur performa pada data nyata bila menjadi kendala. Lihat [urutan](https://docs.python.org/3.13/library/stdtypes.html#sequence-types-list-tuple-range), [list](/id/cours/listes-python/) dan [tuple](/id/cours/tuples-python/).
