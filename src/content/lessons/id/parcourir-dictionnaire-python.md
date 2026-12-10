---
title: "Mengunjungi dictionary Python dengan items"
description: "Gunakan items untuk mengunjungi kunci dan nilai dictionary Python, memfilter data serta mengendalikan loop dengan continue dan break."
category: tutoriels
label: "Tutorial · Dictionary"
minutes: 7
order: 11
published: 2026-12-09
updated: 2026-12-09
related: [boucles-python, boucle-for-python]
locale: id
translationKey: parcourir-dictionnaire-python
---
Dictionary menghubungkan kunci dan nilai, misalnya produk dengan stoknya. items mengunjungi keduanya bersama-sama.

## Membaca pasangan kunci dan nilai

Hasilnya carnet = 8, stylo = 0, classeur = 3. Setiap pasangan dibongkar ke produit dan quantite. Loop langsung hanya memberi kunci; values memberi nilai.

```python
stock = {"carnet": 8, "stylo": 0, "classeur": 3}

for produit, quantite in stock.items():
    print(f"{produit} = {quantite}")
```

## Memfilter saat iterasi

Kondisi memilih produk tersedia: carnet dan classeur. Dictionary kosong tidak menghasilkan iterasi. Letakkan kondisi dekat operasi yang dikendalikannya.

```python
stock = {"carnet": 8, "stylo": 0, "classeur": 3}

for produit, quantite in stock.items():
    if quantite > 0:
        print(produit)
```

## Melewati elemen dengan continue

continue menghentikan iterasi saat ini dan memulai berikutnya. Ketika pena ditemukan, program melewatinya sehingga tidak ditambahkan.

```python
stock = {"carnet": 8, "stylo": 0, "classeur": 3}
disponibles = []

for produit, quantite in stock.items():
    if quantite == 0:
        continue
    disponibles.append(produit)

print(disponibles)
assert disponibles == ["carnet", "classeur"]
```

## Menghentikan pencarian dengan break

break keluar dari loop terdekat. None awal menandakan belum ada hasil. Jika beberapa produk habis, hasilnya produk pertama sesuai urutan penyisipan.

```python
stock = {"carnet": 8, "stylo": 0, "classeur": 3}
produit_epuise = None

for produit, quantite in stock.items():
    if quantite == 0:
        produit_epuise = produit
        break

print(produit_epuise)
assert produit_epuise == "stylo"
```

## Menghindari perubahan kunci saat iterasi

Menambah atau menghapus kunci dapat menimbulkan kesalahan. Kumpulkan kunci terlebih dahulu dan hapus dalam putaran kedua. Baca [teknik perulangan](https://docs.python.org/3.13/tutorial/datastructures.html#looping-techniques), lalu [latihan for](/id/exercices/boucle-for-python/).
