---
title: "Membaca CSV bertitik koma dengan Python"
description: "Baca CSV menggunakan DictReader dan delimiter titik koma, konversikan angka serta hitung total desimal tepat dengan pustaka standar Python."
category: tutoriels
label: "Tutorial · Berkas CSV"
minutes: 9
order: 7
published: 2026-12-09
updated: 2026-12-09
related: [boucle-for-python, fonctions-python]
locale: id
translationKey: lire-csv-point-virgule-python
---
Jika semua data CSV tampak berada dalam satu kolom, pemisah berkas mungkin titik koma sedangkan pembaca memakai koma. Modul csv memungkinkan pemisah ditentukan.

## Menyiapkan data

[Unduh ventes.csv](/exemples/ventes.csv) di sebelah skrip. Ada satu header dan dua baris penjualan, masing-masing tiga kolom. Harga memakai titik desimal. Penjualan 9.00 dan 3.60 euro memberi total 12.60.

```text
produit;quantite;prix_unitaire
carnet;2;4.50
stylo;3;1.20
```

## Membaca dengan DictReader

Gunakan `delimiter=";"`. Header menjadi nama kunci dictionary untuk setiap baris berikutnya. Hasilnya carnet 2 lalu stylo 3. Jalur berbasis skrip mencari CSV di sebelahnya. utf-8-sig menerima BOM; `newline=""` menyerahkan penanganan akhir baris kepada csv. Pilih encoding yang benar untuk berkas Anda.

```python file
import csv
from pathlib import Path

chemin = Path(__file__).with_name("ventes.csv")

with chemin.open(encoding="utf-8-sig", newline="") as fichier:
    lecteur = csv.DictReader(fichier, delimiter=";")
    for ligne in lecteur:
        print(ligne["produit"], ligne["quantite"])
```

## Mengonversi angka dan menghitung

Kolom awalnya string. Ubah kuantitas dan harga sebelum perkalian. Contoh mandiri memakai berkas dalam memori dan mencetak `Total = 12.60 euros`. Decimal mempertahankan nilai desimal jumlah tersebut secara tepat.

```python
import csv
from decimal import Decimal
from io import StringIO

donnees = "produit;quantite;prix_unitaire\ncarnet;2;4.50\nstylo;3;1.20\n"
fichier = StringIO(donnees)
total = Decimal("0")

for ligne in csv.DictReader(fichier, delimiter=";"):
    quantite = int(ligne["quantite"])
    prix = Decimal(ligne["prix_unitaire"])
    total += quantite * prix

print(f"Total = {total:.2f} euros")
assert total == Decimal("12.60")
```

## Memperbaiki kesalahan umum

KeyError pada produit: periksa fieldnames, delimiter, ejaan, spasi dan encoding. FileNotFoundError: periksa jalur dan lokasi berkas. Decimal tidak langsung menerima 4,50; ubah koma hanya bila konvensi data diketahui. Validasi kolom yang hilang atau rusak.


## Menggunakan pembaca kembali

Sesuaikan nama kolom dengan ekspor. Mulai dari dua baris yang dapat dihitung manual. Baca [csv](https://docs.python.org/3.13/library/csv.html) dan kerjakan [latihan for](/id/exercices/boucle-for-python/).
