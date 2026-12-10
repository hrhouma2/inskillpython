---
title: "15 latihan Python pemula dengan petunjuk dan solusi"
description: "Latih hitungan, kondisi, string, perulangan, list, dictionary, fungsi dan JSON melalui 15 latihan Python teruji dengan solusi."
category: exercices
label: "Lokakarya · Dasar-dasar"
minutes: 50
order: 22
published: 2026-12-09
updated: 2026-12-09
related: ["boucle-for-python", "mini-projet-notes-json-python"]
locale: id
translationKey: exercices-python-debutant
---
Mulai dari hitungan sederhana menuju koleksi dan fungsi. Coba sebelum membuka solusi. Setiap program mandiri dan memakai pustaka standar. Unduh semua berkas melalui tombol di atas.

## Sebelum mulai

Pelajari [menjalankan berkas](/id/cours/installer-python/) dan [variabel](/id/cours/variables-types-python/), lalu [loop](/id/cours/boucles-python/), [list](/id/cours/listes-python/) dan [fungsi](/id/cours/fonctions-python/). Prediksi hasil, ubah masukan dan uji batas. Assert menyatakan asumsi solusi.

## Latihan 1 — menghitung durasi

Hitung total menit untuk 20 menit per hari selama 7 hari.

<details><summary>Petunjuk</summary>

Kalikan durasi harian dengan jumlah hari.

</details>

<details><summary>Lihat solusi beserta penjelasan</summary>

```python
minutes = 20 * 7
assert minutes == 140
print(minutes)
```

```text
140
```

Pertahankan hasil numerik sampai ditampilkan. Coba 15 menit selama 4 hari.

</details>

## Latihan 2 — konversi suhu

Ubah 25 Celsius menjadi Fahrenheit dengan C × 9 / 5 + 32.

<details><summary>Petunjuk</summary>

Simpan hasil hitungan; format hanya saat menampilkan.

</details>

<details><summary>Lihat solusi beserta penjelasan</summary>

```python
celsius = 25
fahrenheit = celsius * 9 / 5 + 32
assert fahrenheit == 77
print(f"{fahrenheit:.1f}")
```

```text
77.0
```

Uji nol Celsius yang harus menjadi 32 Fahrenheit.

</details>

## Latihan 3 — bilangan genap

Kembalikan True untuk integer genap, termasuk nol dan negatif.

<details><summary>Petunjuk</summary>

Periksa sisa pembagian dua.

</details>

<details><summary>Lihat solusi beserta penjelasan</summary>

```python
def is_even(number):
    return number % 2 == 0

assert is_even(0)
assert is_even(-4)
assert not is_even(7)
print(is_even(12))
```

```text
True
```

Boolean hasil dapat digunakan lagi dalam kondisi.

</details>

## Latihan 4 — mencari maksimum

Cari angka terbesar dari 8, 3, 12 dengan kondisi.

<details><summary>Petunjuk</summary>

Simpan kandidat terbaik dan bandingkan nilai berikutnya.

</details>

<details><summary>Lihat solusi beserta penjelasan</summary>

```python
values = [8, 3, 12]
largest = values[0]
for value in values[1:]:
    if value > largest:
        largest = value
assert largest == 12
print(largest)
```

```text
12
```

Inisialisasi mengasumsikan list tidak kosong; max juga tersedia.

</details>

## Latihan 5 — menghitung vokal

Hitung a, e, i, o, u dalam Programming tanpa membedakan kapital.

<details><summary>Petunjuk</summary>

Ubah menjadi huruf kecil dan periksa keanggotaan.

</details>

<details><summary>Lihat solusi beserta penjelasan</summary>

```python
text = "Programming"
count = 0
for letter in text.lower():
    if letter in "aeiou":
        count += 1
assert count == 3
print(count)
```

```text
3
```

Aturan ini hanya mencakup lima huruf tersebut; sesuaikan untuk alfabet lain.

</details>

## Latihan 6 — palindrom

Periksa Kayak dari dua arah dengan mengabaikan kapital dan spasi luar.

<details><summary>Petunjuk</summary>

Bandingkan string bersih dengan slice terbalik.

</details>

<details><summary>Lihat solusi beserta penjelasan</summary>

```python
def is_palindrome(text):
    normalized = text.strip().casefold()
    return normalized == normalized[::-1]

assert is_palindrome(" Kayak ")
assert not is_palindrome("Python")
print(is_palindrome("Kayak"))
```

```text
True
```

Spasi dalam dan tanda baca tetap ada; frasa perlu normalisasi tersendiri.

</details>

## Latihan 7 — jumlah positif

Jumlahkan hanya nilai positif dalam [3, -2, 0, 5].

<details><summary>Petunjuk</summary>

Tambahkan nilai ke total hanya jika lebih besar dari nol.

</details>

<details><summary>Lihat solusi beserta penjelasan</summary>

```python
values = [3, -2, 0, 5]
total = 0
for value in values:
    if value > 0:
        total += value
assert total == 8
print(total)
```

```text
8
```

List kosong dan semua-negatif harus memberi nol.

</details>

## Latihan 8 — menyaring genap

Buat list baru berisi bilangan genap dari [1, 2, 3, 4, 5, 6].

<details><summary>Petunjuk</summary>

