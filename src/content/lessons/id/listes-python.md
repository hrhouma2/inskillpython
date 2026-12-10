---
title: "List Python: membuat dan mengakses elemen"
description: "Pelajari list Python, indeks, append, len, slicing dan enumerate dengan contoh teruji serta latihan praktis."
category: cours
label: "Pelajaran 05 · List"
minutes: 7
order: 5
published: 2026-12-09
updated: 2026-12-09
related: [fonctions-python, boucle-for-python, dictionnaires-python]
locale: id
translationKey: listes-python
---
List menyimpan elemen berurutan yang bisa dibaca, ditambah, diganti dan dihapus. Buat list dengan kurung siku.

## Membuat list dan membaca elemen

Indeks pertama 0; -1 membaca elemen terakhir. Contoh mencetak Python, Rust dan panjang 3. Indeks positif yang tersedia adalah 0, 1, 2; indeks 3 memicu `IndexError`.

```python
langages = ["Python", "JavaScript", "Rust"]

print(langages[0])
print(langages[-1])
print(len(langages))
```

## Menambah dan mengubah elemen

`append` menambah satu elemen di akhir; penugasan indeks mengganti elemen. `append` mengubah list dan mengembalikan `None`; jangan menugaskan hasilnya kembali ke variabel list.

```python
taches = ["installer Python", "lire la leçon"]
taches.append("écrire un programme")
taches[1] = "pratiquer les listes"

print(taches)
assert len(taches) == 3
```

## Mengambil sebagian list

Slice memakai `[awal:akhir]` dengan akhir tidak disertakan. `notes[:2]` mengambil dua elemen pertama dan `notes[2:]` sisanya. List baru adalah salinan dangkal: objek bersarang dapat tetap dipakai bersama.

```python
notes = [12, 15, 9, 18]
premieres_notes = notes[0:2]

print(premieres_notes)
assert premieres_notes == [12, 15]
```

## Mengunjungi elemen dengan nomor

`enumerate(..., start=1)` memberikan nomor dan elemen sekaligus. Tiga langkah diberi nomor 1 sampai 3 tanpa mengubah penghitung sendiri.

```python
etapes = ["Comprendre", "Essayer", "Construire"]

for numero, etape in enumerate(etapes, start=1):
    print(f"{numero}. {etape}")
```

## Coba sendiri

Buat tiga nama, tambahkan yang keempat dan tampilkan dua pertama. `len` list lengkap tetap 4. Baca [struktur data](https://docs.python.org/3.13/tutorial/datastructures.html) dan lanjut ke [fungsi](/id/cours/fonctions-python/).
