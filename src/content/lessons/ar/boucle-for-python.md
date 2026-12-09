---
title: حلقة for في بايثون مع ثلاثة تمارين محلولة
description: تدرّب على حلقة for بثلاثة تمارين متدرجة. اعرض قائمة واحسب مجموعًا واقرأ بيانات CSV مع تلميحات وحلول مشروحة ونتائج متوقعة.
category: exercices
label: تمارين · حلقة for
minutes: 15
order: 9
published: 2026-12-09
updated: 2026-12-09
related: [boucles-python, lire-csv-point-virgule-python]
locale: ar
translationKey: boucle-for-python
---
تستخدم التمارين المكتبة القياسية لبايثون 3. أنشئ ملفًا بامتداد `.py` وحاول حل كل تحدٍّ قبل فتح الحل. راجع [درس الحلقات](/ar/cours/boucles-python/) إذا احتجت إلى تذكّر الصياغة.

## التمرين الأول — عرض الأسماء

لديك القائمة `["Lina", "Sam", "Noé"]`. اعرض كل اسم في سطر مستقل بالترتيب نفسه. يجب أن تتكون النتيجة من ثلاثة أسطر.

<details><summary>تلميح</summary>

اكتب حلقة تبدأ بـ`for prenom in prenoms`. تحتوي الكتلة ذات الإزاحة على تعليمة طباعة.

</details>

<details><summary>اعرض الحل المشروح</summary>

```python
prenoms = ["Lina", "Sam", "Noé"]

for prenom in prenoms:
    print(prenom)
```

يتلقى `prenom` العنصر التالي في كل دورة. تقع `print` داخل الحلقة لتُنفّذ ثلاث مرات.

</details>

## التمرين الثاني — حساب مجموع المبيعات

تحتوي القائمة `ventes = [12, 8, 15, 5]` على أربعة مبالغ صحيحة. احسب مجموعها بحلقة واعرض النتيجة مرة واحدة. يجب أن تحصل على `40`.

<details><summary>تلميح</summary>

أنشئ `total = 0` قبل الحلقة. أضف البيع الحالي إلى المجموع في كل دورة وضع الطباعة بعد الحلقة.

</details>

<details><summary>اعرض الحل المشروح</summary>

```python
ventes = [12, 8, 15, 5]
total = 0

for vente in ventes:
    total += vente

print(total)
assert total == 40
```

يتغير المجموع إلى `12` ثم `20` ثم `35` ثم `40`. إذا وضعت `total = 0` داخل الحلقة فسيعود التجميع إلى الصفر كل مرة ولن يحتفظ البرنامج إلا بالبيع الأخير.

جرّب قائمة فارغة أيضًا. يجب أن يبقى المجموع `0`.

</details>

## التمرين الثالث — عدّ وحدات ملف CSV

يحتوي ملف المبيعات على دفترين وثلاثة أقلام. مرّ على أسطره لحساب العدد الإجمالي للوحدات المباعة. النتيجة المطلوبة `5`.

يستخدم الحل ملفًا في الذاكرة ليعمل مستقلًا. يمكنك أيضًا [تنزيل CSV](/exemples/ventes.csv) واتباع [تطبيق قراءة الملفات](/ar/tutoriels/lire-csv-point-virgule-python/).

<details><summary>تلميح</summary>

استخدم `csv.DictReader` مع `delimiter=";"`. حوّل الحقل `quantite` باستخدام `int` قبل إضافته إلى العداد.

</details>

<details><summary>اعرض الحل المشروح</summary>

```python
import csv
from io import StringIO

donnees = "produit;quantite;prix_unitaire\ncarnet;2;4.50\nstylo;3;1.20\n"
lecteur = csv.DictReader(StringIO(donnees), delimiter=";")
unites = 0

for ligne in lecteur:
    unites += int(ligne["quantite"])

print(unites)
assert unites == 5
```

يتحول كل سطر إلى قاموس. يحتوي `quantite` على نص، ولذلك نحتاج إلى التحويل. يحسب البرنامج الوحدات المباعة. يوجد سطران من البيانات يمثلان خمس وحدات إجمالًا.

</details>

## تحقق من فهمك

أضف سطرًا ثالثًا إلى CSV بكمية `4`. يجب أن تصبح النتيجة `9`. غيّر هذه الكمية إلى `0` وتحقق من المجموع مرة أخرى.

للتوسع، اكتب [دالة](/ar/cours/fonctions-python/) تستقبل قائمة كميات وتعيد مجموعها. اختبر القائمة الفارغة وقائمة تحتوي على قيمة واحدة.
