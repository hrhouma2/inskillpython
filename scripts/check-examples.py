"""Exécute chaque bloc Python publié dans un environnement temporaire."""

import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

root = Path(__file__).resolve().parents[1]
count = 0

for lesson in sorted((root / "src/content/lessons").glob("*.md")):
    source = lesson.read_text(encoding="utf-8")
    blocks = re.finditer(r"^```python[^\n]*\n(.*?)^```", source, re.MULTILINE | re.DOTALL)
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
            count += 1

if count == 0:
    raise RuntimeError("Aucun exemple Python trouvé")

print(f"{count} exemples Python exécutés avec succès.")
