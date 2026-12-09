---
title: 15 تمرين بايثون للمبتدئين مع التلميحات والحلول
description: حل 15 تمرين بايثون للمبتدئين مع تلميحات وحلول مشروحة. الحساب والشروط والنصوص والحلقات والقوائم والقواميس والدوال وJSON مع نتائج مجرّبة.
category: exercices
label: ورشة · أساسيات بايثون
minutes: 50
order: 22
published: 2026-12-09
updated: 2026-12-09
related: ["boucle-for-python", "mini-projet-notes-json-python"]
locale: ar
translationKey: exercices-python-debutant
---
تتدرج تمارين بايثون الخمسة عشر من حساب بسيط إلى القوائم والقواميس والدوال. حاول حل كل مسألة قبل فتح الحل. البرامج مستقلة وتستخدم المكتبة القياسية فقط. تستطيع تنزيل الملفات كلها من الزر أعلى الصفحة.

## قبل أن تبدأ

تحتاج إلى معرفة [تشغيل ملف بايثون](/ar/cours/installer-python/) والتعرّف إلى [المتغيرات](/ar/cours/variables-types-python/). تستخدم التمارين الأولى الشروط، ثم ننتقل إلى [الحلقات](/ar/cours/boucles-python/) و[القوائم](/ar/cours/listes-python/) و[الدوال](/ar/cours/fonctions-python/). ارجع إلى الدرس المناسب عندما تجد كلمة جديدة.

اكتب النتيجة المتوقعة قبل تشغيل البرنامج. وبعد نجاحه، غيّر قيمة واختبر حالة حدّية. توضح تعليمات assert في الحلول الفرضيات التي نتحقق منها.

## التمرين 1 — حساب مدة

احسب مجموع الدقائق عند التدرّب 20 دقيقة يوميًا لمدة 7 أيام.

<details><summary>تلميح</summary>

اضرب المدة اليومية في عدد الأيام.

</details>

<details><summary>اعرض الحل المشروح</summary>

```python
minutes = 20 * 7
assert minutes == 140
print(minutes)
```

```text
140
```

تبقى النتيجة عددًا حتى عرضها. جرّب بعدها 15 دقيقة لمدة 4 أيام.

</details>

## التمرين 2 — تحويل درجة الحرارة

حوّل 25 درجة مئوية إلى فهرنهايت باستخدام الصيغة C × 9 / 5 + 32.

<details><summary>تلميح</summary>

احتفظ بالحساب في متغيّر ونسّق النتيجة عند العرض فقط.

</details>

<details><summary>اعرض الحل المشروح</summary>

```python
celsius = 25
fahrenheit = celsius * 9 / 5 + 32
assert fahrenheit == 77
print(f"{fahrenheit:.1f}")
```

```text
77.0
```

اختبر أيضًا صفر درجة مئوية، فيجب أن يعطي 32 درجة فهرنهايت.

</details>

## التمرين 3 — تحديد العدد الزوجي

اكتب دالة تعيد True إذا كان العدد الصحيح زوجيًا، بما في ذلك الصفر والأعداد السالبة.

<details><summary>تلميح</summary>

استخدم باقي القسمة على 2.

</details>

<details><summary>اعرض الحل المشروح</summary>

```python
def is_even(number):
    return number % 2 == 0

assert is_even(0)
assert is_even(-4)
assert not is_even(7)
print(is_even(12))
```

```text
True
```

تعيد الدالة قيمة منطقية يمكن إعادة استخدامها في شرط.

</details>

## التمرين 4 — إيجاد القيمة الكبرى

أوجد أكبر القيم 8 و3 و12 باستخدام الشروط.

<details><summary>تلميح</summary>

احتفظ بأفضل قيمة مرشحة وقارنها بالقيم التالية.

</details>

<details><summary>اعرض الحل المشروح</summary>

```python
values = [8, 3, 12]
largest = values[0]
for value in values[1:]:
    if value > largest:
        largest = value
assert largest == 12
print(largest)
```

```text
12
```

تفترض التهيئة قائمة غير فارغة. وتوفر max هذا الحساب مباشرة للاستخدام المعتاد.

</details>

