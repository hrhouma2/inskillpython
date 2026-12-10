---
title: "Pengecualian Python: try, except, else dan finally"
description: "Baca traceback Python dan tangani ValueError, raise, else, finally serta penyebab pengecualian melalui contoh teruji."
category: cours
label: "Pelajaran 10 · Pengecualian"
minutes: 12
order: 10
published: 2026-12-09
updated: 2026-12-09
related: ["input-python", "indentation-python"]
locale: id
translationKey: exceptions-python
---
Pengecualian menandakan operasi tidak selesai normal. Gunakan try dan except yang spesifik bila program memiliki tindakan pemulihan yang jelas.

## Membaca kesalahan terlebih dahulu

Baris terakhir traceback biasanya memuat tipe dan pesan; baris sebelumnya menunjukkan jalur pemanggilan. `ValueError` berarti nilai tidak sesuai, `TypeError` tipe tidak sesuai, `KeyError` kunci hilang, dan `FileNotFoundError` berkas hilang. Kesalahan sintaks atau [indentasi](/id/tutoriels/indentation-python/) bisa mencegah eksekusi.


## Menangani kesalahan konversi yang diperkirakan

Letakkan operasi berisiko di try singkat dan tangani tipe yang didukung. Contoh mencetak `The quantity must be an integer` lalu melanjutkan. Hindari `except:` tanpa tipe karena juga menyembunyikan kejadian yang tidak dimaksudkan.

```python
text = "twelve"
try:
    quantity = int(text)
except ValueError:
    print("The quantity must be an integer")
```

## Memahami else dan finally

`else` berjalan bila try berhasil; `finally` berjalan saat meninggalkan konstruksi, berhasil maupun gagal. Contoh memberi `[24, 'finished']`. Untuk menutup berkas, biasanya pilih `with`.

```python
events = []
try:
    number = int("12")
except ValueError:
    events.append("invalid")
else:
    events.append(number * 2)
finally:
    events.append("finished")

assert events == [24, "finished"]
print(events)
```

## Menolak nilai salah dengan raise

Tipe yang benar masih bisa berada di luar rentang. Contoh menolak Boolean karena bool merupakan turunan int, dan menolak NaN melalui pemeriksaan interval. Hasilnya `Scores checked`. Validasi masukan harus memakai kondisi dan raise, bukan hanya assert yang dapat dinonaktifkan.

```python
def validate_score(score):
    if isinstance(score, bool) or not isinstance(score, (int, float)):
        raise TypeError("A numeric score is required")
    if not 0 <= score <= 20:
        raise ValueError("The score must be between 0 and 20")
    return score

assert validate_score(14) == 14
for invalid in [-1, 21, float("nan")]:
    try:
        validate_score(invalid)
    except ValueError:
        pass
    else:
        raise AssertionError("An invalid score was accepted")
print("Scores checked")
```

## Mempertahankan penyebab awal

`raise ... from ...` menyimpan penyebab saat kesalahan teknis diubah menjadi pesan yang berguna. Contoh menampilkan `The quantity field is missing` sambil menyimpan KeyError asal. Konversi salah ditangani terpisah; TypeError tak terduga tetap dapat diteruskan.

```python
def read_record(record):
    try:
        return int(record["quantity"])
    except KeyError as error:
        raise ValueError("The quantity field is missing") from error
    except ValueError as error:
        raise ValueError("The quantity field is not an integer") from error

assert read_record({"quantity": "3"}) == 3
try:
    read_record({})
except ValueError as error:
    assert isinstance(error.__cause__, KeyError)
    print(error)
```

## Latihan dan kebiasaan baik

Konversikan teks menjadi integer 1–5. Uji 1, 5, 0, 6, kosong dan abc. Pisahkan validasi dari antarmuka, lalu minta ulang atau hentikan operasi setelah kegagalan. Lihat [input](/id/cours/input-python/) dan [tutorial pengecualian](https://docs.python.org/3.13/tutorial/errors.html).
