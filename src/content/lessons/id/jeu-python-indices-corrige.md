---
title: "Permainan 14 keping dengan Python, petunjuk dan solusi"
description: "Simulasikan permainan logika Python. Temukan langkah yang menang dan uji strategi melawan robot yang selalu mengambil sebanyak mungkin dalam empat latihan."
category: exercices
label: "Lokakarya · Permainan logika"
minutes: 25
order: 24
published: 2026-12-26
updated: 2026-12-26
related: ["boucle-for-python", "exercices-python-debutant"]
locale: id
translationKey: jeu-python-indices-corrige
---
Tersisa enam keping. Sebaiknya ambil tiga? Cobalah dengan enam potongan kertas dan seorang teman. Setiap pemain bergiliran mengambil satu, dua, atau tiga potong. Siapa pun yang mengambil potongan terakhir menang. Jika Anda mulai dengan mengambil tiga, apa yang bisa dilakukan lawan?

A selalu bermain lebih dulu. Simpan masing-masing dari empat program Python 3 ini dalam berkas terpisah. Tidak perlu paket tambahan atau masukan dari papan ketik. Jika perlu, pelajari kembali [perulangan](/id/cours/boucles-python/) dan [fungsi](/id/cours/fonctions-python/).

## 1. Ikuti satu permainan di atas kertas

Mulailah dengan 14 keping. Secara bergiliran, kedua pemain mengambil `2, 3, 1, 1, 3, 2, 2` keping. Catat pemain, jumlah yang diambil, dan sisa keping pada setiap giliran. Siapa yang menang? Apa yang terjadi jika pemain terakhir mencoba mengambil tiga?

<details><summary>Lihat urutan langkah dan temukan pelanggarannya</summary>

```python
left = 14
moves = (2, 3, 1, 1, 3, 2, 2)
for turn, take in enumerate(moves):
    player = "AB"[turn % 2]
    if not 1 <= take <= min(3, left):
        raise ValueError((player, left, take))
    left -= take
    print(player, take, left)

assert left == 0
```

```text
A 2 12
B 3 9
A 1 8
B 1 7
A 3 4
B 2 2
A 2 0
```

`enumerate` menghitung giliran mulai dari nol. Sisa pembagian nomor giliran dengan 2 bergantian antara 0 dan 1 sehingga A dan B terpilih secara bergiliran. A mengambil dua keping terakhir. Ubah angka 2 terakhir menjadi 3. Pemeriksaan akan memunculkan `ValueError` sebelum pengurangan sehingga jumlah keping tidak pernah negatif.

</details>

## 2. Temukan polanya

Jika tersisa 1, 2, atau 3 keping, Anda dapat mengambil semuanya. Jika tersisa 4, langkah apa pun memberi lawan kesempatan untuk langsung menang. Berapa yang harus Anda ambil dari 14 untuk membuat jebakan serupa?

<details><summary>Petunjuk</summary>

Jika lawan mengambil `k` keping, carilah balasan agar jumlah keping yang diambil dalam dua giliran itu tepat empat.

</details>

<details><summary>Uji aturan untuk satu hingga delapan keping</summary>

```python
def choose(left):
    if left < 1:
        raise ValueError(left)
    rest = left % 4
    return rest if rest else 1


for left in range(1, 9):
    take = choose(left)
    assert 1 <= take <= min(3, left)
    print(left, take, left - take)
```

```text
1 1 0
2 2 0
3 3 0
4 1 3
5 1 4
6 2 4
7 3 4
8 1 7
```

Ketiga kolom menunjukkan jumlah awal, jumlah yang Anda ambil, dan sisanya. Dari 14, ambil 2 agar tersisa 12. Setiap kali lawan mengambil `k`, ambil `4 - k`. Setelah giliran Anda, sisanya berturut-turut 12, 8, 4, lalu 0.

`%` menghitung sisa pembagian. Untuk kelipatan 4, sisanya nol. Mengambil nol akan menghambat permainan. Fungsi memilih 1, langkah sah yang tidak menjamin kemenangan jika lawan bermain sempurna.

</details>

## 3. Lawan robot yang selalu mengambil paling banyak

B selalu mengambil sebanyak yang diizinkan. Uji dua versi A dengan 6 keping. Versi pertama meniru B. Versi kedua memakai strategi Anda. Kemudian prediksi hasilnya dengan 12 dan 14 keping.

<details><summary>Bandingkan seluruh jalannya permainan</summary>

```python
def play(start, smart):
    if start < 1:
        raise ValueError(start)
    left = start
    player = "A"
    moves = []
    while left:
        if player == "A" and smart:
            take = left % 4 or 1
        else:
            take = min(3, left)
        moves.append(take)
        left -= take
        if left == 0:
            return player, moves
        player = "B" if player == "A" else "A"


for start, smart, expected in [(6, False, "B"), (6, True, "A"),
                               (12, True, "B"), (14, True, "A")]:
    winner, moves = play(start, smart)
    assert winner == expected
    print(start, winner, moves)
```

```text
6 B [3, 3]
6 A [2, 3, 1]
12 B [1, 3, 1, 3, 1, 3]
14 A [2, 3, 1, 3, 1, 3, 1]
```

Setiap baris menampilkan jumlah awal, pemenang, dan daftar langkah. Dari 6 keping, mengambil 2 saja membuat Anda mendapatkan keping terakhir. Dengan 12, A sudah terjebak sejak awal dan B mempertahankan keunggulan. Periksa apakah permainan selesai sebelum mengganti pemain. Jika urutannya terbalik, pemain yang kalah akan dinyatakan menang.

</details>

## 4. Uji strategi tanpa rumus

Sekarang pemain boleh mengambil 1 hingga 4 keping. Cari semua posisi awal yang pasti kalah hingga 20 keping. Mulailah dari nol tanpa memakai `%`. Posisi bisa dimenangkan bila setidaknya satu langkah meninggalkan lawan dalam posisi yang pasti kalah.

<details><summary>Lihat cara lain untuk memeriksa hasil</summary>

```python
def find_traps(limit):
    winning = [False]
    for left in range(1, 21):
        can_win = False
        for take in range(1, min(limit, left) + 1):
            if not winning[left - take]:
                can_win = True
                break
        winning.append(can_win)
    return [n for n in range(1, 21) if not winning[n]]


assert find_traps(3) == [4, 8, 12, 16, 20]
assert find_traps(4) == [5, 10, 15, 20]
print(find_traps(3))
print(find_traps(4))
```

```text
[4, 8, 12, 16, 20]
[5, 10, 15, 20]
```

`winning[0]` bernilai `False` karena pemain sebelumnya sudah mengambil keping terakhir. Dengan aturan baru dan 5 keping, langkah apa pun menyisakan 1 hingga 4 keping yang bisa diambil lawan sekaligus. Panjang siklus kini 5.

Hapus `+ 1` di perulangan bagian dalam dan jalankan kembali pengujian. `range` tidak menyertakan batas atas. Saat tersisa satu keping, tidak ada langkah yang diuji. Kembalikan batasnya dan coba batasi pengambilan hingga 2. Hasilnya seharusnya `[3, 6, 9, 12, 15, 18]`.

</details>

Baca [dokumentasi range](https://docs.python.org/3/tutorial/controlflow.html#the-range-function) dan [operator aritmetika Python](https://docs.python.org/3/reference/expressions.html#binary-arithmetic-operations), lalu coba [permainan Python lainnya](/id/jeux/).
