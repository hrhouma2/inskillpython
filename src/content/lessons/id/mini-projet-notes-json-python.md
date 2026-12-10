---
title: "Proyek mini Python: analisis nilai dan ekspor JSON"
description: "Buat proyek Python yang memvalidasi nilai, menghitung rata-rata dan menulis laporan JSON dengan kode unduhan serta pemeriksaan bawaan."
category: tutoriels
label: "Tutorial · Proyek terpandu"
minutes: 15
order: 13
published: 2026-12-09
updated: 2026-12-09
related: [fonctions-python, python-reference-complete]
locale: id
translationKey: mini-projet-notes-json-python
---
Gabungkan list, dictionary, kondisi, fungsi dan berkas untuk mengolah tiga nilai menjadi laporan JSON. Proyek hanya memakai pustaka standar Python 3.

## Menentukan hasil

Nilai 14, 8, 17 memberi rata-rata 13, minimum 8, maksimum 17 dan dua kelulusan pada batas 10. Nama harus berupa teks dan nilai angka 0–20. Tolak data salah sebelum menulis laporan.


## Menyiapkan dan menjalankan

Unduh dan ekstrak kode ke folder proyek khusus. Jalankan `py exemple-01.py` di Windows atau `python3 exemple-01.py` di macOS/Linux. Program membuat atau mengganti resultats.json di sebelah skrip; gunakan folder yang sesuai.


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
            or not math.isfinite(note)
            or not 0 <= note <= 20
        ):
            raise ValueError("La note doit être un nombre fini entre 0 et 20")

        notes.append(note)
        apprenants.append({"prenom": prenom.strip(), "note": note})

    return {
        "effectif": len(notes),
        "moyenne": round(sum(notes) / len(notes), 2),
        "minimum": min(notes),
        "maximum": max(notes),
        "reussites": sum(note >= 10 for note in notes),
        "apprenants": apprenants,
    }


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
    assert analyser_notes([{"prenom": "Test", "note": 0}])["minimum"] == 0

    for note_invalide in (-1, 21, True, float("nan")):
        try:
            analyser_notes([{"prenom": "Test", "note": note_invalide}])
        except ValueError:
            pass
        else:
            raise AssertionError("Une note invalide a été acceptée")

    chemin = Path(__file__).with_name("resultats.json")
    chemin.write_text(
        json.dumps(bilan, ensure_ascii=False, indent=2, allow_nan=False),
        encoding="utf-8",
    )
    bilan_relu = json.loads(chemin.read_text(encoding="utf-8"))
    assert bilan_relu == bilan
    print(f"Moyenne = {bilan['moyenne']:.2f}")
    print(f"Réussites = {bilan['reussites']}/{bilan['effectif']}")
```
```text
Moyenne = 13.00
Réussites = 2/3
```

## Memahami keputusan program

Validasi mendahului hitungan. bool perlu ditolak secara eksplisit karena turunan int. math.isfinite menolak NaN. strip membersihkan nama; rekaman bernama sama tetap terpisah. Fungsi perhitungan terpisah dari penulisan berkas. ensure_ascii=False mempertahankan aksen; membaca ulang JSON memeriksa hasil tersimpan.


## Mengembangkan proyek

Tambah nilai 9: rata-rata menjadi 12 dan kelulusan tetap 2. Uji nilai 20, nama kosong dan list kosong. Tambahkan pembacaan JSON, opsi jalur keluaran dan unittest. Baca [referensi lengkap](/id/guides/python-reference-complete/), [json](https://docs.python.org/3.13/library/json.html) dan [statistics](https://docs.python.org/3.13/library/statistics.html).
