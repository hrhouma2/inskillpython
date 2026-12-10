---
title: "Membuat lingkungan virtual Python dengan venv"
description: "Buat venv di Windows, macOS dan Linux, periksa interpreter, pasang paket dengan pip dan bagikan dependensi proyek."
category: tutoriels
label: "Tutorial · Lingkungan virtual"
minutes: 12
order: 14
published: 2026-12-09
updated: 2026-12-09
related: ["installer-python", "python-reference-complete"]
locale: id
translationKey: environnement-virtuel-python
---
venv mengisolasi paket proyek. Ia memakai versi interpreter pembuatnya dan tidak memasang versi Python lain dengan sendirinya.

## Menyiapkan folder proyek

Pasang [Python](/id/cours/installer-python/) dan buka terminal di folder proyek. `.venv` adalah nama umum. Contoh pustaka standar tidak memerlukan paket eksternal, tetapi lingkungan menjadi berguna saat dependensi ditambahkan.


## Membuat venv di Windows

Gunakan PowerShell. Jika py tidak tersedia, jalankan -m venv dengan interpreter yang terpasang. Jalur eksplisit memakai Python lingkungan tanpa aktivasi; aktivasi hanyalah kemudahan.

```shell
py -3 -m venv .venv
.\.venv\Scripts\python.exe --version
.\.venv\Scripts\python.exe -m pip --version
```

## Membuat venv di macOS atau Linux

Gunakan python3. Sebagian distribusi memerlukan paket python3-venv. Ikuti petunjuk distribusi dan pertahankan Python sistem.

```shell
python3 -m venv .venv
.venv/bin/python --version
.venv/bin/python -m pip --version
```

## Memeriksa interpreter yang berjalan

Simpan verifier.py dan jalankan dengan Python lingkungan. Jalur pertama harus menuju .venv; baris kedua True. False biasanya berarti interpreter berbeda. Pilih lingkungan yang sama dalam editor. Contoh menampilkan perintah Windows lalu macOS/Linux; ganti mon_programme.py dengan nama skrip Anda.

```python
import sys

print(sys.executable)
print(f"Virtual environment: {sys.prefix != sys.base_prefix}")
```
```shell
.\.venv\Scripts\python.exe -m pip list
.\.venv\Scripts\python.exe mon_programme.py
```
```shell
.venv/bin/python -m pip list
.venv/bin/python mon_programme.py
```

## Memasang dan membagikan dependensi

Gunakan `-m pip` dari interpreter lingkungan. Di Windows, ganti `.venv/bin/python` dengan `.\.venv\Scripts\python.exe`. freeze mencatat versi paket. Simpan sumber dan requirements.txt dalam repositori, abaikan .venv/ dengan .gitignore. Buat ulang lingkungan alih-alih menyalinnya antarmesin karena jalur dan paket dapat bergantung pada sistem.

```shell
.venv/bin/python -m pip install requests
.venv/bin/python -m pip freeze > requirements.txt
```
```shell
.venv/bin/python -m pip install -r requirements.txt
```

## Latihan pemeriksaan

Jalankan verifier.py dengan Python sistem dan Python .venv, lalu bandingkan jalur serta Boolean. Baca [referensi venv](https://docs.python.org/3.13/library/venv.html) dan [tutorial](https://docs.python.org/3.13/tutorial/venv.html).
