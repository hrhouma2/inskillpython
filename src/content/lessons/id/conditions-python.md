---
title: "Percabangan Python dengan if, elif dan else"
description: "Gunakan perbandingan, operator Boolean serta if, elif dan else untuk mengambil keputusan dan menguji nilai batas dalam Python."
category: cours
label: "Pelajaran 03 · Percabangan"
minutes: 7
order: 3
published: 2026-12-09
updated: 2026-12-09
related: [boucles-python, indentation-python]
locale: id
translationKey: conditions-python
---
Percabangan memilih instruksi berdasarkan benar atau salahnya suatu ekspresi, misalnya untuk nilai ujian atau jumlah stok.

## Menulis kondisi if

`score >= 50` bernilai True sehingga blok dijalankan. Akhiri baris kondisi dengan titik dua dan indentasikan blok empat spasi. Perbandingan memakai `==`, `!=`, `<`, `>`, `<=`, `>=`; penugasan memakai `=`.

```python
score = 75

if score >= 50:
    print("Exercice réussi")
```

## Menambahkan else

Hasil contoh adalah `Produit épuisé`. Tepat satu dari dua blok dijalankan. Sejajarkan `else` dengan `if`.

```python
stock = 0

if stock > 0:
    print("Produit disponible")
else:
    print("Produit épuisé")
```

## Memeriksa beberapa kasus dengan elif

Python memilih cabang benar pertama. Contoh mencetak `Prenez une veste`. Cabang kedua baru diperiksa setelah yang pertama salah; suhu sudah sekurangnya 10. Perhatikan urutan agar kondisi umum tidak menutupi kondisi khusus.

```python
temperature = 18

if temperature < 10:
    print("Prenez un manteau")
elif temperature < 20:
    print("Prenez une veste")
else:
    print("Une tenue légère suffit")
```

## Menggabungkan kondisi

`and` memerlukan kedua kondisi benar, `or` minimal satu, dan `not` membalik nilai kebenaran. Contoh menghasilkan `Accès autorisé`. Boolean dapat diperiksa langsung: `if inscription_validee`.

```python
age = 22
inscription_validee = True

if age >= 18 and inscription_validee:
    print("Accès autorisé")
```

## Menguji batas

Untuk `score >= 50`, uji 49, 50 dan 51. Buat aturan ongkir gratis untuk belanja minimal 50. Baca [if](https://docs.python.org/3.13/tutorial/controlflow.html#if-statements), lalu lanjut ke [perulangan](/id/cours/boucles-python/).
