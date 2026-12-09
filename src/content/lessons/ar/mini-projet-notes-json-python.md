---
title: مشروع بايثون صغير لتحليل الدرجات وتصدير JSON
description: ابنِ مشروع بايثون كاملًا للتحقق من الدرجات وحساب المتوسط وتصدير تقرير JSON. شيفرة قابلة للتنزيل واختبارات وشرح لقرارات البرنامج.
category: tutoriels
label: تطبيق عملي · مشروع موجّه
minutes: 15
order: 13
published: 2026-12-09
updated: 2026-12-09
related: [fonctions-python, python-reference-complete]
locale: ar
translationKey: mini-projet-notes-json-python
---
يربط هذا المشروع القوائم والقواميس والشروط والدوال والملفات. ستبني تقريرًا من ثلاث درجات ثم تحفظه بتنسيق JSON. يستخدم البرنامج المكتبة القياسية لبايثون 3 فقط.

## تحديد النتيجة المتوقعة

درجات المتعلّمين الثلاثة هي `14` و`8` و`17`. المتوسط المتوقع `13`، وأقل درجة `8` وأعلاها `17`. يحقق شخصان حد النجاح المحدد بـ`10`.

يحتوي كل سجل على اسم نصي ودرجة عددية بين `0` و`20`. يبلّغ البرنامج عن السجل غير الصالح قبل كتابة التقرير.

## إعداد المشروع وتشغيله

نزّل الشيفرة من الزر أعلى الصفحة وفك ضغطها في مجلد للعمل. افتح الطرفية في هذا المجلد. على Windows شغّل `py exemple-01.py`، وعلى macOS وLinux استخدم `python3 exemple-01.py`.

ينشئ التنفيذ الملف `resultats.json` في مجلد البرنامج أو يستبدل محتواه إن كان موجودًا. استخدم مجلد عمل مخصصًا للاحتفاظ بالنتيجة بجانب الشيفرة.

## البرنامج الكامل

تتحقق الدالة `analyser_notes` من المدخلات وتبني التقرير. يمرر الجزء الرئيسي البيانات إليها ويتحقق من النتيجة ثم يكتب JSON.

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

## فهم قرارات البرنامج

تسبق عملية التحقق الحساب حتى تشارك كل درجة في تقرير متسق. تُعالج القيم المنطقية صراحةً لأن `bool` جزء من تسلسل أنواع الأعداد الصحيحة في بايثون. تستبعد `math.isfinite` قيمًا مثل `NaN` التي قد تفسد الإحصاءات.

ينظف البرنامج الاسم باستخدام `strip` ويحتفظ بكل سجل مستقلًا. لذلك يمكن لشخصين حمل الاسم نفسه دون دمج درجتيهما.

تعيد الدالة قاموسًا بصورة مستقلة عن كتابة الملف. يمكنك إعادة استخدام الحساب في برنامج آخر واختيار تنسيق إخراج مختلف. يحافظ `ensure_ascii=False` على وضوح المحارف في JSON. وتتحقق إعادة القراءة النهائية من مطابقة البيانات المحفوظة للتقرير.

## تطوير المشروع

أضف درجة رابعة قيمتها `9`. يجب أن يصبح المتوسط `12` وأن يبقى عدد الناجحين `2`. جرّب بعد ذلك الدرجة `20` واسمًا فارغًا وقائمة سجلات فارغة لملاحظة التحقق.

يمكنك لاحقًا قراءة السجلات من ملف JSON وإضافة وسيط لسطر الأوامر يختار ملف النتيجة وكتابة اختبارات باستخدام `unittest`. يجمع [المرجع الشامل](/ar/guides/python-reference-complete/) المفاهيم التي تحتاج إليها.

يشرح [توثيق json](https://docs.python.org/3/library/json.html) تسلسل البيانات، ويعرض [توثيق statistics](https://docs.python.org/3/library/statistics.html) حسابات إحصائية إضافية لتطوير التقرير.
