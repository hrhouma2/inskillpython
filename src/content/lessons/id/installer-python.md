---
title: "Memasang Python dan menjalankan program pertama"
description: "Panduan memasang Python di Windows, macOS dan Linux, memeriksa versinya, membuat berkas .py dan menjalankannya melalui terminal."
category: cours
label: "Pelajaran 01 · Instalasi"
minutes: 8
order: 1
published: 2026-12-09
updated: 2026-12-09
related: [variables-types-python, indentation-python, environnement-virtuel-python]
locale: id
translationKey: installer-python
---
Python menjalankan skrip, otomatisasi dan pengolahan data. Anda membutuhkan interpreter untuk menjalankan instruksi serta editor teks untuk menulisnya. Nama dan pesan dalam kode contoh dipertahankan agar hasilnya dapat dibandingkan antarbahasa.

## Memasang Python pada sistem Anda

Di Windows, ikuti petunjuk python.org; aktifkan PATH jika pemasang menawarkannya. Pengelola instalasi juga dapat menyediakan `py`. Di macOS, pasang Python 3 dari python.org. Di Linux, periksa Python yang tersedia, lalu gunakan pengelola paket distribusi bila perlu, misalnya `sudo apt install python3` pada Ubuntu/Debian setelah memperbarui daftar paket. Pertahankan Python bawaan sistem. Baca [dokumentasi pemasangan](https://docs.python.org/3.13/using/index.html).


## Memeriksa instalasi

Windows biasanya memakai `py --version`, sedangkan macOS/Linux memakai `python3 --version`. Hasilnya harus memuat Python 3 dan nomor versi. Jika perintah tidak ditemukan, buka kembali terminal dan periksa konfigurasi instalasi; `python --version` mungkin juga tersedia.

```shell
py --version
```
```shell
python3 --version
```

## Membuat berkas Python

Buat folder `mes-programmes` dan berkas teks `bonjour.py`. Pastikan ekstensinya benar-benar `.py`. Contoh menghubungkan `prenom` dengan teks `Sam`, lalu mencetak sapaan.

```python
prenom = "Sam"
print(f"Bonjour {prenom} !")
```

## Menjalankan program

Buka terminal pada folder berkas. Jalankan `py bonjour.py` di Windows atau `python3 bonjour.py` di macOS/Linux. Hasilnya `Bonjour Sam !`. Jika berkas tidak ditemukan, periksa folder dan namanya; simpan perubahan sebelum menjalankan ulang.


## Mengubah program sendiri

Ganti Sam dengan nama Anda dan tambahkan `print`. Simpan lalu jalankan lagi. Lanjutkan ke [variabel dan tipe data](/id/cours/variables-types-python/).