## التمرين 5 — عدّ حروف العلة

احسب الحروف a وe وi وo وu في النص Programming دون التمييز بين حالة الأحرف.

<details><summary>تلميح</summary>

حوّل النص إلى أحرف صغيرة واختبر انتماء المحرف إلى مجموعة الحروف.

</details>

<details><summary>اعرض الحل المشروح</summary>

```python
text = "Programming"
count = 0
for letter in text.lower():
    if letter in "aeiou":
        count += 1
assert count == 3
print(count)
```

```text
3
```

يقتصر التعريف هنا على الحروف الخمسة المحددة. غيّر القاعدة عند العمل بأبجدية مختلفة.

</details>

## التمرين 6 — التحقق من كلمة متناظرة

تحقق من أن Kayak تُقرأ بالطريقة نفسها في الاتجاهين مع تجاهل حالة الأحرف والمسافات الطرفية.

<details><summary>تلميح</summary>

قارن النص بعد تنظيفه بشريحته المعكوسة.

</details>

<details><summary>اعرض الحل المشروح</summary>

```python
def is_palindrome(text):
    normalized = text.strip().casefold()
    return normalized == normalized[::-1]

assert is_palindrome(" Kayak ")
assert not is_palindrome("Python")
print(is_palindrome("Kayak"))
```

```text
True
```

تحتفظ القاعدة بالمسافات الداخلية وعلامات الترقيم. حدد تنظيفًا مختلفًا إذا أردت مقارنة جمل.

</details>

## التمرين 7 — جمع القيم الموجبة

اجمع القيم الأكبر من الصفر فقط في القائمة [3, -2, 0, 5].

<details><summary>تلميح</summary>

هيّئ مجموعًا وأضف القيمة فقط عندما تكون موجبة.

</details>

<details><summary>اعرض الحل المشروح</summary>

```python
values = [3, -2, 0, 5]
total = 0
for value in values:
    if value > 0:
        total += value
assert total == 8
print(total)
```

```text
8
```

يجب أن يبقى المجموع صفرًا مع قائمة فارغة أو قيم سالبة فقط.

</details>

## التمرين 8 — ترشيح الأعداد الزوجية

أنشئ قائمة جديدة تحتوي على الأعداد الزوجية من [1, 2, 3, 4, 5, 6].

<details><summary>تلميح</summary>

يمكن لصيغة استيعاب جمع المرور والشرط.

</details>

<details><summary>اعرض الحل المشروح</summary>

```python
values = [1, 2, 3, 4, 5, 6]
even = [value for value in values if value % 2 == 0]
assert even == [2, 4, 6]
assert len(values) == 6
print(even)
```

```text
[2, 4, 6]
```

تبقى القائمة الأصلية كما هي. جرّب المعالجة نفسها مع قائمة فارغة.

</details>

## التمرين 9 — حذف التكرار مع الحفاظ على الترتيب

احذف التكرار من [3, 1, 3, 2, 1] مع الاحتفاظ بموضع الظهور الأول.

<details><summary>تلميح</summary>

مفاتيح القاموس فريدة وتحافظ على ترتيب الإدراج.

</details>

<details><summary>اعرض الحل المشروح</summary>

```python
values = [3, 1, 3, 2, 1]
unique = list(dict.fromkeys(values))
assert unique == [3, 1, 2]
print(unique)
```

```text
[3, 1, 2]
```

يتطلب هذا الحل عناصر قابلة للتجزئة. وتحتاج القوائم المتداخلة إلى طريقة أخرى.

</details>

## التمرين 10 — عدّ الكلمات

احسب الكلمات المفصولة بمسافات في النص Python rend les idées concrètes.

<details><summary>تلميح</summary>

تتعامل split دون وسيط مع المسافات المتتابعة.

</details>

<details><summary>اعرض الحل المشروح</summary>

```python
text = "Python rend les idées concrètes"
words = text.split()
assert len(words) == 5
assert "   ".split() == []
print(len(words))
```

```text
5
```

نعد هنا المقاطع المفصولة بمسافات، دون تحليل لغوي لعلامات الترقيم.

</details>

## التمرين 11 — عدّ ظهور كل كلمة

