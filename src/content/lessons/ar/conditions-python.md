---
title: الشروط في بايثون باستخدام if وelif وelse
description: استخدم if وelif وelse لاتخاذ القرارات في بايثون. تعلّم المقارنات والقيم المنطقية ودمج الشروط واختبار القيم الحدّية بأمثلة واضحة.
category: cours
label: الدرس 03 · الشروط
minutes: 7
order: 3
published: 2026-12-09
updated: 2026-12-09
related: [boucles-python, indentation-python]
locale: ar
translationKey: conditions-python
---
يسمح الشرط بتنفيذ جزء من البرنامج عندما تكون عبارة ما صحيحة. يمكنك بذلك التحقق من درجة أو كمية أو عرض رسالة مناسبة للحالة.

## كتابة شرط باستخدام if

```python
score = 75

if score >= 50:
    print("Exercice réussi")
```

قيمة المقارنة `score >= 50` هي `True`، لذلك ينفّذ بايثون تعليمة `print`. تنتهي جملة الشرط بنقطتين رأسيتين، وتحدد المسافات الأربع قبل `print` أنها ضمن الكتلة.

نستخدم `==` للمساواة و`!=` لعدم المساواة، و`<` و`>` للأصغر والأكبر، و`<=` و`>=` للمقارنة مع احتساب المساواة. أما `=` فمخصص لإسناد قيمة.

## إضافة الحالة الأخرى باستخدام else

```python
stock = 0

if stock > 0:
    print("Produit disponible")
else:
    print("Produit épuisé")
```

النتيجة `Produit épuisé`، أي نفاد المنتج. تُنفّذ كتلة واحدة من الكتلتين. يجب أن تكون `else` على مستوى الإزاحة نفسه الذي توجد عليه `if`.

## اختبار احتمالات متعددة باستخدام elif

يفحص بايثون الشروط بالترتيب ويتوقف عند أول شرط صحيح.

```python
temperature = 18

if temperature < 10:
    print("Prenez un manteau")
elif temperature < 20:
    print("Prenez une veste")
else:
    print("Une tenue légère suffit")
```

يعرض البرنامج `Prenez une veste`. يُفحص الشرط الثاني بعد فشل الأول، وبالتالي نعرف عند الوصول إليه أن الحرارة لا تقل عن `10`.

ترتيب الشروط مهم. قد يمنع شرط عام في البداية الوصول إلى حالة أدق تأتي بعده.

## دمج الشروط

استخدم `and` عندما يجب تحقق شرطين معًا، و`or` عندما يكفي تحقق أحدهما. يعكس `not` القيمة المنطقية.

```python
age = 22
inscription_validee = True

if age >= 18 and inscription_validee:
    print("Accès autorisé")
```

يعرض البرنامج `Accès autorisé`. ويمكن كتابة `if inscription_validee` لاختبار قيمة منطقية مباشرة.

## اختبار الحدود

جرّب قيمة أقل من الحد بقليل وقيمة مساوية له وقيمة أعلى منه بقليل. مع `score >= 50`، اختبر `49` و`50` و`51`. تساعدك هذه العادة على اكتشاف أخطاء المقارنة.

اكتب برنامجًا يعرض `Livraison offerte` إذا كانت قيمة السلة `50` أو أكثر، و`Frais de livraison` في الحالات الأخرى.

يشرح [توثيق بايثون للشروط](https://docs.python.org/3/tutorial/controlflow.html#if-statements) آلية `if`. ولتكرار كتلة من التعليمات تابع درس [الحلقات](/ar/cours/boucles-python/).
