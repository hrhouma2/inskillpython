---
title: "Berburu bug Python dengan tiga contoh penyangkal"
description: "Temukan masukan yang membuat fungsi Python gagal, buang nilai yang tidak perlu, lalu gunakan assert untuk mendeteksi jika kesalahan itu muncul lagi."
category: exercices
label: "Lokakarya · Menelusuri bug"
minutes: 18
order: 25
published: 2026-12-27
updated: 2026-12-27
related: ["conditions-python", "boucle-for-python", "fonctions-python"]
locale: id
translationKey: chasse-aux-bugs-python
---
Sensor mengirim dua hasil pengukuran. Penghitung mencatat satu hasil yang valid, sesuai dugaan. Padahal penghitung itu keliru **dua kali**. Pada langkah mana kamu bisa melihat kesalahan pertama?

Sebuah **contoh penyangkal** adalah masukan yang menghasilkan keluaran yang melanggar aturan. Semua penghitung di sini mulai dari nol. Pilih satu hingga enam nilai dari `-1`, `0` dan `1`. Sebelum mencoba, tulis hasil yang seharusnya muncul. Jalankan ketiga program secara terpisah dengan Python 3.

## 1. Temukan dua kesalahan sensor

Hanya `-1` yang berarti data hilang. Nol adalah nilai yang valid. Untuk `[-1, 0]`, berapa jumlah data valid setelah setiap pembacaan? Bandingkan jawabanmu dengan dua kolom terakhir yang menampilkan hasil program lalu hasil yang diharapkan.

```python
def readings(xs):
    return sum(1 for x in xs if x)


xs = [-1, 0]
for end in range(1, len(xs) + 1):
    part = xs[:end]
    print(part, readings(part), sum(x >= 0 for x in part))
```

```text
[-1] 1 0
[-1, 0] 1 1
```

Kondisi `if x` menerima `-1` karena nilainya bukan nol, lalu melewatkan `0`. Kedua kesalahan saling menutupi. Baris pertama sudah membuktikan ada masalah. Coba `[0]` untuk melihat kesalahan kedua secara terpisah. Ganti `if x` dengan `if x >= 0` dan periksa lagi kedua masukan. Menjumlahkan hasil perbandingan di Python menghitung berapa yang bernilai benar.

## 2. Persingkat contoh kegagalan baterai

Baterai awalnya kosong. Perintah `-1` memakai satu unit daya jika tersedia, `1` menambah satu unit dan `0` membiarkan daya tetap. Baterai kosong tidak bisa berutang daya. Seorang pemrogram menjumlahkan semua perintah dan baru menerapkan batas bawah nol di akhir. Perintah apa saja yang bisa dihapus agar kesalahan tetap terlihat?

```python
from itertools import combinations


def charge(xs):
    level = 0
    for x in xs:
        level = max(0, level + x)
    return level


def reduce_case(xs):
    if max(0, sum(xs)) == charge(xs):
        return []
    for size in range(1, len(xs) + 1):
        for part in combinations(xs, size):
            if max(0, sum(part)) != charge(part):
                return list(part)
    return []


xs = [-1, -1, 1, 1, 0]
for case in (xs, reduce_case(xs)):
    print(case, max(0, sum(case)), charge(case))
```

```text
[-1, -1, 1, 1, 0] 0 2
[-1, 1] 0 1
```

Penjumlahan langsung menghasilkan nol. Dengan menerapkan batas pada setiap langkah, kedua unit daya tetap tersimpan. Fungsi mencoba tiap perintah satu per satu, kemudian tiap pasangan. `combinations` menjaga urutan posisi asli meski posisinya tidak bersebelahan.

Pasangan `[-1, 1]` sudah cukup. Selisihnya turun dari dua menjadi satu. Kamu menemukan salah satu urutan gagal terpendek **dengan menghapus nilai dari masukan ini**. Pencarian ini tidak menjamin selisih yang sama atau contoh terpendek di antara semua masukan yang mungkin. Balik urutan pasangan. Mengapa kedua hitungan sekarang menghasilkan nol?

## 3. Buat versi lama gagal dalam pengujian

Dalam latihan, hanya `1` yang memperpanjang rentetan keberhasilan. Baik `0` maupun `-1` memutusnya. Kita mencari rentetan terpanjang. Pada `[1, 0, 1]`, menghitung semua keberhasilan menghasilkan dua. Pengujian pertama menyimpan contoh ini untuk mendeteksi kemunculan kembali bug lama.

```python
def longest(xs):
    run = best = 0
    for x in xs:
        run = run + 1 if x == 1 else 0
        best = max(best, run)
    return best


assert longest([1, 0, 1]) == 1
assert longest([1, 1, -1]) == 2
assert longest([0, -1]) == 0
print(longest([1, 1, 0, 1]))
```

```text
2
```

Ganti `return best` dengan `return xs.count(1)`. Jalankan tanpa optimasi dan pengujian pertama akan memicu `AssertionError`. Sekarang coba `return run`. Pengujian mana yang mendeteksi rekor yang terlupakan? Pengujian kedua, karena perintah terakhir memutus rentetan dua keberhasilan. Kembalikan `return best` dan tambahkan pengujian dengan rentetan terpanjang yang berakhir pada giliran terakhir.

Pelajari kembali [kondisi](/id/cours/conditions-python/) dan baca [dokumentasi Python tentang assert](https://docs.python.org/3/reference/simple_stmts.html#the-assert-statement).
