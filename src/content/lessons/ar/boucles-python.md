---
title: حلقتا for وwhile في بايثون
description: افهم حلقات التكرار for وwhile في بايثون. مرّ على قائمة واستخدم range واحسب مجموعًا وتعلّم إيقاف الحلقة بأمثلة مشروحة.
category: cours
label: الدرس 04 · الحلقات
minutes: 8
order: 4
published: 2026-12-09
updated: 2026-12-09
related: [boucle-for-python, listes-python, exercices-python-debutant]
locale: ar
translationKey: boucles-python
---
تكرر الحلقة كتلة من التعليمات. تمرّ `for` على عناصر كائن مثل القائمة، بينما تكرر `while` التعليمات ما دام شرطها صحيحًا.

## المرور على قائمة باستخدام for

```python
prenoms = ["Lina", "Sam", "Noé"]

for prenom in prenoms:
    print(f"Bonjour {prenom}")
```

يسند بايثون كل عنصر إلى `prenom` بالتتابع، فتُنفّذ الكتلة ذات الإزاحة ثلاث مرات. تظهر الرسائل `Bonjour Lina` و`Bonjour Sam` و`Bonjour Noé` في ثلاثة أسطر.

اخترنا `prenom` لأنه يصف القيمة. يمكنك استخدام أي اسم متغيّر صالح بدلًا منه. تربط الكلمة `in` هذا الاسم بالمجموعة التي نمرّ عليها.

## التكرار باستخدام range

تنتج `range` تسلسلًا من الأعداد الصحيحة. لا يدخل حد النهاية في التسلسل.

```python
for nombre in range(1, 4):
    print(nombre)
```

يعرض البرنامج `1` و`2` و`3`. أما `range(3)` فتنتج `0` و`1` و`2`. يحدد الوسيط الثالث مقدار الخطوة، فمثلًا تنتج `range(0, 10, 2)` القيم `0` و`2` و`4` و`6` و`8`.

## حساب المجموع

يحتفظ متغيّر التجميع بنتيجة تتغير في كل دورة. هيّئه قبل الحلقة.

```python
ventes = [12, 8, 15, 5]
total = 0

for vente in ventes:
    total += vente

print(total)
assert total == 40
```

النتيجة `40`. تضيف `total += vente` قيمة البيع الحالية إلى المجموع. وتعرض `print` التي تأتي بعد الحلقة النتيجة النهائية مرة واحدة. تتحقق `assert` هنا من النتيجة المتوقعة.

يمكن استخدام `sum(ventes)` لحساب المجموع مباشرة. لكن متغيّر التجميع يساعدك على فهم الخطوات.

## التكرار ما دام الشرط صحيحًا

```python
compteur = 3

while compteur > 0:
    print(compteur)
    compteur -= 1

print("Départ !")
```

يعرض البرنامج `3` ثم `2` ثم `1` ثم `Départ !`. ينقص العداد في كل دورة حتى يصل إلى `0`، فيصبح الشرط غير صحيح.

تأكد عند استخدام `while` من إمكانية الخروج من الحلقة. إذا لم يتغير العداد فستستمر هذه الحلقة بلا نهاية. يمكن عادةً إيقاف البرنامج الجاري من الطرفية باستخدام `Ctrl+C`.

## طبّق بثلاثة تحدّيات

تستطيع الآن المرور على القيم وعدّ العناصر وحساب المجموع. جرّب [تمارين for المحلولة](/ar/exercices/boucle-for-python/) للتحقق من فهمك.

تجد أمثلة أخرى في [توثيق for وrange](https://docs.python.org/3/tutorial/controlflow.html#for-statements). ويشرح الدرس التالي [التعامل مع القوائم](/ar/cours/listes-python/).
