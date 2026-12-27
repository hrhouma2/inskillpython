---
title: "Proyek mini Python: analisis nilai dan ekspor JSON"
description: "Buat proyek Python yang memvalidasi nilai, menghitung rata-rata dan menulis laporan JSON dengan kode unduhan serta pemeriksaan bawaan."
category: tutoriels
label: "Tutorial · Proyek terpandu"
minutes: 15
order: 13
published: 2026-12-09
updated: 2026-12-26
related: [fonctions-python, python-reference-complete]
locale: id
translationKey: mini-projet-notes-json-python
---
Setelah nilai tiga siswa diumumkan, satu lembar jawaban lagi masuk. Aya mendapat nilai `9` dari `20`. Sebelum menjalankan program, coba tebak apa yang terjadi pada rata-rata, jumlah siswa yang lulus, dan persentase kelulusan. Anda hanya memerlukan pustaka standar Python 3.

## Menentukan hasil

Nilai 14, 8, 17 memberi rata-rata 13, minimum 8, maksimum 17 dan dua kelulusan pada batas 10. Nama harus berupa teks dan nilai angka 0–20. Tolak data salah sebelum menulis laporan.

## Menyiapkan dan menjalankan

Unduh dan ekstrak kode ke folder proyek khusus. Jalankan `py exemple-01.py` di Windows atau `python3 exemple-01.py` di macOS/Linux. Setiap kali berhasil dijalankan, program membuat atau mengganti `resultats.json` dan `variante.json` di folder skrip. Gunakan folder khusus dan data fiktif dari contoh ini.

## Program lengkap

analyser_notes memvalidasi rekaman lalu mengembalikan laporan. Blok utama menyiapkan data, memeriksa hasil dan menulis JSON. Blok berikutnya menunjukkan keluaran yang diharapkan.

```python
import json
import math
from pathlib import Path

def analyser_notes(dossiers):
    """Valide les dossiers et calcule un bilan de notes sur vingt."""
    if not dossiers:
        raise ValueError("Ajoutez au moins une note")

    notes = []
    apprenants = []
    for dossier in dossiers:
        if not isinstance(dossier, dict):
            raise ValueError("Chaque dossier doit être un dictionnaire")

        prenom = dossier.get("prenom")
        note = dossier.get("note")
        if not isinstance(prenom, str) or not prenom.strip():
            raise ValueError("Le prénom doit contenir du texte")
        if (
            isinstance(note, bool)
            or not isinstance(note, (int, float))
            or (isinstance(note, float) and not math.isfinite(note))
            or not 0 <= note <= 20
        ):
            raise ValueError("La note doit être un nombre fini entre 0 et 20")

        notes.append(note)
        apprenants.append({"prenom": prenom.strip(), "note": note})

    reussites = sum(note >= 10 for note in notes)
    return {
        "effectif": len(notes),
        "moyenne": round(sum(notes) / len(notes), 2),
        "minimum": min(notes),
        "maximum": max(notes),
        "reussites": reussites,
        "taux_reussite_pct": round(100 * reussites / len(notes), 2),
        "apprenants": apprenants,
    }


def exporter(bilan, fichier):
    chemin = Path(__file__).with_name(fichier)
    chemin.write_text(
        json.dumps(bilan, ensure_ascii=False, indent=2, allow_nan=False),
        encoding="utf-8",
    )
    if json.loads(chemin.read_text(encoding="utf-8")) != bilan:
        raise ValueError(f"JSON != bilan ({fichier})")
    print(f"{fichier} | {bilan['moyenne']:.2f} | "
          f"{bilan['reussites']}/{bilan['effectif']}")


if __name__ == "__main__":
    dossiers = [
        {"prenom": "Lina", "note": 14},
        {"prenom": "Sam", "note": 8},
        {"prenom": "Noé", "note": 17},
    ]
    bilan = analyser_notes(dossiers)
    assert bilan["moyenne"] == 13
    assert bilan["effectif"] == 3
    assert bilan["reussites"] == 2
    assert bilan["taux_reussite_pct"] == 66.67

    avec_aya = dossiers + [{"prenom": "Aya", "note": 9}]
    variante = analyser_notes(avec_aya)
    assert variante["moyenne"] == 12
    assert variante["effectif"] == 4
    assert variante["reussites"] == 2
    assert len(dossiers) == 3

    for note, reussites in [(0, 0), (9, 0), (10, 1), (20, 1)]:
        essai = analyser_notes([{"prenom": "Test", "note": note}])
        assert essai["reussites"] == reussites

    cas_invalides = [
        [],
        [{"prenom": "  ", "note": 10}],
        [{"prenom": "Test", "note": -1}],
        [{"prenom": "Test", "note": 21}],
        [{"prenom": "Test", "note": True}],
        [{"prenom": "Test", "note": float("nan")}],
    ]
    for cas in cas_invalides:
        try:
            analyser_notes(cas)
        except ValueError:
            pass
        else:
            raise AssertionError(f"Données invalides acceptées : {cas}")

    exporter(bilan, "resultats.json")
    exporter(variante, "variante.json")
```

