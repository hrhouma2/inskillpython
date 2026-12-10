---
title: "Python 小项目：成绩分析与 JSON 导出"
description: "构建完整 Python 小项目，验证成绩、计算平均值并导出 JSON 报告，包含可下载代码和内置检查。"
category: tutoriels
label: "教程 · 引导项目"
minutes: 15
order: 13
published: 2026-12-09
updated: 2026-12-09
related: [fonctions-python, python-reference-complete]
locale: zh-Hans
translationKey: mini-projet-notes-json-python
---
结合列表、字典、条件、函数与文件，将三份成绩转成 JSON 报告。只使用 Python 3 标准库。

## 确定预期结果

14、8、17 的平均值为 13，最小 8，最大 17，以 10 为及格线时有 2 人通过。姓名是文本，分数是 0–20 的数字。写报告前拒绝无效输入。


## 准备并运行

下载代码并解压到独立项目目录。Windows 执行 py exemple-01.py，macOS/Linux 执行 python3 exemple-01.py。脚本旁会创建或覆盖 resultats.json，请在合适目录运行。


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

## 理解设计决定

先验证后计算。bool 是 int 的子类型，须明确拒绝；math.isfinite 排除 NaN。strip 清理姓名，同名记录仍独立。计算函数与文件写入分离。ensure_ascii=False 保留易读字符，重新读取文件验证保存结果。


## 扩展项目

添加分数 9 后平均值为 12，通过人数仍为 2。测试 20、空姓名、空记录列表。增加 JSON 输入、输出路径参数和 unittest。参阅[完整参考](/zh-hans/guides/python-reference-complete/)、[json](https://docs.python.org/3.13/library/json.html)与[statistics](https://docs.python.org/3.13/library/statistics.html)。
