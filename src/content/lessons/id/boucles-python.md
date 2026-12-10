---
title: "Perulangan for dan while dalam Python"
description: "Pelajari for, while, range dan akumulator melalui contoh teruji untuk mengunjungi daftar, mengulang instruksi dan menghitung jumlah."
category: cours
label: "Pelajaran 04 · Perulangan"
minutes: 8
order: 4
published: 2026-12-09
updated: 2026-12-09
related: [boucle-for-python, listes-python, exercices-python-debutant]
locale: id
translationKey: boucles-python
---
`for` mengunjungi elemen suatu iterable. `while` mengulangi blok selama kondisinya benar.

## Mengunjungi daftar dengan for

Setiap elemen diberikan kepada `prenom`. Blok berindentasi mencetak sapaan untuk Lina, Sam dan Noé, masing-masing pada baris berbeda. `in` menghubungkan variabel dengan koleksi.

```python
prenoms = ["Lina", "Sam", "Noé"]

for prenom in prenoms:
    print(f"Bonjour {prenom}")
```

## Mengulang dengan range

Batas akhir `range` tidak disertakan. Contoh mencetak 1, 2, 3; `range(3)` memberi 0, 1, 2. Argumen ketiga adalah langkah: `range(0, 10, 2)` memberi 0, 2, 4, 6, 8.

```python
for nombre in range(1, 4):
    print(nombre)
```

## Menghitung jumlah

Inisialisasi akumulator sebelum loop. `total += vente` menambah penjualan saat ini dan menghasilkan 40. `print` setelah loop menampilkan hasil sekali; `assert` memeriksanya. `sum(ventes)` dapat menghitung langsung.

```python
ventes = [12, 8, 15, 5]
total = 0

for vente in ventes:
    total += vente

print(total)
assert total == 40
```

## Mengulang selama kondisi benar

Penghitung menurun dari 3 ke 1, lalu program mencetak `Départ !`. Ketika mencapai nol, kondisi menjadi salah. Pastikan kondisi dapat berubah agar loop berhenti; Ctrl+C biasanya menghentikan program terminal.

```python
compteur = 3

while compteur > 0:
    print(compteur)
    compteur -= 1

print("Départ !")
```

## Tiga tantangan latihan

Kerjakan [latihan for](/id/exercices/boucle-for-python/), baca [dokumentasi range dan for](https://docs.python.org/3.13/tutorial/controlflow.html#for-statements), lalu pelajari [list](/id/cours/listes-python/).
