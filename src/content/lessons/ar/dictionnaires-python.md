---
title: القواميس في بايثون dict — الإنشاء والقراءة والتعديل
description: تعلّم القواميس dict في بايثون مع get وitems وpop. أنشئ مخزونًا وعدّ الكلمات ونظّم قائمة سجلات بأمثلة مجرّبة وتمرين للتطبيق.
category: cours
label: الدرس 09 · القواميس
minutes: 12
order: 9
published: 2026-12-09
updated: 2026-12-09
related: ["parcourir-dictionnaire-python", "listes-python"]
locale: ar
translationKey: dictionnaires-python
---
يربط قاموس بايثون `dict` مفاتيح بقيم. يتيح الوصول إلى المعلومة باسمها بدل موقعها. قد يحتوي ملف شخصي مثلًا على المفتاح `name` والمفتاح `score`. ويمكن أن تختلف أنواع القيم داخل القاموس نفسه.

## إنشاء قاموس وقراءة قيمة

نضع الأزواج بين قوسين معقوفين ونفصلها بفواصل. تفصل النقطتان الرأسيتان المفتاح عن قيمته.

```python
profile = {"name": "Lina", "score": 14}
assert profile["name"] == "Lina"
assert profile.get("city", "unknown") == "unknown"
assert "city" not in profile
print(profile["score"])
```

يعرض البرنامج `14`. يرفع الوصول بالأقواس المربعة `KeyError` عند غياب المفتاح. تعيد `get` قيمة افتراضية دون إضافة المفتاح إلى القاموس. ودون وسيط ثانٍ تكون القيمة الافتراضية `None`. يتحقق `in` من وجود المفتاح.

## الإضافة والاستبدال والحذف

يستبدل الإسناد إلى مفتاح موجود قيمته. ويضيف الإسناد إلى مفتاح جديد مدخلًا.

```python
stock = {"notebook": 4, "pen": 8}
stock["notebook"] = 6
stock["eraser"] = 2
removed = stock.pop("pen")
assert removed == 8
assert stock == {"notebook": 6, "eraser": 2}
print(stock)
```

تحذف `pop` المفتاح وتعيد قيمته. يحافظ القاموس على ترتيب الإدراج. لا يؤدي استبدال قيمة إلى تغيير موضع المفتاح. ويمكن تمرير قيمة افتراضية إلى `pop` لتجنب الاستثناء إذا كان المفتاح غائبًا.

## المرور على المفاتيح والقيم

تمرّ الحلقة المباشرة على القاموس عبر مفاتيحه. توفر `items()` الأزواج و`keys()` المفاتيح و`values()` القيم.

```python
stock = {"notebook": 6, "eraser": 2}
for product, quantity in stock.items():
    print(f"{product}: {quantity}")

assert list(stock.keys()) == ["notebook", "eraser"]
assert sum(stock.values()) == 8
```

تظهر `notebook: 6` ثم `eraser: 2`. تعكس العروض تغييرات القاموس. تجنب إضافة مفاتيح أو حذفها أثناء المرور. إذا احتجت إلى حذف مدخلات متعددة، فاجمع مفاتيحها أولًا في قائمة.

## عدّ مرات الظهور

يمكن استخدام القاموس عدادًا لكل فئة. تصبح كل كلمة مفتاحًا وتزداد كميتها عند كل ظهور.

```python
words = ["python", "code", "python", "test", "code", "python"]
counts = {}
for word in words:
    counts[word] = counts.get(word, 0) + 1

assert counts == {"python": 3, "code": 2, "test": 1}
print(counts)
```

توفر `get(word, 0)` صفرًا عند الظهور الأول ثم يحتفظ الإسناد بالعدد الجديد. وتوفر المكتبة القياسية أيضًا `collections.Counter` لبناء عدادات شائعة الاستخدام.

## تنظيم سجلات متعددة

تلائم قائمة القواميس عدة أشخاص يملكون الحقول نفسها. يمثل كل قاموس سجلًا مستقلًا.

```python
learners = [
    {"name": "Lina", "score": 14},
    {"name": "Sam", "score": 8},
]
passed = [record["name"] for record in learners if record["score"] >= 10]
assert passed == ["Lina"]
print(passed)
```

يمكن لشخصين حمل الاسم نفسه والبقاء سجلين مختلفين في القائمة. أما استخدام الاسم مفتاحًا لقاموس واحد فيجعل الإسناد الجديد إلى الاسم يستبدل السجل السابق.

## اختيار المفاتيح والتطبيق

يجب أن يكون المفتاح قابلًا للتجزئة `hashable`. تصلح النصوص والأعداد الصحيحة، وكذلك صف tuple إذا كانت جميع عناصره قابلة للتجزئة. لا تصلح القائمة مفتاحًا. نكتب القاموس الفارغ `{}` والمجموعة الفارغة `set()`.

أنشئ مخزونًا لثلاثة منتجات. أضف منتجًا وزد كمية أخرى ثم اعرض المخزون الأقل من `3` فقط. اختبر مفتاحًا غائبًا وقاموسًا فارغًا. تابع [المرور على القواميس](/ar/tutoriels/parcourir-dictionnaire-python/) وراجع [توثيق dict](https://docs.python.org/3.13/library/stdtypes.html#mapping-types-dict).
