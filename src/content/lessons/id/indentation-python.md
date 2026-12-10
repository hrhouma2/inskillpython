---
title: "Memperbaiki kesalahan indentasi Python"
description: "Pahami IndentationError dan TabError, blok yang tidak sejajar serta campuran tab dan spasi melalui contoh Python teruji."
category: tutoriels
label: "Tutorial · Penelusuran kesalahan"
minutes: 6
order: 8
published: 2026-12-09
updated: 2026-12-09
related: [conditions-python, boucles-python]
locale: id
translationKey: indentation-python
---
Indentasi menentukan blok Python. Posisi salah bisa mencegah program berjalan atau mengubah perilakunya.

## Memahami pesan kesalahan

IndentationError berarti struktur blok tidak sesuai; TabError menunjukkan campuran tab dan spasi yang ambigu. Periksa baris terkait dan baris sebelumnya.


## Membentuk blok setelah titik dua

Setelah if, for atau def, indentasikan isi empat spasi. Contoh pertama memperlihatkan struktur blok yang benar.

```python
score = 12

if score >= 10:
    print("Validé")
    print("Vous pouvez continuer")

print("Fin du programme")
```

## Menyejajarkan cabang

if dan else berada pada tingkat yang sama; isi keduanya menjorok satu tingkat. Hasil contoh `À réapprovisionner`. else yang sejajar dengan print tidak dapat dihubungkan ke if yang tepat.

```python
stock = 0

if stock > 0:
    print("En stock")
else:
    print("À réapprovisionner")
```

## Memeriksa spasi di editor

Tampilkan karakter kosong, atur Tab menjadi empat spasi dan konversikan tab lama. Pilih blok bermasalah lalu sejajarkan ulang. Simpan salinan berkas asing sebelum mengubahnya dan jalankan ulang.


## Kode valid dalam blok yang salah

Print setelah loop menampilkan total sekali. Jika dipindah ke dalam, hasilnya 2, 5, 10. Keduanya valid tetapi maknanya berbeda. Baca [PEP 8](https://peps.python.org/pep-0008/#indentation) dan ulangi [perulangan](/id/cours/boucles-python/).

```python
valeurs = [2, 3, 5]
total = 0

for valeur in valeurs:
    total += valeur

print(total)
assert total == 10
```
