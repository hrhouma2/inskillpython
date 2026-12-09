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
    blocks = re.findall(r"^```python[^\n]*\n(.*?)^```", source, re.MULTILINE | re.DOTALL)
    for number, code in enumerate(blocks, start=1):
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
            count += 1

if count == 0:
    raise RuntimeError("Aucun exemple Python trouvé")

print(f"{count} exemples Python exécutés avec succès.")
