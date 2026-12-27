"""Exécute chaque bloc Python publié dans un environnement temporaire."""

import argparse
import json
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path
from zipfile import ZipFile

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--archives', action='store_true', help='Vérifier aussi les archives du site construit')
options = parser.parse_args()

root = Path(__file__).resolve().parents[1]
count = 0

for lesson in sorted((root / "src/content/lessons").rglob("*.md")):
    source = lesson.read_text(encoding="utf-8")
    input_metadata = re.search(r'^exampleInputs: (\{.*\})$', source, re.MULTILINE)
    example_inputs = json.loads(input_metadata.group(1)) if input_metadata else {}
    blocks = list(re.finditer(r"^```python[^\n]*\n(.*?)^```", source, re.MULTILINE | re.DOTALL))
    for number, block in enumerate(blocks, start=1):
        code = block.group(1)
        with tempfile.TemporaryDirectory() as temporary:
            directory = Path(temporary)
            shutil.copy(root / "public/exemples/ventes.csv", directory / "ventes.csv")
            program = directory / "exemple.py"
            program.write_text(code, encoding="utf-8")
            result = subprocess.run(
                [sys.executable, "-I", "-X", "utf8", str(program)],
                capture_output=True,
                input=example_inputs.get(str(number), ''),
                text=True,
                encoding="utf-8",
                timeout=10,
                cwd=directory,
            )
            if result.returncode:
                raise RuntimeError(f"{lesson.name}, bloc {number}\n{result.stderr}")
            expected = re.match(r"\s*```text\n(.*?)^```", source[block.end():], re.MULTILINE | re.DOTALL)
            if expected and result.stdout.rstrip("\r\n") != expected.group(1).rstrip("\r\n"):
                raise AssertionError(f"{lesson.name}, bloc {number} résultat inattendu")
            if lesson.stem == 'boucle-for-python' and number == 3:
                # Replay the reader's edits using the same CSV shipped in the ZIP.
                csv_file = directory / 'ventes.csv'
                data = csv_file.read_bytes()
                assert data.endswith(b'\n'), 'Le CSV doit finir sur une ligne complète'
                assert data.decode('utf-8-sig').splitlines() == [
                    'produit;quantite;prix_unitaire', 'carnet;2;4.50', 'stylo;3;1.20'
                ]
                for quantity, total in ((4, '9'), (0, '5')):
                    csv_file.write_bytes(data + f'gomme;{quantity};0.80\n'.encode('ascii'))
                    edited = subprocess.run(
                        [sys.executable, '-I', '-X', 'utf8', str(program)],
                        capture_output=True, text=True, encoding='utf-8',
                        timeout=10, cwd=directory, check=True,
                    )
                    assert edited.stdout.strip() == total, f'{lesson}: CSV modifié incorrect'
            if lesson.stem == 'mini-projet-notes-json-python' and number == 1:
                for filename, percentage in (('resultats.json', 66.67), ('variante.json', 50)):
                    report = json.loads((directory / filename).read_text(encoding='utf-8'))
                    assert report['taux_reussite_pct'] == percentage
            count += 1
    if options.archives and blocks:
        relative_parent = lesson.relative_to(root / 'src/content/lessons').parent
        prefix = '' if str(relative_parent) == '.' else relative_parent.as_posix()
        directory = root / 'dist' / prefix / 'exemples'
        with ZipFile(directory / f'{lesson.stem}.zip') as archive:
            assert 'README.md' in archive.namelist(), f'{lesson.name} notice absente'
            assert archive.testzip() is None, f'{lesson.name} archive endommagée'
            for number, block in enumerate(blocks, start=1):
                filename = f'exemple-{number:02d}.py'
                assert archive.read(filename).decode('utf-8') == block.group(1), f'{lesson.name} code différent'
            if any('ventes.csv' in block.group(1) for block in blocks):
                assert archive.read('ventes.csv') == (root / 'public/exemples/ventes.csv').read_bytes()
            if example_inputs:
                assert json.loads(archive.read('entrees-exemples.json')) == example_inputs

if count == 0:
    raise RuntimeError("Aucun exemple Python trouvé")

print(f"{count} exemples Python exécutés avec succès.")
