---
title: "Variabel dan tipe data Python"
description: "Pelajari variabel Python, str, int, float dan bool, perhitungan, konversi teks menjadi angka serta latihan dengan contoh teruji."
category: cours
label: "Pelajaran 02 · Variabel"
minutes: 7
order: 2
published: 2026-12-09
updated: 2026-12-09
related: [conditions-python, listes-python, input-python]
locale: id
translationKey: variables-types-python
---
Variabel adalah nama yang dihubungkan dengan suatu nilai. Penugasan memakai `=` dan memungkinkan nilai digunakan kembali.

## Membuat dan membaca variabel

Contoh menampilkan Lina lalu 24. Tanda kutip membatasi teks, bukan nama variabel. Gunakan nama jelas seperti `prix_unitaire`; nama peka huruf besar/kecil, boleh berisi huruf, angka dan garis bawah, tetapi tidak diawali angka.

```python
prenom = "Lina"
age = 24
print(prenom)
print(age)
```

## Mengenali tipe umum

`str` menyimpan teks, `int` bilangan bulat, `float` bilangan titik mengambang, dan `bool` bernilai `True` atau `False`. Dalam kode, desimal memakai titik. `type` memeriksa tipe sebuah objek.

```python
produit = "carnet"
quantite = 2
prix = 4.5
disponible = True

print(type(produit).__name__)
print(type(quantite).__name__)
print(type(prix).__name__)
print(type(disponible).__name__)
```

## Menghitung dengan variabel

Contoh menghasilkan `Total à payer = 9.00 euros`. Operator `+`, `-`, `*`, `/` melakukan aritmetika. Kurung memperjelas urutan. F-string menyisipkan ekspresi; `.2f` menampilkan dua angka desimal.

```python
quantite = 2
prix_unitaire = 4.5
total = quantite * prix_unitaire

print(f"Total à payer = {total:.2f} euros")
```

## Mengonversi nilai

Teks `"12"` berbeda dari angka `12`. `int` mengubah teks bilangan bulat sebelum penjumlahan, sehingga hasilnya 15. `int("douze")` menimbulkan `ValueError`; `float("4.50")` menerima titik desimal. Gunakan `decimal` bila model memerlukan desimal tepat.

```python
quantite_texte = "12"
quantite = int(quantite_texte)
print(quantite + 3)
```

## Latihan pertama Anda

Hitung 20 menit per hari selama 7 hari: hasilnya 140. Baca [pengantar resmi](https://docs.python.org/3.13/tutorial/introduction.html), lalu pelajari [percabangan](/id/cours/conditions-python/).
