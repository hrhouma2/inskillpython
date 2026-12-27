---
title: حلقة for في بايثون مع ثلاثة تمارين محلولة
description: تدرّب على حلقة for بثلاثة تمارين متدرجة. اعرض قائمة واحسب مجموعًا واقرأ بيانات CSV مع تلميحات وحلول مشروحة ونتائج متوقعة.
category: exercices
label: تمارين · حلقة for
minutes: 20
order: 9
published: 2026-12-09
updated: 2026-12-26
related: [boucles-python, lire-csv-point-virgule-python]
locale: ar
translationKey: boucle-for-python
---
تستخدم التمارين المكتبة القياسية لبايثون 3. أنشئ ملفًا بامتداد `.py` وحاول حل كل تحدٍّ قبل فتح الحل. راجع [درس الحلقات](/ar/cours/boucles-python/) إذا احتجت إلى تذكّر الصياغة.

## التمرين الأول — عرض الأسماء

وصلت أربعة تسجيلات لورشة. اطبع بطاقة مرقمة لكل اسم غير فارغ حسب الترتيب، حتى لو تكرر الاسم. ما رقم بطاقة Jo؟

`[" Ana ", "  ", "Jo", "Ana"]`

<details><summary>تلميح</summary>

استخدم `strip()` قبل أن تقرر زيادة العدّاد.

</details>

<details><summary>اعرض الحل المشروح</summary>

```python
prenoms = [" Ana ", "  ", "Jo", "Ana"]
numero = 0
for brut in prenoms:
    prenom = brut.strip()
    if prenom:
        numero += 1
        print(numero, prenom)
```

```text
1 Ana
2 Jo
3 Ana
```

رقم Jo هو 2. الحقل الثاني مسافات فقط. إن ظهر الرقم 3 فأنت تعدّ الأسطر. زِد العدد عند إصدار بطاقة فقط. هناك شخصان باسم Ana.

</details>

## التمرين الثاني — حساب مجموع المبيعات

سجّل الصندوق المبيعات الأربع في الصفحة الرئيسية، ثم استردّ زبون مبلغ 8. احسب الرصيد قبل ردّ المبلغ وبعده. ماذا يحدث في يوم بلا عمليات؟

`[12, 8, 15, 5]`

<details><summary>تلميح</summary>

اكتب [دالة](/ar/cours/fonctions-python/) تبدأ من الصفر في كل استدعاء. مثّل المبلغ المسترد بعدد سالب واحتفظ بقائمة المبيعات الأصلية.

</details>

<details><summary>اعرض الحل المشروح</summary>

```python
def solde(mouvements):
    total = 0
    for montant in mouvements:
        total += montant
    return total


ventes = [12, 8, 15, 5]
print(solde(ventes))
print(solde(ventes + [-8]))
assert solde(ventes) == 40
assert solde(ventes + [-8]) == 32
assert solde([]) == 0
assert solde([-8]) == -8
```

```text
40
32
```

تتبّع الرصيد `12 → 20 → 35 → 40 → 32`. إذا انتهى عند سالب 8 فتحقّق من موضع تصفير المجموع. إذا ظهر 48 فراجع الإشارة. للقائمة الفارغة ولعملية استرداد واحدة اختباران مستقلان.

</details>

## التمرين الثالث — عدّ وحدات ملف CSV

يظهر في الصندوق سطران للمبيعات. هل نجهز قطعتين أم خمسًا؟ فكّ ضغط الملف وضع [ventes.csv](/exemples/ventes.csv) بجوار `exemple-03.py`. احسب عدد القطع من دون السعر.

<details><summary>تلميح</summary>

راجع الفاصل في [درس CSV](/ar/tutoriels/lire-csv-point-virgule-python/). حوّل قيمة `quantite` إلى عدد صحيح قبل جمعها.

</details>

<details><summary>اعرض الحل المشروح</summary>

```python
import csv
from pathlib import Path


def compter(lignes):
    unites = 0
    for ligne in csv.DictReader(lignes, delimiter=";"):
        unites += int(ligne["quantite"])
    return unites


test = ["produit;quantite", "A;2", "B;3"]
assert compter(test) == 5
assert compter(test + ["C;4"]) == 9
assert compter(test + ["C;0"]) == 5

chemin = Path(__file__).with_name("ventes.csv")
with chemin.open(encoding="utf-8-sig", newline="") as fichier:
    print(compter(fichier))
```

```text
5
```

دفتران وثلاثة أقلام تعني خمس قطع. تستخدم الاختبارات أسطرًا مستقلة. يقرأ الاستدعاء الأخير الملف الفعلي، فيمكنك تعديل نسختك من دون تغيير بيانات الاختبار.

</details>

## تحقق من فهمك

أضف السطر التالي في نهاية ملف CSV واحفظه وأعد التشغيل. يجب أن يظهر 9. استبدل 4 بصفر. يعود العدد إلى 5 رغم وجود ثلاثة أسطر مبيعات.

`gomme;4;0.80`

إن بقيت النتيجة 5 في المحاولة الأولى فأضف `print(chemin)` بعد تعريف `chemin` للتأكد من مسار الملف. عند ظهور `KeyError` للحقل `quantite`، راجع أسماء الأعمدة والفاصل.
