---
title: مشروع بايثون صغير لتحليل الدرجات وتصدير JSON
description: ابنِ مشروع بايثون كاملًا للتحقق من الدرجات وحساب المتوسط وتصدير تقرير JSON. شيفرة قابلة للتنزيل واختبارات وشرح لقرارات البرنامج.
category: tutoriels
label: تطبيق عملي · مشروع موجّه
minutes: 15
order: 13
published: 2026-12-09
updated: 2026-12-26
related: [fonctions-python, python-reference-complete]
locale: ar
translationKey: mini-projet-notes-json-python
---
بعد إعلان درجات ثلاثة طلاب، وصلت ورقة رابعة. حصلت آية على `9` من `20`. قبل تشغيل البرنامج، توقّع ما سيحدث للمتوسط وعدد الناجحين ونسبة النجاح. ستحتاج فقط إلى مكتبة بايثون 3 القياسية.

## تحديد النتيجة المتوقعة

درجات المتعلّمين الثلاثة هي `14` و`8` و`17`. المتوسط المتوقع `13`، وأقل درجة `8` وأعلاها `17`. يحقق شخصان حد النجاح المحدد بـ`10`.

يحتوي كل سجل على اسم نصي ودرجة عددية بين `0` و`20`. يبلّغ البرنامج عن السجل غير الصالح قبل كتابة التقرير.

## إعداد المشروع وتشغيله

نزّل الشيفرة من الزر أعلى الصفحة وفك ضغطها في مجلد للعمل. افتح الطرفية في هذا المجلد. على Windows شغّل `py exemple-01.py`، وعلى macOS وLinux استخدم `python3 exemple-01.py`.

في كل تشغيل ناجح ينشئ البرنامج الملفين `resultats.json` و`variante.json` بجانب البرنامج أو يستبدل محتواهما. استخدم مجلدًا مخصصًا وبيانات المثال الخيالية.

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

## فهم قرارات البرنامج

تسبق عملية التحقق الحساب حتى تشارك كل درجة في تقرير متسق. تُعالج القيم المنطقية صراحةً لأن `bool` جزء من تسلسل أنواع الأعداد الصحيحة في بايثون. تستبعد `math.isfinite` قيمًا مثل `NaN` التي قد تفسد الإحصاءات.

ينظف البرنامج الاسم باستخدام `strip` ويحتفظ بكل سجل مستقلًا. لذلك يمكن لشخصين حمل الاسم نفسه دون دمج درجتيهما.

تعيد الدالة قاموسًا بصورة مستقلة عن كتابة الملف. يمكنك إعادة استخدام الحساب في برنامج آخر واختيار تنسيق إخراج مختلف. يحافظ `ensure_ascii=False` على وضوح المحارف في JSON. وتتحقق إعادة القراءة النهائية من مطابقة البيانات المحفوظة للتقرير.

## تطوير المشروع

افتح الملفين جنبًا إلى جنب وابحث عن `apprenants`. يجب أن يظهر اسم `Aya` في `variante.json` فقط. ينشئ التعبير `dossiers + [...]` قائمة جديدة. أما `dossiers.append(...)` فيعدّل القائمة الأصلية، فيفشل الاختبار `len(dossiers) == 3`.

**نجح طالبان في الحالتين. فماذا عن النسبة؟** مجموع الدرجات الثلاث هو `39`. بعد إضافة درجة آية يصبح المتوسط `48 / 4 = 12`. يبقى عدد الناجحين اثنين، لكن نسبة النجاح تنخفض من `2 / 3 ≈ 66.7%` إلى `2 / 4 = 50%`. يعرض العمود الأخير في الطرفية الكسر الذي تستخدمه لحساب كل نسبة.

**دورك الآن.** احتفظ بالدرجات الثلاث الأولى. في `avec_aya` غيّر درجة آية من `9` إلى `10`. لماذا يتوقف البرنامج مع أن الدرجة صحيحة؟

<details><summary>تشخيص الخطأ والتحقق من التقرير الجديد</summary>

يشير `AssertionError` هنا إلى أن الاختبار ما زال يتوقع النتيجة السابقة. أصبح المجموع `49` ودرجة `10` تكفي للنجاح. في اختبارات `variante` اجعل القيمة المتوقعة لـ `moyenne` تساوي `12.25` ولـ `reussites` تساوي `3`. أبقِ `effectif` عند `4`. أعد التشغيل وتحقق من أن السطر الأخير يعرض `variante.json | 12.25 | 3/4`.

تسبق الاختبارات استدعاءَي `exporter`، لذلك قد يبقى ملف قديم على القرص إذا فشل اختبار. راجع الطرفية قبل الاعتماد على ملف JSON. يشير `ValueError` من `analyser_notes` إلى إدخال غير صالح مثل اسم مكوّن من مسافات فقط. تلتقط اختبارات `cas_invalides` هذا الخطأ عمدًا.

</details>

يمكنك لاحقًا قراءة السجلات من ملف JSON وإضافة وسيط لسطر الأوامر يختار ملف النتيجة وكتابة اختبارات باستخدام `unittest`. يجمع [المرجع الشامل](/ar/guides/python-reference-complete/) المفاهيم التي تحتاج إليها.

يشرح [توثيق json](https://docs.python.org/3/library/json.html) تسلسل البيانات، ويعرض [توثيق statistics](https://docs.python.org/3/library/statistics.html) حسابات إحصائية إضافية لتطوير التقرير.
