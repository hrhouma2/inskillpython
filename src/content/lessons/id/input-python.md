---
title: "input Python: membaca, mengonversi dan memvalidasi masukan"
description: "Baca masukan terminal Python dengan input, ubah menjadi integer, tangani kesalahan dan minta ulang nilai melalui contoh interaktif."
category: cours
label: "Pelajaran 08 · Masukan pengguna"
minutes: 12
order: 8
published: 2026-12-09
updated: 2026-12-09
related: ["variables-types-python", "exceptions-python"]
exampleInputs: {"1": " Lina \n", "2": "4\n", "4": "abc\n-1\n3\n"}
locale: id
translationKey: input-python
---
`input()` membaca satu baris terminal dan mengembalikan string. Konversikan dan periksa aturan sebelum menghitung. Pelajari [variabel](/id/cours/variables-types-python/) serta [percabangan](/id/cours/conditions-python/) terlebih dahulu.

## Membaca teks

Jalankan berkas di terminal. Pada `Name:`, ketik Lina lalu Enter; hasilnya `Hello Lina!`. `strip()` menghapus spasi di kedua ujung. Karakter baris baru akhir tidak disertakan; menekan Enter langsung dapat menghasilkan string kosong.

```python
name = input("Name: ").strip()
print(f"Hello {name}!")
```

## Mengubah masukan menjadi integer

Masukkan 4; hasilnya `Total = 12`. Tanpa `int`, `"4" * 3` menghasilkan `"444"`. `int` tidak menerima teks `"4.5"`; laporkan pecahan yang tidak diizinkan alih-alih membuangnya diam-diam.

```python
quantity = int(input("Quantity: "))
print(f"Total = {quantity * 3}")
```

## Memvalidasi sebelum menghitung

Konversi berhasil belum berarti nilai diizinkan: jumlah negatif bisa ditolak. Pisahkan fungsi validasi dari pembacaan terminal. Contoh memeriksa angka positif, nol dan empat masukan salah lalu mencetak `Validation OK`. Baca [pengecualian](/id/cours/exceptions-python/).

```python
def read_positive_integer(text):
    try:
        value = int(text.strip())
    except ValueError as error:
        raise ValueError("Enter an integer") from error
    if value < 0:
        raise ValueError("Enter zero or a positive integer")
    return value

assert read_positive_integer(" 12 ") == 12
assert read_positive_integer("0") == 0
for invalid in ["abc", "3.5", "-1", ""]:
    try:
        read_positive_integer(invalid)
    except ValueError:
        pass
    else:
        raise AssertionError("Invalid input was accepted")
print("Validation OK")
```

## Meminta ulang setelah kesalahan

Coba abc, -1, lalu 3. Dua pertama ditolak; terakhir menghasilkan `Accepted = 3`. `continue` memulai iterasi berikutnya, `break` keluar. Ctrl+C menghentikan program; akhir masukan tanpa baris memicu `EOFError`.

```python
while True:
    text = input("Quantity: ")
    try:
        quantity = int(text)
    except ValueError:
        print("An integer is required")
        continue
    if quantity < 0:
        print("The quantity must be zero or positive")
        continue
    break

print(f"Accepted = {quantity}")
```

## Kesalahan umum dan latihan

Jalankan dari terminal yang sudah terbuka jika jendela langsung tertutup. Gunakan `int` atau `float`, bukan `eval`. Tentukan konvensi koma desimal bila diperlukan. Buat validasi usia 0–120; uji batas, teks kosong dan 121, lalu sambungkan ke input. Baca [input](https://docs.python.org/3.13/library/functions.html#input).
