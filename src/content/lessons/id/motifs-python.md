---
title: "Pola Python: 40 latihan perulangan dengan solusi"
description: "Latih Python lewat 40 pola segitiga, piramida, belah ketupat, angka dan huruf dengan hasil, algoritma dan solusi teruji."
category: exercices
label: "Lokakarya · Perulangan bersarang"
minutes: 70
order: 21
published: 2026-12-09
updated: 2026-12-09
related: [boucles-python, python-reference-complete]
locale: id
translationKey: motifs-python
---
Bangun pola baris demi baris. Satu loop menentukan baris, aturan lain menentukan karakternya. Prediksi hasil sebelum membuka solusi. Gunakan tinggi kecil agar mudah diperiksa.

Keluarga bentuk terinspirasi [koleksi PYnative](https://pynative.com/print-pattern-python-examples/); algoritma dan variasi ditulis untuk situs ini. Pelajari range, string dan comprehension di [referensi lengkap](/id/guides/python-reference-complete/).

## Cara menyelesaikan pola

Tentukan tinggi, lebar tiap baris dan spasi di sebelah kiri. Gambar kisi bila perlu. Definisikan satu baris sebelum mengulang aturannya.

Solusi menyimpan baris pada `lignes`, lalu memakai `"\n".join(lignes)`. Memisahkan data dari tampilan memudahkan tes. Baris angka memisahkan nilai dengan spasi; pola gambar juga memakai spasi sebagai bagian bentuk. Blok kode dan algoritma mempertahankan nama serta komentar asli.

## Segitiga membesar

Lebar bertambah satu karakter pada setiap baris.

```text
#
##
###
####
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Segitiga mengecil

Kunjungi lebar dalam urutan terbalik.

```text
####
###
##
#
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Segitiga rata kanan

Spasi awal menggantikan karakter yang belum ada.

```text
   #
  ##
 ###
####
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Segitiga terbalik rata kanan

Pertahankan tepi kanan sambil mengurangi lebar.

```text
####
 ###
  ##
   #
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Piramida terpusat

Lebar ganjil menjaga sumbu tengah.

```text
   #
  ###
 #####
#######
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Piramida terbalik

Gunakan lebar yang sama dalam urutan menurun.

```text
#######
 #####
  ###
   #
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Belah ketupat padat

Jarak dari tengah menentukan lebar baris.

```text
   #
  ###
 #####
#######
 #####
  ###
   #
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Belah ketupat berongga

Tempatkan karakter pada kedua tepi baris.

```text
   #
  # #
 #   #
#     #
 #   #
  # #
   #
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Jam pasir

Lebar mengecil menuju tengah, lalu membesar.

```text
#######
 #####
  ###
   #
  ###
 #####
#######
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Dua segitiga bersebelahan

Bangun dua kelompok sama dengan pemisah spasi.

```text
#        #
##      ##
###    ###
####  ####
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Sayap simetris

Panjang setengah bentuk naik lalu turun.

```text
#
##
###
####
###
##
#
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Sayap simetris rata kanan

Gabungkan perubahan panjang dengan perataan kanan.

```text
   #
  ##
 ###
####
 ###
  ##
   #
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Persegi padat

Kedua loop mengunjungi kisi berdimensi tetap.

```text
####
####
####
####
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Bingkai persegi

Hanya sel tepi yang diberi karakter.

```text
####
#  #
#  #
####
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Papan selang-seling

Paritas jumlah koordinat menentukan karakter bergantian.

```text
#.#.#.
.#.#.#
#.#.#.
.#.#.#
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Diagonal bersilangan

Periksa diagonal utama dan diagonal lawannya.

```text
#   #
 # # 
  #  
 # # 
#   #
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Nomor baris berulang

Nomor baris menentukan nilai sekaligus panjang.

```text
1
2 2
3 3 3
4 4 4 4
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Segitiga urutan naik

Tiap baris mulai dari satu dan berakhir lebih jauh.

```text
1
1 2
1 2 3
1 2 3 4
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Urutan naik terbalik

Batas akhir berkurang setiap baris.

```text
1 2 3 4
1 2 3
1 2
1
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Nilai tetap dengan lebar mengecil

Ulangi satu digit dengan jumlah yang berubah.

```text
7 7 7 7
7 7 7
7 7
7
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Nilai naik dengan lebar mengecil

Nilai baris naik ketika lebarnya turun.

```text
1 1 1 1
2 2 2
3 3
4
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Nilai dan lebar menurun

Nilai yang tampil sesuai lebar tersisa.

```text
4 4 4 4
3 3 3
2 2
1
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Bilangan ganjil dengan while

Penghitung mengatur tinggi dan rumus membuat bilangan ganjil.

```text
1
3 3
5 5 5
7 7 7 7
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Bilangan genap

Kalikan nomor baris dengan dua.

```text
2
4 4
6 6 6
8 8 8 8
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Urutan menurun

Tiap baris menghitung dari nomornya hingga satu.

```text
1
2 1
3 2 1
4 3 2 1
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Hitung mundur terpotong

Angka pertama tetap, jumlah elemen menurun.

```text
9 8 7 6
9 8 7
9 8
9
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Segitiga Floyd

Penghitung berlanjut dari baris sebelumnya.

```text
1
2 3
4 5 6
7 8 9 10
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Segitiga Pascal

Koefisien binomial membangun tiap tingkat.

```text
1
1 1
1 2 1
1 3 3 1
1 4 6 4 1
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Persegi angka

Ulangi urutan kolom yang sama pada tiap baris.

```text
1 2 3 4
1 2 3 4
1 2 3 4
1 2 3 4
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Tabel perkalian

Sel berisi hasil kali koordinatnya.

```text
1 2 3 4
2 4 6 8
3 6 9 12
4 8 12 16
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Piramida kelipatan

Nomor baris membatasi jumlah perkalian.

```text
1
2 4
3 6 9
4 8 12 16
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Pangkat berurutan

Nomor kolom menjadi eksponen.

```text
1
1 2
1 2 4
1 2 4 8
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Angka bercermin

Urutan naik menuju tengah lalu turun.

```text
1
1 2 1
1 2 3 2 1
1 2 3 4 3 2 1
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Segitiga huruf

Ubah posisi alfabet menjadi karakter.

```text
A
A B
A B C
A B C D
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Huruf berulang

Baris memilih huruf, lebar menentukan pengulangannya.

```text
A
B B
C C C
D D D D
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Awalan kata

Slice yang membesar membuka kata sedikit demi sedikit.

```text
C
CO
COD
CODE
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Piramida alfabet terpusat

Pusatkan urutan huruf dengan panjang ganjil.

```text
   A
  ABC
 ABCDE
ABCDEFG
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Kisi pseudoacak yang dapat diulang

Seed lokal menetapkan urutan pilihan acak.

```text
2 6 6 4
7 3 7 8
2 8 8 3
0 0 5 9
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Segitiga campuran

Gilir angka dan simbol berdasarkan kolom.

```text
1
1 #
1 # 3
1 # 3 #
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Sayap angka ganda

Dua kelompok angka mengapit spasi tengah.

```text
1        1
12      21
123    321
1234  4321
```

<details><summary>Lihat solusi beserta penjelasan</summary>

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

Ubah tinggi atau nilai berulang dan periksa prediksi baru Anda.

</details>

## Dari gambar menjadi program

Ubah tiga pola menjadi fungsi yang menerima tinggi dan mengembalikan list string. Tentukan arti tinggi nol dan negatif, lalu periksa beberapa baris dengan assert.

Segitiga tinggi empat memiliki empat baris. Piramida padat tinggi empat berakhir dengan tujuh simbol. Lebar belah ketupat simetris di sekitar baris tengah. Sifat ini membantu menguji tanpa membandingkan semua karakter secara manual.

Lanjutkan ke [latihan for](/id/exercices/boucle-for-python/) atau [referensi Python](/id/guides/python-reference-complete/).
