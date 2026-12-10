---
title: "Tiga latihan for Python dengan solusi"
description: "Latih perulangan for Python melalui menampilkan nama, menjumlahkan penjualan dan menghitung jumlah barang CSV, dengan petunjuk serta solusi."
category: exercices
label: "Latihan · Perulangan for"
minutes: 15
order: 9
published: 2026-12-09
updated: 2026-12-09
related: [boucles-python, lire-csv-point-virgule-python]
locale: id
translationKey: boucle-for-python
---
Gunakan Python 3 dan pustaka standar. Buat berkas .py dan coba sebelum membuka solusi. Tinjau [perulangan](/id/cours/boucles-python/) jika diperlukan.

## Latihan 1 — tampilkan setiap nama

Tampilkan Lina, Sam dan Noé satu per baris dalam urutan yang sama. Petunjuk: `for prenom in prenoms` dan print di dalam blok. Variabel menerima elemen berikutnya sehingga print berjalan tiga kali.

<details><summary>Lihat solusi dan hasil</summary>

```python
prenoms = ["Lina", "Sam", "Noé"]

for prenom in prenoms:
    print(prenom)
```

</details>

## Latihan 2 — hitung total

Jumlahkan `[12, 8, 15, 5]`, lalu tampilkan 40 sekali. Petunjuk: mulai `total = 0` sebelum loop. Total menjadi 12, 20, 35, 40. Inisialisasi di dalam loop akan menghapus kemajuan; list kosong harus memberi nol.

<details><summary>Lihat solusi dan hasil</summary>

```python
ventes = [12, 8, 15, 5]
total = 0

for vente in ventes:
    total += vente

print(total)
assert total == 40
```

</details>

## Latihan 3 — jumlahkan unit CSV

Dua buku catatan dan tiga pena berjumlah 5 unit. Gunakan `csv.DictReader` dengan `delimiter=";"`, ubah quantite memakai int dan jumlahkan. Dua baris data berbeda dari lima unit barang. Contoh mandiri memakai memori; [unduh CSV](/exemples/ventes.csv) dan baca [tutorial berkas](/id/tutoriels/lire-csv-point-virgule-python/).

<details><summary>Lihat solusi dan hasil</summary>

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

</details>

## Periksa pemahaman

Tambahkan baris dengan jumlah 4: hasilnya 9. Uji nol, list kosong dan satu elemen. Bungkus penjumlahan sebagai [fungsi](/id/cours/fonctions-python/).
