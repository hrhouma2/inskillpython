---
title: "Kelas dan objek Python melalui contoh praktis"
description: "Buat kelas Python dengan class, __init__, self, atribut dan metode untuk melacak kemajuan belajar serta memahami instance yang independen."
category: tutoriels
label: "Tutorial · Pemrograman berorientasi objek"
minutes: 10
order: 10
published: 2026-12-09
updated: 2026-12-09
related: [fonctions-python, listes-python]
locale: id
translationKey: classes-objets-python
---
Kelas mendefinisikan objek dengan data berupa atribut dan operasi berupa metode. Instance adalah objek yang dibuat dari kelas. Progression melacak nama peserta dan pelajaran selesai. Pelajari [fungsi](/id/cours/fonctions-python/) dan [list](/id/cours/listes-python/).

## Membuat kelas dan instance

Hasilnya Lina lalu `[]`. `class` mendefinisikan kelas; `Progression("Lina")` membuat instance. Python memanggil `__init__` untuk menyiapkan data dan memberikan instance sebagai self. `self.prenom` milik objek tersebut.

```python
class Progression:
    def __init__(self, prenom):
        self.prenom = prenom
        self.lecons_terminees = []

progression = Progression("Lina")
print(progression.prenom)
print(progression.lecons_terminees)
```

## Menambahkan metode

Metode adalah fungsi dalam kelas yang menerima instance. `terminer` menghindari judul ganda, `nombre_lecons` menghitung judul dan menghasilkan 2. Pada `progression.terminer("Variables")`, Python memberikan instance secara otomatis.

```python
class Progression:
    def __init__(self, prenom):
        self.prenom = prenom
        self.lecons_terminees = []

    def terminer(self, lecon):
        if lecon not in self.lecons_terminees:
            self.lecons_terminees.append(lecon)

    def nombre_lecons(self):
        return len(self.lecons_terminees)

progression = Progression("Lina")
progression.terminer("Variables")
progression.terminer("Boucles")
progression.terminer("Variables")

print(progression.nombre_lecons())
assert progression.nombre_lecons() == 2
```

## Menjaga data instance tetap terpisah

`self.lecons_terminees = []` di __init__ membuat list baru untuk tiap peserta. List langsung pada tubuh kelas dapat dipakai bersama. Buat dua instance dan pastikan perubahan pertama tidak memengaruhi kedua.


## Memilih fungsi atau kelas

Fungsi cocok untuk pemrosesan dengan masukan eksplisit. Kelas berguna ketika beberapa operasi berbagi keadaan yang berkembang. Mulai sederhana; gunakan komposisi, enkapsulasi atau pewarisan ketika ada kebutuhan nyata.


## Mengembangkan latihan

Tambahkan recommencer untuk mengosongkan daftar. Uji kosong, dua pelajaran dan judul berulang. Baca [kursus kelas berbahasa Prancis](https://archambaultv.github.io/programmation-python/docs/category/classes) atau [tutorial resmi](https://docs.python.org/3.13/tutorial/classes.html).
