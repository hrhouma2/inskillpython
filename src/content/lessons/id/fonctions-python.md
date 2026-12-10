---
title: "Fungsi Python dengan def dan return"
description: "Tulis fungsi Python dengan parameter, return, argumen bernama dan pengujian sederhana. Pahami perbedaan menampilkan dan mengembalikan hasil."
category: cours
label: "Pelajaran 06 · Fungsi"
minutes: 8
order: 6
published: 2026-12-09
updated: 2026-12-09
related: [lire-csv-point-virgule-python, boucle-for-python]
locale: id
translationKey: fonctions-python
---
Fungsi mengelompokkan instruksi dengan nama agar logika dapat dipanggil kembali tanpa disalin.

## Mendefinisikan dan memanggil fungsi

`def` mendefinisikan fungsi, `prenom` menerima argumen, dan `return` mengembalikan hasil. Definisi tidak menjalankan isi; `saluer("Lina")` memanggilnya dan menghasilkan `Bonjour Lina !`.

```python
def saluer(prenom):
    return f"Bonjour {prenom} !"

message = saluer("Lina")
print(message)
```

## Membedakan print dan return

`print` menampilkan nilai; `return` memberikan objek kepada pemanggil dan mengakhiri panggilan. Fungsi yang hanya mencetak secara implisit mengembalikan `None`, sehingga hasilnya tidak dapat langsung dipakai untuk penjumlahan berikutnya.

```python
def calculer_total(quantite, prix_unitaire):
    return quantite * prix_unitaire

total = calculer_total(3, 4)
total_avec_livraison = total + 5

print(total_avec_livraison)
assert total_avec_livraison == 17
```

## Memilih parameter yang jelas

Argumen bernama memperjelas maksud. `taux` memiliki nilai bawaan yang bisa diganti. Contoh menghasilkan 90.0 dan 80.0; tarif dinyatakan antara 0 dan 1.

```python
def prix_remise(prix, taux=0.10):
    return prix * (1 - taux)

print(prix_remise(prix=100))
print(prix_remise(prix=100, taux=0.20))
```

## Menguji fungsi

Uji masukan biasa dan batas. Penghitung dibuat di dalam fungsi sehingga setiap panggilan dimulai dari nol. Contoh mengasumsikan daftar angka yang dapat dibandingkan dengan 10.

```python
def compter_reussites(notes):
    total = 0
    for note in notes:
        if note >= 10:
            total += 1
    return total

assert compter_reussites([8, 10, 15]) == 2
assert compter_reussites([]) == 0
print("Les deux vérifications passent")
```

## Program berikutnya

Buat fungsi penjumlah penjualan; uji `[12, 8, 15, 5]` dan list kosong. Baca [fungsi](https://docs.python.org/3.13/tutorial/controlflow.html#defining-functions), lalu coba [membaca CSV](/id/tutoriels/lire-csv-point-virgule-python/).
