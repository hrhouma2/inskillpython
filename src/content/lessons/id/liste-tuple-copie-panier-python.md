---
title: "List atau tuple Python? Mengapa total struk kemarin berubah?"
description: "Telusuri kesalahan penyalinan list bertingkat yang mengubah 800 sen menjadi 475. Buat struk yang tetap dan uji penjualan satu produk dengan dua harga."
category: tutoriels
label: "Lokakarya · Menyalin keranjang"
minutes: 16
order: 23
published: 2026-12-26
updated: 2026-12-26
related: [liste-ou-tuple-python, mini-projet-notes-json-python]
locale: id
translationKey: liste-tuple-copie-panier-python
---
Kemarin total pada struk adalah **800 sen**. Hari ini angkanya berubah menjadi **475 sen**. Anda hanya mengubah keranjang pelanggan berikutnya. Objek mana yang masih dipakai bersama oleh kedua transaksi itu?

Setiap baris berisi `[kode produk, jumlah, harga satuan dalam sen]`. Dua unit A seharga 325 per unit dan satu B seharga 150 menghasilkan `2 × 325 + 150 = 800`. Semua harga berupa bilangan bulat. Jalankan ketiga program secara terpisah dengan Python 3 tanpa memasang paket tambahan.

## 1. Dua perubahan untuk menemukan baris yang dipakai bersama

Versi mana yang akan memperlihatkan jumlah A turun dari dua menjadi satu? Mana yang juga akan memuat barang baru C? Buat perkiraan sebelum menjalankan kode. Lihat [perbandingan list dan tuple](/id/tutoriels/liste-ou-tuple-python/) untuk meninjau operasi yang tersedia.

```python
def total(rows):
    return sum(qty * cents for sku, qty, cents in rows)


cart = [["A", 2, 325], ["B", 1, 150]]
alias = cart
shallow = cart.copy()
outer_tuple = tuple(cart)

assert total(cart) == 800
assert alias is cart
assert shallow is not cart
assert shallow[0] is outer_tuple[0] is cart[0]

cart[0][1] = 1
cart.append(["C", 1, 50])

print(total(alias), total(shallow), total(outer_tuple))
assert [len(x) for x in (alias, shallow, outer_tuple)] == [3, 2, 2]
```

```text
525 475 475
```

- `alias` menghasilkan **525**. Dua nama merujuk ke keranjang yang sama. Jumlah A berubah dan C ikut masuk.
- `shallow` menghasilkan **475**. List luarnya baru sehingga C tidak ikut masuk. Baris pertama masih dipakai bersama dengan keranjang dan kini hanya memuat satu A.
- `outer_tuple` menghasilkan **475**. Tuple itu tetap menyimpan kedua referensi semula. Referensi pertama menunjuk ke list yang jumlah barangnya baru saja berubah.

Jika hanya menguji `append`, kedua salinan tampak benar. Mengubah `cart[0][1]` mengungkap baris yang dipakai bersama. Gunakan `==` untuk membandingkan nilai dan `is` untuk memastikan apakah objeknya sama.

## 2. Simpan nilai saat pembayaran

Gunakan list selama pelanggan berbelanja. Saat pembayaran, buat tuple per baris yang memuat kode produk berupa teks dan dua bilangan bulat. Kumpulkan semua baris ke dalam tuple lain. Keranjang bisa digunakan lagi tanpa mengubah jumlah atau harga pada struk.

```python
def snapshot(cart):
    lines = []
    for n, row in enumerate(cart, start=1):
        if type(row) not in (list, tuple) or len(row) != 3:
            raise ValueError(f"row {n}: expected 3 fields")
        sku, qty, cents = row
        if type(sku) is not str or not sku.strip():
            raise ValueError(f"row {n}: sku")
        if type(qty) is not int or qty < 1:
            raise ValueError(f"row {n}: qty")
        if type(cents) is not int or cents < 0:
            raise ValueError(f"row {n}: cents")
        lines.append((sku.strip(), qty, cents))
    return tuple(lines)


def total(rows):
    return sum(qty * cents for sku, qty, cents in rows)


cart = [["A", 2, 325], ["B", 1, 150]]
receipt = snapshot(cart)
cart[0][1] = 1
cart.append(["C", 1, 50])

assert receipt == (("A", 2, 325), ("B", 1, 150))
print(total(receipt), total(cart))
assert total(snapshot([])) == 0
assert snapshot([[" G ", 1, 0]]) == (("G", 1, 0),)

for bad in [["A", 1], [" ", 1, 5], ["A", True, 5],
            ["A", 0, 5], ["A", 1, -1], ["A", 1, 1.5]]:
    try:
        snapshot([bad])
    except ValueError:
        continue
    raise AssertionError(bad)
```

