"""Keep the Noto Sans SC glyphs actually used by the Chinese learning content.

Optional regeneration: python -m pip install fonttools brotli
Then run this script from the repository root. Generated fonts stay committed.
"""
import json
import re
import shutil
from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont

root = Path(__file__).resolve().parents[1]
package = root / 'node_modules/@fontsource-variable/noto-sans-sc'
sources = [*root.glob('src/content/lessons/zh-hans/*.md'), *root.glob('src/content/policies/zh-hans/*.md'), *root.glob('src/lib/translations/zh-hans/*.json'), root / 'src/lib/locales.mjs', root / 'src/lib/privacy.ts', root / 'src/lib/international-information.ts', root / 'src/lib/site-information.ts', root / 'src/lib/references.ts']
sources.append(root / 'src/lib/bug-copy.json')
# Include translated workshops rendered outside of Markdown and the language packs.
sources.extend(root / 'src/components' / filename for filename in ('VoteLab.astro', 'MorpionLab.astro', 'Home.astro'))
used = {ord(char) for source in sources for char in source.read_text(encoding='utf-8')}
# Intl.DateTimeFormat produces these calendar labels at render time.
used.update(map(ord, '年月日星期周'))
target = root / 'public/fonts/noto-sans-sc'
target.mkdir(parents=True, exist_ok=True)
css = []
covered = set()
manifest = []
before = after = 0
declared = {}
for rule in re.findall(r'@font-face\s*\{([^}]+)\}', (package / 'index.css').read_text(encoding='utf-8')):
    filename = re.search(r'url\(\./files/([^\)]+)\)', rule).group(1)
    allowed = set()
    for first, last in re.findall(r'U\+([0-9a-f]+)(?:-([0-9a-f]+))?', rule, re.I):
        allowed.update(range(int(first, 16), int(last or first, 16) + 1))
    declared[filename] = allowed
for filename in sorted((package / 'files').glob('*-wght-normal.woff2')):
    font = TTFont(filename)
    available = set(font.getBestCmap())
    selected = used & available & declared[filename.name]
    if not selected:
        font.close()
        continue
    # Preserve variable weights, shaping and font metadata, while dropping unused glyphs.
    options = subset.Options()
    options.layout_features = ['*']
    subsetter = subset.Subsetter(options=options)
    subsetter.populate(unicodes=selected)
    subsetter.subset(font)
    font.flavor = 'woff2'
    output = target / filename.name
    font.save(output)
    covered |= selected
    before += filename.stat().st_size
    after += output.stat().st_size
    ranges = ','.join(f'U+{value:X}' for value in sorted(selected))
    css.append("@font-face{font-family:'Noto Sans SC Variable';font-style:normal;font-display:swap;font-weight:100 900;src:url('/fonts/noto-sans-sc/" + output.name + "') format('woff2');unicode-range:" + ranges + ';}')
    manifest.append({'file': output.name, 'codepoints': sorted(selected)})
    font.close()
assert not {value for value in used - covered if 0x3400 <= value <= 0x9fff}, 'A used Chinese character is missing'
retained = {item['file'] for item in manifest}
for old in target.glob('*.woff2'):
    if old.name not in retained:
        old.unlink()
(root / 'src/styles/chinese-fonts.css').write_text('\n'.join(css) + '\n', encoding='utf-8')
(target / 'coverage.json').write_text(json.dumps(manifest, separators=(',', ':')), encoding='utf-8')
shutil.copyfile(package / 'LICENSE', target / 'LICENSE.txt')
print(f'{len(manifest)} subsets: {before:,} -> {after:,} bytes; all used Chinese characters covered')
