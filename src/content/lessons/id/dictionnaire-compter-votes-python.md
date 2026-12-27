---
title: "Dictionary Python untuk menghitung suara dan menangani hasil seri"
description: "Telusuri lima suara sah di dictionary Python. Temukan penyebab tiga suara hilang, perbaiki hitungan dengan dict.get, lalu uji hasil seri dan suara kosong."
category: tutoriels
label: "Tutorial · Penghitungan suara"
minutes: 14
order: 25
published: 2026-12-26
updated: 2026-12-26
related: [dictionnaires-python, parcourir-dictionnaire-python]
locale: id
translationKey: dictionnaire-compter-votes-python
---
Anggota klub memilih warna kaus. Enam jawaban masuk, tetapi program pertama mengumumkan hasil seri dengan satu suara untuk tiap warna. Anda ingat melihat Blue pada kertas suara pertama dan terakhir. Ke mana perginya suara lain?

## Tetapkan aturan suara sah

Setiap string dalam list mewakili satu kertas suara. Beberapa orang boleh memilih warna yang sama, jadi pertahankan jawaban berulang. Lewati string kosong dan jawaban yang hanya berisi spasi.

Dalam [dictionary Python](/id/cours/dictionnaires-python/), kunci menyatakan warna dan nilainya mencatat jumlah suara. `strip()` membuang spasi di kedua ujung teks. `casefold()` memungkinkan perbandingan tanpa membedakan huruf besar dan kecil. Jadi `" blue "` dan `"Blue"` memakai kunci `"blue"` yang sama. Anggota bebas menulis jawaban. Program tidak menerjemahkan nama warna, sehingga `"Blue"` dan `"Bleu"` tetap terpisah.

Ketiga skrip dalam ZIP dapat dijalankan sendiri-sendiri. Hitung dulu suara sah secara manual sebelum menjalankan skrip pertama.

## Temukan tiga suara yang hilang

```python
votes = ["Blue", "Red", " blue ", "", "RED", "Blue"]
scores = {}

for vote in votes:
    cle = vote.strip().casefold()
    if not cle:
        continue
    scores[cle] = 1

print(scores)
print(sum(scores.values()))
```

```text
{'blue': 1, 'red': 1}
2
```

Program selesai tanpa pesan kesalahan. Pada suara ketiga, `scores[cle] = 1` mengganti angka 1 milik `blue` dengan angka 1 lagi. Hal serupa terjadi pada suara kelima dan keenam. Hasilnya hanya menunjukkan warna yang muncul.

`len(scores)` menghitung banyaknya warna berbeda. Sementara itu, `sum(scores.values())` seharusnya menghasilkan jumlah suara sah, yaitu lima. Jika setiap orang memilih warna berbeda, pengujian semacam itu tidak akan mengungkap kesalahan ini.

## Baca jumlah lama sebelum menambah satu

```python
votes = ["Blue", "Red", " blue ", "", "RED", "Blue"]
scores = {}

for ligne, vote in enumerate(votes, start=1):
    cle = vote.strip().casefold()
    if not cle:
        continue
    avant = scores.get(cle, 0)
    scores[cle] = scores.get(cle, 0) + 1
    print(ligne, cle, avant, "->", scores[cle])

print(scores)
assert scores == {"blue": 3, "red": 2}
assert sum(scores.values()) == 5
```

```text
1 blue 0 -> 1
2 red 0 -> 1
3 blue 1 -> 2
5 red 1 -> 2
6 blue 2 -> 3
{'blue': 3, 'red': 2}
```

Baris `3 blue 1 -> 2` berarti suara ketiga menambah perolehan biru dari satu menjadi dua. `enumerate` mempertahankan nomor asli. Nomor 4 tidak muncul karena `continue` melewati jawaban kosong.

Untuk warna baru, `scores.get(cle, 0)` memberikan nol tanpa membuat kunci. Python menghitung sisi kanan, menambahkan satu, lalu menyimpan hasilnya. Variabel `avant` menyimpan nilai lama agar perubahan terlihat. Anda juga dapat menulis `scores[cle] = avant + 1`. Jika kunci belum ada, `scores[cle] += 1` akan memicu `KeyError`.

## Tantangan — siapa yang menang?

Dua jawaban lagi masuk, `" red "` dan `"  "`. Berapa suara yang sah sekarang? Tampilkan semua warna dengan suara terbanyak dalam urutan yang konsisten sekalipun warna merah dihitung lebih dulu. Tentukan pula hasilnya jika semua orang mengirim jawaban kosong.

<details><summary>Lihat perhitungan, program lengkap dan pengujiannya</summary>

Merah mendapat satu suara tambahan. Jawaban kosong tidak mengubah hitungan. Ada enam suara sah, tiga untuk setiap warna. Jika semua jawaban kosong, tidak ada pemenang.

```python
def compter(votes):
    scores = {}
    for vote in votes:
        cle = vote.strip().casefold()
        if cle:
            scores[cle] = scores.get(cle, 0) + 1
    return scores


def gagnants(scores):
    if not scores:
        return []
    maximum = max(scores.values())
    return sorted(cle for cle, n in scores.items() if n == maximum)


votes = ["Blue", "Red", " blue ", "", "RED", "Blue"]
scores = compter(votes)
egalite = compter(votes + [" red ", "  "])
vide = compter(["", "   "])

for resultat in (scores, egalite, vide):
    print(resultat, gagnants(resultat))

assert gagnants(scores) == ["blue"]
assert egalite == {"blue": 3, "red": 3}
assert gagnants(egalite) == ["blue", "red"]
assert gagnants(compter(["Red"] + votes)) == ["blue", "red"]
assert gagnants(vide) == []
assert compter([]) == {}
assert compter(["Blue", "Blue", "BLUE"]) == {"blue": 3}
assert compter(["Blue", "Bleu"]) == {"blue": 1, "bleu": 1}
```

```text
{'blue': 3, 'red': 2} ['blue']
{'blue': 3, 'red': 3} ['blue', 'red']
{} []
```

`compter` membuat dictionary baru setiap kali dipanggil. Jika dictionary kosong, `gagnants` mengembalikan list kosong sebelum memanggil `max`. Jika ada suara, cari jumlah tertinggi dan ambil semua kunci dari `items()` yang nilainya sama dengan jumlah tersebut. `sorted` mengatur urutan tampilan tanpa memilih satu pemenang.

Coba `max(scores, key=scores.get)` pada kedua contoh seri. Hasilnya hanya kunci pertama yang ditemukan dengan nilai tertinggi. Pengujian yang diawali `["Red"]` menunjukkan mengapa cara ini akan menguntungkan warna yang dihitung lebih dulu.

</details>

## Sesuaikan aturan untuk pilihan tetap

Jika klub hanya menerima Blue dan Red, tambahkan penghitung untuk jawaban yang tidak dikenal seperti `"Bleu"` setelah melewati suara kosong. Untuk `["Blue", "Bleu", " ", "RED"]`, hasilnya dua suara sah, satu jawaban tidak dikenal dan satu suara kosong. Jumlah ketiga kategori harus empat.

Pelajari [cara menelusuri dictionary dengan items()](/id/tutoriels/parcourir-dictionnaire-python/) dan baca dokumentasi Python tentang [casefold](https://docs.python.org/3.13/library/stdtypes.html#str.casefold), [dict.get](https://docs.python.org/3.13/library/stdtypes.html#dict.get) dan [max](https://docs.python.org/3.13/library/functions.html#max).