أنشئ قاموسًا لعدّ مرات ظهور الكلمات في code test code python test code.

<details><summary>تلميح</summary>

استخدم get بقيمة افتراضية صفر قبل الزيادة.

</details>

<details><summary>اعرض الحل المشروح</summary>

```python
counts = {}
for word in "code test code python test code".split():
    counts[word] = counts.get(word, 0) + 1
assert counts == {"code": 3, "test": 2, "python": 1}
print(counts)
```

```text
{'code': 3, 'test': 2, 'python': 1}
```

يطابق ترتيب العرض أول ظهور للمفاتيح. جرّب نصًا فارغًا.

</details>

## التمرين 12 — حساب المتوسط

اكتب دالة تحسب المتوسط وترفض القائمة الفارغة.

<details><summary>تلميح</summary>

تحقق من الحالة الفارغة قبل قسمة المجموع على عدد القيم.

</details>

<details><summary>اعرض الحل المشروح</summary>

```python
def average(values):
    if not values:
        raise ValueError("At least one value is required")
    return sum(values) / len(values)

assert average([10, 14, 18]) == 14
assert average([7]) == 7
try:
    average([])
except ValueError:
    pass
else:
    raise AssertionError("An empty list was accepted")
print(average([10, 14, 18]))
```

```text
14.0
```

يجعل الاستثناء الحالة الفارغة صريحة، بينما يغير اختراع صفر معنى البيانات.

</details>

## التمرين 13 — إعادة أصغر قيمة وأكبر قيمة

أعد أصغر قيمة وأكبر قيمة في [8, 3, 12] معًا ثم فكك النتيجة.

<details><summary>تلميح</summary>

يمكن للدالة إعادة صف tuple بقيمتين.

</details>

<details><summary>اعرض الحل المشروح</summary>

```python
def extremes(values):
    if not values:
        raise ValueError("At least one value is required")
    return min(values), max(values)

low, high = extremes([8, 3, 12])
assert (low, high) == (3, 12)
print(low, high)
```

```text
3 12
```

يطابق الاسمان موضعي الصف. اختبر أيضًا قائمة بقيمة واحدة.

</details>

## التمرين 14 — ترشيح السجلات

من ثلاثة سجلات درجات، اعرض أسماء من بلغت درجتهم 10 أو أكثر.

<details><summary>تلميح</summary>

مرّ على القواميس واختبر الحقل score.

</details>

<details><summary>اعرض الحل المشروح</summary>

```python
records = [
    {"name": "Lina", "score": 14},
    {"name": "Sam", "score": 8},
    {"name": "Noe", "score": 10},
]
passed = [row["name"] for row in records if row["score"] >= 10]
assert passed == ["Lina", "Noe"]
print(passed)
```

```text
['Lina', 'Noe']
```

تشمل المقارنة الحد 10. وتحافظ قائمة السجلات على استقلال الأشخاص ذوي الاسم نفسه.

</details>

## التمرين 15 — تبادل بيانات JSON

حوّل تقريرًا يحتوي على اسم عربي وقائمة درجات إلى JSON ثم أعد قراءته.

<details><summary>تلميح</summary>

استخدم json.dumps ثم json.loads مع إبقاء محارف Unicode مقروءة.

</details>

<details><summary>اعرض الحل المشروح</summary>

```python
import json

report = {"name": "لينا", "scores": [14, 17]}
text = json.dumps(report, ensure_ascii=False)
restored = json.loads(text)
assert restored == report
assert "لينا" in text
print(restored["name"])
```

```text
لينا
```

يعمل هذا البرنامج في الذاكرة. ويشرح المشروع الموجّه كتابة النتيجة في ملف لاحقًا.

</details>

## برنامجك التالي

اختر ثلاثة تمارين واجمع معالجتها في دوال. اكتب برنامجًا صغيرًا يقرأ سجلات ويحسب تقريرًا ويحتفظ بالنتائج. يرشدك [مشروع الدرجات وJSON](/ar/tutoriels/mini-projet-notes-json-python/) إلى هذه الخطوات. وللتدرب على منطق الحلقات، جرّب [40 تمرين أشكال محلولًا](/ar/exercices/motifs-python/).
