---
title: "Dictionary Python: membuat, membaca dan mengubah dict"
description: "Pelajari dict, get, items dan pop untuk inventaris, penghitungan kemunculan dan kumpulan rekaman dengan contoh Python teruji."
category: cours
label: "Pelajaran 09 · Dictionary"
minutes: 12
order: 9
published: 2026-12-09
updated: 2026-12-09
related: ["parcourir-dictionnaire-python", "listes-python"]
locale: id
translationKey: dictionnaires-python
---
Dictionary menghubungkan kunci dengan nilai. Akses informasi berdasarkan nama, bukan posisi; nilainya boleh memiliki tipe berbeda.

## Membuat dan membaca dictionary

Kurung kurawal berisi pasangan kunci:nilai yang dipisahkan koma. Contoh mencetak 14. Akses kunci yang tidak ada dengan kurung siku memicu `KeyError`; `get` memberi nilai bawaan tanpa menambah kunci, atau `None` jika tidak ditentukan. `in` memeriksa kunci.

```python
profile = {"name": "Lina", "score": 14}
assert profile["name"] == "Lina"
assert profile.get("city", "unknown") == "unknown"
assert "city" not in profile
print(profile["score"])
```

## Menambah, mengganti dan menghapus

Penugasan kunci lama mengganti nilai, sedangkan kunci baru menambah entri. `pop` menghapus dan mengembalikan nilai. Urutan penyisipan dipertahankan; mengganti nilai tidak memindahkan kunci. Nilai bawaan pop menghindari kesalahan untuk kunci yang tidak ada.

```python
stock = {"notebook": 4, "pen": 8}
stock["notebook"] = 6
stock["eraser"] = 2
removed = stock.pop("pen")
assert removed == 8
assert stock == {"notebook": 6, "eraser": 2}
print(stock)
```

## Mengunjungi kunci dan nilai

Loop langsung mengunjungi kunci; `items()` memberi pasangan dan `values()` memberi nilai. Contoh mencetak `notebook: 6`, lalu `eraser: 2`. View mengikuti perubahan dictionary. Jangan menambah atau menghapus kunci saat iterasi; kumpulkan dulu kuncinya.

```python
stock = {"notebook": 6, "eraser": 2}
for product, quantity in stock.items():
    print(f"{product}: {quantity}")

assert list(stock.keys()) == ["notebook", "eraser"]
assert sum(stock.values()) == 8
```

## Menghitung kemunculan

Setiap kata menjadi kunci. `get(word, 0)` memulai hitungan dari nol, lalu penugasan menyimpan penambahannya. `collections.Counter` juga tersedia di pustaka standar.

```python
words = ["python", "code", "python", "test", "code", "python"]
counts = {}
for word in words:
    counts[word] = counts.get(word, 0) + 1

assert counts == {"python": 3, "code": 2, "test": 1}
print(counts)
```

## Menyusun beberapa rekaman

List dictionary menyimpan orang sebagai rekaman terpisah, termasuk nama yang sama. Jika nama dijadikan kunci satu dictionary, penugasan kedua mengganti rekaman pertama.

```python
learners = [
    {"name": "Lina", "score": 14},
    {"name": "Sam", "score": 8},
]
passed = [record["name"] for record in learners if record["score"] >= 10]
assert passed == ["Lina"]
print(passed)
```

## Memilih kunci dan berlatih

Kunci harus hashable: string, integer dan tuple berisi elemen hashable bisa digunakan, list tidak. `{}` adalah dict kosong, `set()` set kosong. Buat inventaris tiga barang, tambah barang, ubah jumlah dan tampilkan stok di bawah 3. Uji kunci hilang dan dict kosong. Lanjut ke [iterasi dict](/id/tutoriels/parcourir-dictionnaire-python/) dan [referensi](https://docs.python.org/3.13/library/stdtypes.html#mapping-types-dict).
