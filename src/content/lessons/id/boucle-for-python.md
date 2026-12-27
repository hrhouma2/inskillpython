---
title: "Tiga latihan for Python dengan solusi"
description: "Latih perulangan for Python melalui menampilkan nama, menjumlahkan penjualan dan menghitung jumlah barang CSV, dengan petunjuk serta solusi."
category: exercices
label: "Latihan · Perulangan for"
minutes: 20
order: 9
published: 2026-12-09
updated: 2026-12-26
related: [boucles-python, lire-csv-point-virgule-python]
locale: id
translationKey: boucle-for-python
---
Gunakan Python 3 dan pustaka standar. Buat berkas .py dan coba sebelum membuka solusi. Tinjau [perulangan](/id/cours/boucles-python/) jika diperlukan.

## Latihan 1 — tampilkan setiap nama

Empat pendaftaran lokakarya masuk berurutan. Cetak tanda pengenal bernomor untuk setiap nama yang terisi. Lewati isian kosong dan pertahankan nama yang sama. Berapa nomor Jo?

`[" Ana ", "  ", "Jo", "Ana"]`

<details><summary>Petunjuk</summary>

Pakai `strip()` sebelum memutuskan apakah penghitung perlu dinaikkan.

</details>

<details><summary>Lihat solusi dan hasil</summary>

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

Jo mendapat nomor 2. Isian kedua hanya berisi spasi. Jika Jo mendapat 3, Anda menghitung baris. Naikkan penghitung saat mencetak kartu. Ada dua peserta bernama Ana.

</details>

## Latihan 2 — hitung total

Kasir mencatat empat penjualan di halaman utama lalu mengembalikan 8 kepada pelanggan. Hitung saldo sebelum dan sesudah pengembalian. Bagaimana jika tidak ada transaksi?

`[12, 8, 15, 5]`

<details><summary>Petunjuk</summary>

Tulis [fungsi](/id/cours/fonctions-python/) yang dimulai dari nol setiap kali dipanggil. Gunakan angka negatif untuk pengembalian dan simpan daftar awal.

</details>

<details><summary>Lihat solusi dan hasil</summary>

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

Saldo berubah menjadi `12 → 20 → 35 → 40 → 32`. Jika hasilnya −8, periksa apakah total diatur ulang di dalam perulangan. Jika 48, periksa tandanya. Daftar kosong dan pengembalian tunggal diuji terpisah.

</details>

## Latihan 3 — jumlahkan unit CSV

Kasir mencatat dua baris penjualan. Perlu menyiapkan dua barang atau lima? Ekstrak ZIP dan letakkan [ventes.csv](/exemples/ventes.csv) di samping `exemple-03.py`. Hitung unit tanpa menggunakan harga.

<details><summary>Petunjuk</summary>

Lihat pemisah di [tutorial CSV](/id/tutoriels/lire-csv-point-virgule-python/). Ubah setiap `quantite` menjadi bilangan bulat sebelum menjumlahkannya.

</details>

<details><summary>Lihat solusi dan hasil</summary>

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

Dua buku dan tiga pena berarti lima barang. Pengujian memakai data terpisah. Pemanggilan terakhir membaca berkas asli sehingga Anda bisa mengubah salinannya tanpa mengganggu pengujian.

</details>

## Periksa pemahaman

Tambahkan baris berikut di akhir CSV, simpan, lalu jalankan kembali. Hasilnya 9. Ganti 4 dengan 0. Hasilnya kembali ke 5 meskipun masih ada tiga baris penjualan.

`gomme;4;0.80`

Jika hasil pertama tetap 5, tambahkan `print(chemin)` setelah mendefinisikan `chemin` untuk memeriksa lokasi berkas. Jika muncul `KeyError` untuk `quantite`, cek judul kolom dan pemisah.
