---
title: "Python 3: referensi praktis lengkap"
description: "Referensi Python 3 tentang sintaks, tipe, koleksi, perulangan, fungsi, modul, dekorator, pengecualian dan pustaka standar dengan contoh teruji."
category: guides
label: "Panduan · Referensi Python 3"
minutes: 65
order: 20
published: 2026-12-09
updated: 2026-12-09
related: [tuples-python, motifs-python]
locale: id
translationKey: python-reference-complete
---
Gunakan daftar isi untuk belajar berurutan atau mencari topik. Setiap blok Python berdiri sendiri. Cakupan terinspirasi [Python Basics NTU oleh Chua Hock-Chuan](https://www3.ntu.edu.sg/home/ehchua/programming/webprogramming/Python1_Basics.html); penjelasan dan contoh ditulis untuk InSkill Python.

## Menjalankan Python dan mengatur pekerjaan

Interpreter menjalankan instruksi; mode interaktif mencoba ekspresi dan berkas .py menyimpan program. Biasanya gunakan `py file.py` di Windows atau `python3 file.py` di macOS/Linux; periksa --version. Satu folder per proyek dan `python -m venv .venv` membantu isolasi. Gunakan Python lingkungan dan -m pip. Lihat [instalasi](/id/cours/installer-python/) serta [venv](https://docs.python.org/3.13/library/venv.html).


## Sintaks, komentar dan indentasi

Kurung memungkinkan ekspresi beberapa baris. # memulai komentar; docstring adalah string pertama modul, kelas atau fungsi. Blok mengikuti titik dua dan memakai empat spasi per tingkat. Konvensi: snake_case untuk fungsi/variabel, PascalCase untuk kelas, huruf kapital untuk konstanta. Baca [PEP 8](https://peps.python.org/pep-0008/) dan [PEP 257](https://peps.python.org/pep-0257/).

```python
def cout_total(prix, quantite):
    """Calcule le coût d'une quantité de produits."""
    total = (
        prix
        * quantite
    )
    return total

assert cout_total(6, 3) == 18
```

## Nama, penugasan dan tipe dinamis

Penugasan menghubungkan nama ke objek bertipe tertentu; satu nama bisa kemudian menunjuk tipe lain. type memberi tipe tepat, isinstance menerima turunan. Nama peka kapital, tidak diawali angka atau berupa kata kunci. del menghapus ikatan nama. `a = b = []` berbagi satu list; buat terpisah untuk keadaan independen.

```python
valeur = 18
assert isinstance(valeur, int)
valeur = "dix-huit"
assert isinstance(valeur, str)

largeur, hauteur = 4, 7
largeur, hauteur = hauteur, largeur
assert (largeur, hauteur) == (7, 4)
```

## Angka dan operator

int, float dan complex mendukung +, -, *, /, //, %, **. Pembagian // membulatkan ke bawah: -7 // 3 adalah -3. += memperbarui nilai; int(3.9) memberi 3. Float dapat bersifat pendekatan; gunakan math.isclose untuk perbandingan yang sesuai atau Decimal untuk model desimal tepat.

```python
assert 17 / 4 == 4.25
assert 17 // 4 == 4
assert 17 % 4 == 1
assert 3 ** 3 == 27
assert divmod(17, 4) == (4, 1)
assert abs(-8) == 8

compteur = 4
compteur += 1
assert compteur == 5
```

## Bit, basis dan representasi

0b1010, 0o12 dan 0xA bernilai 10. bin, oct, hex menghasilkan teks; int("1010", 2) membaca biner. Operator bit mencakup AND, OR, XOR, komplemen serta geser << dan >>; berbeda dari and, or dan not logis.

```python
droits = 0b1010
masque = 0b0010
assert droits & masque == 2
assert droits | 0b0100 == 14
assert droits ^ masque == 8
assert 3 << 1 == 6
assert 8 >> 1 == 4
```

## String, Unicode dan encoding

str menyimpan Unicode. Kutip tunggal/ganda membatasi teks, tiga kutip memungkinkan beberapa baris; \n dan \t mewakili baris baru serta tab. String tidak dapat diubah. replace, lower, startswith dan strip memberi hasil yang perlu disimpan. Raw string mempertahankan backslash. bytes menyimpan byte; tentukan encoding saat konversi.

```python
nom = "  Zoé  "
nettoye = nom.strip()
assert nettoye.upper() == "ZOÉ"
assert "a,b,c".split(",") == ["a", "b", "c"]
assert " / ".join(["cours", "python"]) == "cours / python"
assert ord("A") == 65
assert chr(65) == "A"

octets = nettoye.encode("utf-8")
assert octets.decode("utf-8") == nettoye
```

## Memformat dan meratakan teks

F-string menyisipkan ekspresi. Spesifikasi sesudah titik dua mengatur presisi dan perataan. str.format dan format persen juga dijumpai dalam kode lama. Simpan angka sebagai angka sampai tahap penyajian.

```python
prix = 12.5
assert f"{prix:.2f}" == "12.50"
assert "{nom} apprend".format(nom="Lina") == "Lina apprend"
assert "%04d" % 7 == "0007"
assert "7".zfill(4) == "0007"
assert "py".rjust(4) == "  py"
assert "py".ljust(4) == "py  "
assert "py".center(4, ".") == ".py."
```

## Masukan, keluaran dan None

print memakai sep dan end untuk pemisah/akhir. input memberi string yang harus divalidasi serta dikonversi. Contoh memakai data tetap agar dapat diuji ulang. None menandakan tidak ada nilai, termasuk hasil implisit fungsi tanpa return; uji dengan `is None`.

```python
from io import StringIO

sortie = StringIO()
print("Python", "3", sep=" / ", end="!", file=sortie)
assert sortie.getvalue() == "Python / 3!"

saisie_simulee = "24"
age = int(saisie_simulee)
assert age == 24
```

## List, salinan, stack dan antrean

append menambah satu, extend beberapa, insert pada posisi, pop menghapus dan mengembalikan, remove menghapus kecocokan pertama. sort/reverse mengubah list; sort mengembalikan None. sorted membuat list baru, reversed iterator. copy dan slice adalah dangkal; deepcopy menyalin objek yang didukung secara rekursif. Stack mengambil elemen terbaru; deque dengan popleft cocok untuk FIFO, heapq untuk prioritas minimum.

```python
taches = ["lire", "coder"]
copie = taches.copy()
copie.append("tester")
assert taches == ["lire", "coder"]

pile = []
pile.append("page A")
pile.append("page B")
assert pile.pop() == "page B"
```

## Tuple dan unpacking

Tuple menyimpan posisi tetap; satu elemen memerlukan koma. List bersarang tetap dapat berubah. Konversi list/tuple membuat struktur luar baru. `return minimum, maximum` membentuk tuple yang dapat dibongkar. Lihat [pelajaran tuple](/id/cours/tuples-python/).

```python
position = (3, 8)
x, y = position
assert x == 3
assert y == 8
assert isinstance((3,), tuple)

debut, *reste = (2, 4, 6)
assert reste == [4, 6]
```

## Dictionary dan set

dict menghubungkan kunci hashable dengan nilai dan menjaga urutan penyisipan. get memberi bawaan, items pasangan, update menambah/mengganti. set menyimpan elemen unik hashable; set() kosong, {} dict kosong. Set mendukung gabungan, irisan, selisih dan selisih simetris. discard mengabaikan elemen hilang; remove memicu KeyError. frozenset tidak dapat diubah.

```python
stock = {"carnet": 4, "stylo": 7}
assert stock.get("gomme", 0) == 0
stock.update({"carnet": 6})
assert stock["carnet"] == 6

groupe_a = {"Lina", "Sam"}
groupe_b = {"Sam", "Noé"}
assert groupe_a & groupe_b == {"Sam"}
assert groupe_a - groupe_b == {"Lina"}
assert len(groupe_a | groupe_b) == 3
assert groupe_a ^ groupe_b == {"Lina", "Noé"}
```

## Urutan, indeks dan slice

List, tuple dan string mendukung len, in dan `[awal:akhir:langkah]`. Batas akhir dikecualikan, indeks negatif dihitung dari akhir. Langkah boleh negatif tetapi tidak nol. Perbandingan urutan memeriksa elemen sesuai posisi jika tipenya mendukung.

```python
valeurs = [10, 20, 30, 40, 50]
assert valeurs[1:4] == [20, 30, 40]
assert valeurs[::2] == [10, 30, 50]
assert valeurs[::-1] == [50, 40, 30, 20, 10]
assert "abc" < "abd"
```

## Perbandingan, Boolean dan percabangan

Perbandingan memakai ==, !=, <, <=, >, >=; is memeriksa identitas dan in keanggotaan. and/or melakukan evaluasi singkat dan dapat mengembalikan operand. Koleksi kosong, nol dan None bernilai salah. if/elif/else memilih cabang benar pertama; ekspresi kondisional cocok untuk pilihan sederhana.

```python
note = 14
assert 10 <= note <= 20
statut = "validé" if note >= 10 else "à reprendre"
assert statut == "validé"

nom = "" or "anonyme"
assert nom == "anonyme"
```

## Perulangan, range dan keluar lebih awal

for mengunjungi iterable, while mengulang selama kondisi benar; range mengecualikan akhir. break keluar, continue melanjutkan iterasi berikutnya, pass tidak melakukan apa pun. else loop berjalan ketika selesai tanpa break, termasuk iterable kosong. Pastikan while berhenti. := melakukan penugasan dalam ekspresi jika memperjelas kode.

```python
valeurs = [5, 9, 12]
for valeur in valeurs:
    if valeur % 2 == 0:
        trouve = valeur
        break
else:
    trouve = None

assert trouve == 12
assert list(range(6, 0, -2)) == [6, 4, 2]
```

## Iterator, enumerate, zip dan comprehension

iter membuat iterator; next mengambil elemen, memicu StopIteration saat habis kecuali diberi bawaan. enumerate menambah nomor. zip berhenti pada masukan terpendek; strict=True menolak panjang berbeda. Comprehension membuat list, set atau dict; ekspresi generator bersifat malas dan yield mendefinisikan generator.

```python
notes = [8, 14, 17]
carres = [note ** 2 for note in notes if note >= 10]
assert carres == [196, 289]

prenoms = ["Lina", "Sam"]
resultats = dict(zip(prenoms, [14, 17], strict=True))
assert resultats["Sam"] == 17

parcours = iter([3, 6])
assert next(parcours) == 3
assert next(parcours) == 6
assert next(parcours, None) is None
```

## Fungsi, parameter dan hasil

def mendefinisikan fungsi. Mengubah list parameter dapat memengaruhi pemanggil; menugaskan ulang nama lokal tidak. Nilai bawaan dievaluasi ketika definisi dibuat: gunakan None lalu buat koleksi baru per panggilan. return mengakhiri panggilan. Anotasi membantu dokumentasi serta pemeriksa tipe, bukan penegakan tipe otomatis saat berjalan.

```python
def ajouter(valeur, destination=None):
    if destination is None:
        destination = []
    destination.append(valeur)
    return destination

assert ajouter("a") == ["a"]
assert ajouter("b") == ["b"]
```

## Argumen variabel dan unpacking

*args mengumpulkan argumen posisi ke tuple; **kwargs argumen bernama ke dict. Parameter sesudah * hanya boleh bernama; sebelum / hanya posisi. Definisi lain dengan nama sama mengganti ikatan lama. Gunakan parameter jelas atau functools.singledispatch untuk beberapa perilaku.

```python
def presenter(titre, *sujets, prefixe="Cours", **options):
    return prefixe, titre, sujets, options

donnees = ["Python", "listes", "tuples"]
options = {"niveau": "débutant"}
resultat = presenter(*donnees, prefixe="Atelier", **options)
assert resultat == (
    "Atelier", "Python", ("listes", "tuples"), {"niveau": "débutant"}
)
```

## Menguji fungsi dan docstring

assert memeriksa asumsi internal dan memicu AssertionError. Optimisasi dapat menghapusnya: validasi pengguna memerlukan kondisi dan pengecualian. doctest memeriksa contoh docstring; unittest mengatur pengujian lebih besar. Uji kasus normal, batas dan kesalahan.

```python
import doctest

def tripler(nombre):
    """Multiplie par trois.

    >>> tripler(4)
    12
    """
    return nombre * 3

resultat = doctest.testmod()
assert resultat.failed == 0
```

## Modul, import dan paket

Modul biasanya berkas .py; import mempertahankan prefiks, from mengikat nama langsung. Modul di-cache dalam sys.modules. Penjaga __name__ menjalankan titik masuk hanya saat langsung diluncurkan. Paket biasa memiliki __init__.py; import relatif memerlukan konteks paket. sys.path/PYTHONPATH mencari modul, PATH mencari program. Hindari nama json.py. Pecahkan import melingkar melalui modul bersama; reload memiliki batas untuk referensi yang sudah diimpor.

```python
import math
from statistics import mean

assert math.isqrt(81) == 9
assert mean([10, 14, 18]) == 14

def main():
    return "Programme prêt"

if __name__ == "__main__":
    print(main())
```

## Lingkup, namespace dan closure

Pencarian nama biasanya lokal, lingkup luar, global modul, lalu built-in. locals, globals dan dir membantu inspeksi. Closure mempertahankan variabel luar; nonlocal mengikat ulang nama luar dan global nama modul. Parameter serta hasil eksplisit memudahkan tes. Fungsi adalah objek yang bisa disimpan, diteruskan dan dikembalikan.

```python
def creer_compteur():
    total = 0

    def incrementer():
        nonlocal total
        total += 1
        return total

    return incrementer

compter = creer_compteur()
assert compter() == 1
assert compter() == 2
```

## Lambda, map, filter dan reduce

Lambda memuat satu ekspresi, misalnya kunci pengurutan; gunakan def untuk beberapa instruksi. map/filter menghasilkan iterator, reduce menggabungkan nilai. Comprehension, sum, any atau all sering lebih jelas untuk operasi sehari-hari.

```python
from functools import reduce

produits = [("carnet", 5), ("stylo", 2)]
tries = sorted(produits, key=lambda produit: produit[1])
assert tries[0][0] == "stylo"
assert list(map(lambda valeur: valeur * 2, [2, 3])) == [4, 6]
assert list(filter(lambda valeur: valeur > 2, [1, 3, 5])) == [3, 5]
assert reduce(lambda total, valeur: total + valeur, [2, 3], 0) == 5
```

## Dekorator dan wraps

Dekorator menerima fungsi dan memberikan objek yang diikat ke namanya ketika definisi dijalankan. Contoh repeter mengatur dekorator dan decorer membungkus fungsi. wraps mempertahankan metadata serta hubungan pembungkus. Gunakan untuk pengukuran, validasi atau cache sesuai kebutuhan.

```python
from functools import wraps

def repeter(fois):
    def decorer(fonction):
        @wraps(fonction)
        def enveloppe(*args, **kwargs):
            return [fonction(*args, **kwargs) for _ in range(fois)]
        return enveloppe
    return decorer

@repeter(2)
def saluer(prenom):
    """Construit une salutation."""
    return f"Bonjour {prenom}"

assert saluer("Sam") == ["Bonjour Sam", "Bonjour Sam"]
assert saluer.__name__ == "saluer"
```

## Pengecualian dan validasi

except spesifik menangani kegagalan yang diperkirakan; else setelah try berhasil dan finally saat keluar. raise menandakan kegagalan, raise from mempertahankan penyebab. Turunkan Exception untuk kesalahan domain. Tangani hanya kasus yang dapat dipulihkan agar cacat tidak tersembunyi.

```python
def lire_quantite(texte):
    try:
        quantite = int(texte)
    except ValueError as erreur:
        raise ValueError("La quantité doit être un entier") from erreur
    if quantite < 0:
        raise ValueError("La quantité doit être positive ou nulle")
    return quantite

assert lire_quantite("3") == 3
try:
    lire_quantite("-2")
except ValueError:
    print("Erreur attendue traitée")
```

## Berkas dan context manager

with mengatur masuk/keluar konteks dan menutup berkas. Mode w membuat/mengganti, a menambah, r membaca dan b memilih biner. Context manager memakai __enter__/__exit__ atau contextlib.contextmanager. Jalur relatif bergantung folder kerja; Path(__file__).parent menunjuk folder skrip.

```python
from pathlib import Path
from tempfile import TemporaryDirectory

with TemporaryDirectory() as dossier:
    chemin = Path(dossier) / "notes.txt"
    with chemin.open("w", encoding="utf-8") as fichier:
        fichier.write("Python\n")
    with chemin.open(encoding="utf-8") as fichier:
        assert fichier.read() == "Python\n"
```

## Perhitungan ilmiah dasar

math menyediakan fungsi real, cmath kompleks, statistics statistik deskriptif, dan random pilihan pseudoacak. Generator lokal dengan seed membuat tes terulang. Gunakan secrets untuk token keamanan.

```python
import cmath
import math
import random
import statistics

assert math.isclose(math.sqrt(2) ** 2, 2)
assert cmath.sqrt(-1) == 1j
assert statistics.mean([3, 6, 9]) == 6
assert statistics.median([3, 6, 20]) == 6

generateur = random.Random(42)
tirages = [generateur.randint(1, 6) for _ in range(4)]
assert len(tirages) == 4
assert all(1 <= valeur <= 6 for valeur in tirages)
```

## Baris perintah dan sys

sys.argv berisi argumen dengan nama skrip biasanya pada indeks 0. sys.exit mengakhiri dengan status; stdin, stdout dan stderr adalah aliran standar. argparse mengurus opsi, bantuan dan validasi dasar. Dalam skrip, parse_args() membaca argumen terminal, misalnya `python message.py --fois 3`.

```python
import argparse

analyseur = argparse.ArgumentParser(description="Répéter un message")
analyseur.add_argument("--fois", type=int, default=1)
options = analyseur.parse_args(["--fois", "3"])
assert options.fois == 3
```

## Pencatatan log

Tingkat umum: DEBUG, INFO, WARNING, ERROR, CRITICAL. Logger mengeluarkan kejadian, handler memilih tujuan, formatter tampilan. basicConfig untuk pengaturan sederhana; dictConfig/fileConfig untuk konfigurasi terpusat. Filter dan level mengatur aliran. RotatingFileHandler membatasi berkas; SMTPHandler memerlukan lingkungan pengiriman yang dikonfigurasi.

```python
import logging
from io import StringIO

sortie = StringIO()
journal = logging.getLogger("fiche.exemple")
journal.setLevel(logging.INFO)
journal.propagate = False
handler = logging.StreamHandler(sortie)
handler.setFormatter(logging.Formatter("%(levelname)s %(message)s"))
journal.addHandler(handler)
try:
    journal.info("Traitement de %s lignes", 12)
    assert "INFO Traitement de 12 lignes" in sortie.getvalue()
finally:
    journal.removeHandler(handler)
    handler.close()
```

## Konfigurasi INI dengan configparser

ConfigParser mengelompokkan nilai teks dalam bagian. getint/getboolean mengonversinya. read membaca berkas; defaults serta interpolasi berbagi nilai. Validasi pengaturan wajib saat mulai dan simpan rahasia di luar contoh serta repositori.

```python
import configparser

configuration = configparser.ConfigParser()
configuration.read_string("[application]\nnom = Atelier\nlimite = 12\nactif = yes\n")
assert configuration["application"]["nom"] == "Atelier"
assert configuration.getint("application", "limite") == 12
assert configuration.getboolean("application", "actif")
```

## Tanggal, waktu dan durasi

date menyimpan tanggal, datetime tanggal/waktu, timedelta durasi. Gunakan waktu dengan zona saat bertukar antarsistem. strptime membaca format dikenal; strftime memformat teks. zoneinfo menyediakan aturan IANA, termasuk perubahan waktu musiman.

```python
from datetime import date, datetime, timedelta, timezone

debut = date(2026, 12, 9)
assert debut + timedelta(days=3) == date(2026, 12, 12)
instant = datetime(2026, 12, 9, 16, 0, tzinfo=timezone.utc)
texte = instant.isoformat()
assert datetime.fromisoformat(texte) == instant
assert debut.strftime("%Y-%m-%d") == "2026-12-09"
```

## JSON dan serialisasi Python

dumps/loads bekerja dengan string; dump/load dengan berkas. Kunci objek JSON berupa string; tanggal dan objek khusus perlu representasi eksplisit. Batasi ukuran data luar. pickle menyimpan objek Python tetapi dapat mengeksekusi kode ketika dimuat; hanya muat sumber yang asalnya terkendali dan terverifikasi.

```python
import json

profil = {"prenom": "Zoé", "lecons": ["listes", "tuples"], "actif": True}
texte = json.dumps(profil, ensure_ascii=False)
assert "Zoé" in texte
assert json.loads(texte) == profil
```

## Menyusun pesan surel

email membentuk pesan serta header; smtplib berkomunikasi dengan SMTP. Contoh hanya menyiapkan pesan dalam memori. Pengiriman nyata memerlukan server, port, koneksi terenkripsi yang sesuai dan autentikasi penyedia. add_attachment menambahkan lampiran.

```python
from email.message import EmailMessage

message = EmailMessage()
message["Subject"] = "Progression Python"
message["From"] = "atelier@example.com"
message["To"] = "apprenant@example.com"
message.set_content("Votre fiche de progression est prête.")

assert message["Subject"] == "Progression Python"
assert "progression" in message.get_content()
```

## Interupsi dan sinyal

signal menghubungkan kejadian sistem dengan handler. SIGINT keyboard biasanya menjadi KeyboardInterrupt. Sinyal tersedia bergantung sistem. Tangani interupsi di titik masuk untuk mengakhiri dengan rapi; handler Python berjalan pada utas utama dan signal.signal memiliki batas platform, khususnya Windows.

```python
import signal

gestionnaire = signal.getsignal(signal.SIGINT)
assert gestionnaire is not None
```

## Proyek mini yang menghubungkan konsep

Ikuti [proyek nilai dan JSON](/id/tutoriels/mini-projet-notes-json-python/): list dictionary, validasi nilai 0–20, rata-rata, kelulusan minimal 10 dan ekspor JSON. Mulai dari tiga rekaman; uji list kosong, nilai salah dan nama sama. Tambahkan opsi keluaran serta log jumlah baris. Tinjau [pelajaran](/id/cours/), [tuple](/id/cours/tuples-python/), [pola](/id/exercices/motifs-python/) dan [kelas](/id/tutoriels/classes-objets-python/).