Comprehension menggabungkan loop dengan kondisi.

</details>

<details><summary>Lihat solusi beserta penjelasan</summary>

```python
values = [1, 2, 3, 4, 5, 6]
even = [value for value in values if value % 2 == 0]
assert even == [2, 4, 6]
assert len(values) == 6
print(even)
```

```text
[2, 4, 6]
```

List asal tetap sama. Uji list kosong juga.

</details>

## Latihan 9 — menghapus duplikat berurutan

Hapus duplikat [3, 1, 3, 2, 1] dengan mempertahankan kemunculan pertama.

<details><summary>Petunjuk</summary>

Kunci dictionary unik dan menjaga urutan penyisipan.

</details>

<details><summary>Lihat solusi beserta penjelasan</summary>

```python
values = [3, 1, 3, 2, 1]
unique = list(dict.fromkeys(values))
assert unique == [3, 1, 2]
print(unique)
```

```text
[3, 1, 2]
```

Elemen harus hashable; list bersarang memerlukan metode lain.

</details>

## Latihan 10 — menghitung kata

Hitung kelompok yang dipisahkan spasi dalam Python rend les idées concrètes.

<details><summary>Petunjuk</summary>

split tanpa argumen menggabungkan whitespace berturut-turut.

</details>

<details><summary>Lihat solusi beserta penjelasan</summary>

```python
text = "Python rend les idées concrètes"
words = text.split()
assert len(words) == 5
assert "   ".split() == []
print(len(words))
```

```text
5
```

Ini pemisahan whitespace, bukan analisis bahasa atau tanda baca.

</details>

## Latihan 11 — frekuensi kata

Buat dictionary frekuensi untuk code test code python test code.

<details><summary>Petunjuk</summary>

Gunakan get dengan bawaan nol sebelum menambah.

</details>

<details><summary>Lihat solusi beserta penjelasan</summary>

```python
counts = {}
for word in "code test code python test code".split():
    counts[word] = counts.get(word, 0) + 1
assert counts == {"code": 3, "test": 2, "python": 1}
print(counts)
```

```text
{'code': 3, 'test': 2, 'python': 1}
```

Urutan mengikuti kemunculan awal tiap kunci. Uji string kosong.

</details>

## Latihan 12 — menghitung rata-rata

Buat fungsi rata-rata yang menolak list kosong.

<details><summary>Petunjuk</summary>

Periksa kekosongan sebelum membagi jumlah dengan panjang.

</details>

<details><summary>Lihat solusi beserta penjelasan</summary>

```python
def average(values):
    if not values:
        raise ValueError("At least one value is required")
    return sum(values) / len(values)

assert average([10, 14, 18]) == 14
assert average([7]) == 7
try:
    average([])
except ValueError:
    pass
else:
    raise AssertionError("An empty list was accepted")
print(average([10, 14, 18]))
```

```text
14.0
```

Pengecualian memperjelas kasus kosong; mengarang nol mengubah makna data.

</details>

## Latihan 13 — minimum dan maksimum

Kembalikan dua ekstrem [8, 3, 12], lalu lakukan unpacking.

<details><summary>Petunjuk</summary>

Fungsi dapat mengembalikan tuple dua elemen.

</details>

<details><summary>Lihat solusi beserta penjelasan</summary>

```python
def extremes(values):
    if not values:
        raise ValueError("At least one value is required")
    return min(values), max(values)

low, high = extremes([8, 3, 12])
assert (low, high) == (3, 12)
print(low, high)
```

```text
3 12
```

Nama mengikuti posisi. Uji satu elemen juga.

</details>

## Latihan 14 — menyaring rekaman

Dari tiga rekaman nilai, tampilkan nama dengan skor minimal 10.

<details><summary>Petunjuk</summary>

Kunjungi dictionary dan periksa kolom skor.

</details>

<details><summary>Lihat solusi beserta penjelasan</summary>

```python
records = [
    {"name": "Lina", "score": 14},
    {"name": "Sam", "score": 8},
    {"name": "Noe", "score": 10},
]
passed = [row["name"] for row in records if row["score"] >= 10]
assert passed == ["Lina", "Noe"]
print(passed)
```

```text
['Lina', 'Noe']
```

Batas 10 termasuk; list rekaman mempertahankan orang bernama sama.

</details>

## Latihan 15 — pertukaran JSON

Ubah laporan dengan nama Arab dan nilai menjadi JSON, lalu baca kembali.

<details><summary>Petunjuk</summary>

Gunakan json.dumps dan json.loads sambil mempertahankan Unicode terbaca.

</details>

<details><summary>Lihat solusi beserta penjelasan</summary>

```python
import json

report = {"name": "لينا", "scores": [14, 17]}
text = json.dumps(report, ensure_ascii=False)
restored = json.loads(text)
assert restored == report
assert "لينا" in text
print(restored["name"])
```

```text
لينا
```

Program bekerja dalam memori; proyek terpandu menunjukkan penulisan berkas.

</details>

## Program berikutnya

Gabungkan tiga latihan sebagai fungsi untuk membaca rekaman, menghitung laporan dan menyimpan hasil. Ikuti [proyek nilai dan JSON](/id/tutoriels/mini-projet-notes-json-python/) atau [40 pola](/id/exercices/motifs-python/).