```text
resultats.json | 13.00 | 2/3
variante.json | 12.00 | 2/4
```

## Memahami keputusan program

Validasi mendahului hitungan. bool perlu ditolak secara eksplisit karena turunan int. math.isfinite menolak NaN. strip membersihkan nama; rekaman bernama sama tetap terpisah. Fungsi perhitungan terpisah dari penulisan berkas. ensure_ascii=False mempertahankan aksen; membaca ulang JSON memeriksa hasil tersimpan.

## Mengembangkan proyek

Buka kedua berkas berdampingan dan cari `apprenants`. Nama Aya hanya boleh muncul di `variante.json`. Ekspresi `dossiers + [...]` membuat daftar baru. Jika memakai `dossiers.append(...)`, daftar awal ikut berubah dan pengujian `len(dossiers) == 3` gagal.

**Dua siswa lulus di kedua laporan. Bagaimana dengan persentasenya?** Jumlah tiga nilai awal adalah `39`. Setelah nilai Aya masuk, rata-ratanya menjadi `48 / 4 = 12`. Jumlah siswa yang lulus tetap dua, tetapi persentasenya turun dari `2 / 3 ≈ 66,7%` menjadi `2 / 4 = 50%`. Kolom terakhir di terminal menampilkan pecahan untuk setiap kelompok.

**Giliran Anda.** Biarkan tiga nilai awal tetap sama. Dalam `avec_aya`, ubah nilai Aya dari `9` menjadi `10`. Mengapa program berhenti padahal nilainya valid?

<details><summary>Telusuri kesalahan dan periksa laporan baru</summary>

Di sini, `AssertionError` menunjukkan bahwa pengujian masih mengharapkan hasil lama. Jumlah nilai menjadi `49` dan nilai `10` sudah cukup untuk lulus. Dalam pengujian `variante`, ubah nilai yang diharapkan untuk `moyenne` menjadi `12.25` dan `reussites` menjadi `3`. Pertahankan `effectif` sebesar `4`. Jalankan kembali dan pastikan baris terakhir menampilkan `variante.json | 12.25 | 3/4`.

Pengujian berlangsung sebelum kedua pemanggilan `exporter`. Jika pengujian gagal, berkas lama mungkin masih tersimpan. Periksa terminal sebelum menggunakan JSON. Kesalahan `ValueError` dari `analyser_notes` menandakan masukan tidak valid, misalnya nama yang hanya berisi spasi. Pengujian `cas_invalides` sengaja menangkap kesalahan itu.

</details>

Tambahkan pembacaan JSON, opsi jalur keluaran dan unittest. Baca [referensi lengkap](/id/guides/python-reference-complete/), [json](https://docs.python.org/3.13/library/json.html) dan [statistics](https://docs.python.org/3.13/library/statistics.html).