```text
800 525
```

Angka pertama adalah total pada struk. Angka kedua adalah total keranjang setelah diubah. Pengujian `receipt` juga memeriksa rincian setiap baris. Dua kesalahan bisa saling meniadakan sehingga totalnya terlihat tepat.

**Mengapa harga nol boleh, tetapi jumlah nol ditolak?** Toko ini menyediakan hadiah gratis. Untuk menghapus barang, hapus barisnya. Keranjang kosong memiliki total nol saat disimulasikan. Pemeriksaan tipe secara ketat menolak `True`, yang bernilai satu dalam aritmetika Python. Jika muncul `row 2: cents`, periksa kolom ketiga pada baris kedua.

## 3. Tantangan — satu produk dengan dua harga

Struk berikutnya memuat dua A seharga 325 per unit, satu A lagi dengan harga promo 200, dan satu B seharga 150. Hari ini harga A adalah 400 dan B tetap 150. Hitung jumlah yang dibayar, biaya pembelian yang sama hari ini dan selisihnya. Simpan ketiga baris untuk menjelaskan hasilnya.

<details><summary>Periksa perhitungan dan telusuri asal total 750</summary>

```python
def subtotals(receipt):
    amounts = {}
    for sku, qty, cents in receipt:
        amounts[sku] = amounts.get(sku, 0) + qty * cents
    return amounts


receipt = (("A", 2, 325), ("A", 1, 200), ("B", 1, 150))
catalog = {"A": 400, "B": 150}

by_sku = subtotals(receipt)
paid = sum(by_sku.values())
today = sum(qty * catalog[sku] for sku, qty, _ in receipt)

assert by_sku == {"A": 850, "B": 150}
assert subtotals(()) == {}
print(paid, today, today - paid)

catalog["A"] = 999
revised = sum(qty * catalog[sku] for sku, qty, _ in receipt)
assert (today, revised) == (1350, 3147)
assert sum(subtotals(receipt).values()) == 1000
```

```text
1000 1350 350
```

Ketiga A dibeli dengan harga total `650 + 200 = 850`. Setelah ditambah B, pelanggan membayar `1.000`. Hari ini tiga A saja berharga `1.200`. Jika hasil Anda `750`, mungkin Anda memakai harga terakhir A untuk ketiga unit. Hitung nilai setiap baris sebelum mengelompokkannya berdasarkan produk. Pengujian terakhir mengubah katalog sekali lagi untuk memastikan jumlah yang sudah dibayar tetap sama.

</details>

## 4. Salinan mana yang cocok untuk aplikasi Anda?

Untuk simulasi diskon yang memerlukan perubahan baris, `copy.deepcopy(cart)` membuat salinan terpisah dari keranjang ini yang bisa Anda ubah. Untuk menyimpan transaksi yang sudah selesai, `snapshot` hanya mengambil nilai yang diperlukan. Jika Anda menambahkan list pilihan khusus pada setiap baris, ubah juga list itu menjadi tuple berisi string saat pembayaran.

Struk di memori hilang saat program ditutup. Untuk menyimpannya, coba [proyek menulis dan membaca JSON](/id/tutoriels/mini-projet-notes-json-python/). Dengan `json.loads`, array JSON dibaca sebagai list. Berikan baris hasil pembacaan ke `snapshot` agar diperiksa dan disusun kembali menjadi tuple.

Baca dokumentasi Python tentang [salinan dangkal dan dalam](https://docs.python.org/3/library/copy.html) serta [identitas dan nilai objek](https://docs.python.org/3/reference/datamodel.html#objects-values-and-types).
