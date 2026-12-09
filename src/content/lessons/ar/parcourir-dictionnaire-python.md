---
title: المرور على قاموس بايثون باستخدام items
description: مرّ على مفاتيح قاموس بايثون وقيمه باستخدام items. طبّق الترشيح وcontinue وbreak وافهم الفرق بين المفاتيح والقيم والأزواج.
category: tutoriels
label: تطبيق عملي · القواميس
minutes: 7
order: 11
published: 2026-12-09
updated: 2026-12-09
related: [boucles-python, boucle-for-python]
locale: ar
translationKey: parcourir-dictionnaire-python
---
يربط القاموس مفتاحًا بقيمة. يصلح مثلًا لجرد صغير يرتبط فيه كل اسم منتج بكمية. تتيح `items` المرور على المفاتيح وقيمها معًا.

## قراءة المفتاح والقيمة

```python
stock = {"carnet": 8, "stylo": 0, "classeur": 3}

for produit, quantite in stock.items():
    print(f"{produit} = {quantite}")
```

يعرض البرنامج `carnet = 8` ثم `stylo = 0` ثم `classeur = 3`. يوفّر بايثون زوجًا في كل دورة، ويتلقى `produit` و`quantite` عنصريه.

تمرّ `for produit in stock` على المفاتيح فقط، بينما تمرّ `stock.values()` على القيم فقط. اختر الصياغة بحسب البيانات التي تحتاج إليها.

## ترشيح العناصر أثناء المرور

يسمح الشرط بمعالجة بعض المدخلات فقط. يعرض المثال المنتجات المتوفرة.

```python
stock = {"carnet": 8, "stylo": 0, "classeur": 3}

for produit, quantite in stock.items():
    if quantite > 0:
        print(produit)
```

تظهر `carnet` ثم `classeur`. يبقى شرط الترشيح قريبًا من المعالجة. وإذا كان القاموس فارغًا فلن تُنفّذ الحلقة.

## الانتقال إلى العنصر التالي باستخدام continue

تنهي `continue` الدورة الحالية وتبدأ التالية. تفيد عندما تريد تجاهل حالة مبكرًا في كتلة طويلة.

```python
stock = {"carnet": 8, "stylo": 0, "classeur": 3}
disponibles = []

for produit, quantite in stock.items():
    if quantite == 0:
        continue
    disponibles.append(produit)

print(disponibles)
assert disponibles == ["carnet", "classeur"]
```

عندما يصل البرنامج إلى القلم ينتقل مباشرة إلى المدخل التالي. فلا تُنفّذ إضافة هذا المنتج إلى القائمة.

## إيقاف البحث باستخدام break

تنهي `break` أقرب حلقة فورًا. تناسب البحث الذي يتوقف بمجرد العثور على نتيجة.

```python
stock = {"carnet": 8, "stylo": 0, "classeur": 3}
produit_epuise = None

for produit, quantite in stock.items():
    if quantite == 0:
        produit_epuise = produit
        break

print(produit_epuise)
assert produit_epuise == "stylo"
```

تمثل القيمة الأولية `None` عدم العثور على نتيجة. إذا نفدت منتجات متعددة، يعيد البرنامج أول منتج ينفد بحسب ترتيب إدراج مفاتيح القاموس.

## تجنب تغيير المفاتيح أثناء المرور

قد تؤدي إضافة مفاتيح أو حذفها أثناء المرور على القاموس إلى خطأ. اجمع أولًا المفاتيح التي تريد حذفها في قائمة ثم احذفها في مرور ثانٍ.

يعرض [توثيق تقنيات الحلقات](https://docs.python.org/3/tutorial/datastructures.html#looping-techniques) استخدام `items` و`enumerate`. تابع [تمارين for](/ar/exercices/boucle-for-python/) للتدرّب على بيانات أخرى.
