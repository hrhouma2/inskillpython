---
title: "Python 小项目：成绩分析与 JSON 导出"
description: "构建完整 Python 小项目，验证成绩、计算平均值并导出 JSON 报告，包含可下载代码和内置检查。"
category: tutoriels
label: "教程 · 引导项目"
minutes: 15
order: 13
published: 2026-12-09
updated: 2026-12-26
related: [fonctions-python, python-reference-complete]
locale: zh-Hans
translationKey: mini-projet-notes-json-python
---
已有三份成绩，现在收到第四份成绩。满分 `20` 分，Aya 得了 `9` 分。运行程序前，先猜一猜，平均分、及格人数和及格率会怎么变？只需 Python 3 标准库。

## 确定预期结果

14、8、17 的平均值为 13，最小 8，最大 17，以 10 为及格线时有 2 人通过。姓名是文本，分数是 0–20 的数字。写报告前拒绝无效输入。

## 准备并运行

下载代码并解压到独立项目目录。Windows 执行 py exemple-01.py，macOS/Linux 执行 python3 exemple-01.py。每次成功运行都会在脚本目录中创建或覆盖 `resultats.json` 和 `variante.json`。请使用独立目录和示例数据。

## 完整程序

analyser_notes 验证记录后返回报告。主块提供数据、检查结果并写入 JSON，接下来的块给出预期输出。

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

## 理解设计决定

先验证后计算。bool 是 int 的子类型，须明确拒绝；math.isfinite 排除 NaN。strip 清理姓名，同名记录仍独立。计算函数与文件写入分离。ensure_ascii=False 保留易读字符，重新读取文件验证保存结果。

## 扩展项目

同时打开两个文件，查看 `apprenants`。只有 `variante.json` 中应有 Aya。`dossiers + [...]` 会创建新列表。如果使用 `dossiers.append(...)`，原列表也会改变，`len(dossiers) == 3` 就会检查失败。

**两次都是两人及格，及格率也相同吗？** 前三人的总分为 `39`。加上 Aya 的成绩后，平均分为 `48 / 4 = 12`。及格人数仍为两人，及格率从 `2 / 3 ≈ 66.7%` 降到 `2 / 4 = 50%`。可用终端输出的最后一列来计算。

**自己试一试。** 保留前三人的成绩。在 `avec_aya` 中，把 Aya 的分数从 `9` 改为 `10`。分数有效，为什么程序会停止？

<details><summary>查看错误原因并验证新报告</summary>

这里的 `AssertionError` 表示测试仍使用原来的预期结果。现在总分是 `49`，`10` 分也算及格。在 `variante` 的测试中，把 `moyenne` 的预期值改为 `12.25`，把 `reussites` 改为 `3`，`effectif` 仍为 `4`。再次运行，最后一行应为 `variante.json | 12.25 | 3/4`。

程序先运行测试，再调用两次 `exporter`。如果测试失败，旧文件可能还在。使用 JSON 前请先查看终端输出。`analyser_notes` 抛出 `ValueError` 表示输入无效，例如姓名中只有空格。`cas_invalides` 的测试会捕获这个错误。

</details>

增加 JSON 输入、输出路径参数和 unittest。参阅[完整参考](/zh-hans/guides/python-reference-complete/)、[json](https://docs.python.org/3.13/library/json.html)与[statistics](https://docs.python.org/3.13/library/statistics.html)。
