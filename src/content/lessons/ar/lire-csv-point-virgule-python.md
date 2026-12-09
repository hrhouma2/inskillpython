---
title: قراءة ملف CSV مفصول بفاصلة منقوطة في بايثون
description: اقرأ ملفات CSV ذات الفاصلة المنقوطة باستخدام csv.DictReader. نزّل ملف المثال وحوّل الأعداد واحسب مجموعًا باستخدام المكتبة القياسية.
category: tutoriels
label: تطبيق عملي · ملفات CSV
minutes: 9
order: 7
published: 2026-12-09
updated: 2026-12-09
related: [boucle-for-python, fonctions-python]
locale: ar
translationKey: lire-csv-point-virgule-python
---
هل تفتح ملف CSV فتظهر القيم كلها في عمود واحد؟ قد يكون الملف مفصولًا بفواصل منقوطة بينما يتوقع القارئ فاصلة عادية. يتيح الموديول `csv` من المكتبة القياسية اختيار الفاصل المناسب.

## إعداد البيانات

[نزّل الملف ventes.csv](/exemples/ventes.csv) وضعه بجانب برنامجك. يحتوي على سطر عناوين وسطرين من المبيعات.

```text
produit;quantite;prix_unitaire
carnet;2;4.50
stylo;3;1.20
```

يحتوي كل سطر على ثلاثة حقول. تستخدم الأسعار نقطة عشرية. قيمة البيع الأول `9.00` يورو والثاني `3.60` يورو، ولذلك فالمجموع المتوقع `12.60` يورو.

## قراءة الملف باستخدام DictReader

حدد الفاصل باستخدام `delimiter=";"`. تستخدم `DictReader` السطر الأول لتسمية الأعمدة، ثم تحوّل كل سطر تالٍ إلى قاموس.

```python file
import csv
from pathlib import Path

chemin = Path(__file__).with_name("ventes.csv")

with chemin.open(encoding="utf-8-sig", newline="") as fichier:
    lecteur = csv.DictReader(fichier, delimiter=";")
    for ligne in lecteur:
        print(ligne["produit"], ligne["quantite"])
```

يعرض البرنامج `carnet 2` ثم `stylo 3`. يُبنى المسار انطلاقًا من ملف بايثون للوصول إلى CSV الموجود في المجلد نفسه. احفظ البرنامج في ملف `.py` وشغّله من الطرفية.

يقبل الترميز `utf-8-sig` علامة BOM التي توجد في بعض صادرات UTF-8. يترك `newline=""` إدارة نهايات الأسطر للموديول `csv`. إذا كان ملفك بترميز آخر، فاستخدم الترميز الفعلي للملف.

## تحويل الأعداد وإجراء الحساب

الحقول التي تقرؤها `DictReader` نصوص. حوّل الكمية والسعر قبل الضرب. يستخدم المثال التالي ملفًا في الذاكرة كي تستطيع تشغيله مستقلًا.

```python
import csv
from decimal import Decimal
from io import StringIO

donnees = "produit;quantite;prix_unitaire\ncarnet;2;4.50\nstylo;3;1.20\n"
fichier = StringIO(donnees)
total = Decimal("0")

for ligne in csv.DictReader(fichier, delimiter=";"):
    quantite = int(ligne["quantite"])
    prix = Decimal(ligne["prix_unitaire"])
    total += quantite * prix

print(f"Total = {total:.2f} euros")
assert total == Decimal("12.60")
```

النتيجة `Total = 12.60 euros`. يحتفظ النوع `Decimal` هنا بتمثيل عشري دقيق للمبالغ.

## حل الأخطاء الشائعة

يعني `KeyError` عند الوصول إلى `produit` أن هذا المفتاح غير موجود. افحص العناوين باستخدام `print(lecteur.fieldnames)` وراجع الفاصل والإملاء والمسافات والترميز.

يدل `FileNotFoundError` على أن المسار لا يشير إلى ملف متاح. تحقق من وجود `ventes.csv` بجانب البرنامج عند استخدام المثال الذي يعتمد على `Path(__file__)`.

لا تحوّل `Decimal` السعر المكتوب `4,50` مباشرة. إذا كنت تعرف تنسيق المصدر، يمكنك استبدال الفاصلة العشرية بنقطة قبل التحويل. تحقق أيضًا من الحقول المفقودة أو غير الصالحة عند قراءة ملفات من مصادر متغيرة.

## إعادة استخدام الحل

عدّل أسماء الأعمدة واستبدل ملف المثال بملفك. ابدأ بسطرين تستطيع حساب مجموعهما يدويًا.

يوضح [توثيق الموديول csv](https://docs.python.org/3/library/csv.html) خيارات القراءة. وتستخدم [تمارين for](/ar/exercices/boucle-for-python/) البيانات نفسها للتدريب.
