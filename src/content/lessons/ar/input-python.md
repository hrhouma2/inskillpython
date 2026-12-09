---
title: إدخال البيانات في بايثون باستخدام input وتحويل النص إلى عدد
description: تعلّم input في بايثون لقراءة النص وتحويله إلى عدد صحيح والتحقق منه. أمثلة تفاعلية وحلقة لإعادة المحاولة مع شرح ValueError والأخطاء الشائعة.
category: cours
label: الدرس 08 · إدخال البيانات
minutes: 12
order: 8
published: 2026-12-09
updated: 2026-12-09
related: ["variables-types-python", "exceptions-python"]
exampleInputs: {"1": " Lina \n", "2": "4\n", "4": "abc\n-1\n3\n"}
locale: ar
translationKey: input-python
---
تقرأ `input()` سطرًا تكتبه في الطرفية وتعيد سلسلة نصية. لإجراء حساب بهذه القيمة، حوّلها إلى النوع المناسب ثم تحقق من صلاحيتها. تحتاج قبل الدرس إلى معرفة [المتغيرات](/ar/cours/variables-types-python/) و[الشروط](/ar/cours/conditions-python/).

## قراءة النص باستخدام input

احفظ المثال في ملف `.py` وشغّله من الطرفية. ينتظر البرنامج إدخالك بعد `Name:`. اكتب `Lina` واضغط Enter.

```python
name = input("Name: ").strip()
print(f"Hello {name}!")
```

النتيجة النهائية `Hello Lina!`. تزيل `strip()` المسافات من طرفي النص. يمثل وسيط `input` رسالة الطلب، بينما تحتوي القيمة المعادة على الإدخال دون محرف نهاية السطر. قد تكون النتيجة نصًا فارغًا إذا ضغطت Enter مباشرة.

## تحويل الإدخال إلى عدد صحيح

أدخل `4` في المثال التالي. يحدث التحويل قبل الضرب.

```python
quantity = int(input("Quantity: "))
print(f"Total = {quantity * 3}")
```

يعرض البرنامج `Total = 12`. دون `int` تبقى القيمة نصًا، وضرب النص `"4"` في `3` ينتج `"444"`. لا تقبل `int` النص `"4.5"` مباشرة. إذا كانت الكمية تتطلب عددًا صحيحًا، فأبلغ عن الخطأ بدل حذف الجزء العشري بصمت.

## التحقق قبل الحساب

قد ينجح التحويل لكن تكون القيمة ممنوعة في المسألة. مثلًا قد لا تُقبل كمية سالبة. تفصل هذه الدالة قراءة الطرفية عن قاعدة التحقق، ولذلك يمكن اختبارها بقيم متعددة.

```python
def read_positive_integer(text):
    try:
        value = int(text.strip())
    except ValueError as error:
        raise ValueError("Enter an integer") from error
    if value < 0:
        raise ValueError("Enter zero or a positive integer")
    return value

assert read_positive_integer(" 12 ") == 12
assert read_positive_integer("0") == 0
for invalid in ["abc", "3.5", "-1", ""]:
    try:
        read_positive_integer(invalid)
    except ValueError:
        pass
    else:
        raise AssertionError("Invalid input was accepted")
print("Validation OK")
```

يتحقق المثال من قيمة موجبة وصفر وأربع قيم غير صالحة ثم يعرض `Validation OK`. يدل `ValueError` هنا على نص غير قابل للتحويل أو عدد يخالف قاعدة البرنامج. يشرح [درس try وexcept](/ar/cours/exceptions-python/) معالجة هذا النوع من الأخطاء.

## إعادة طلب القيمة بعد الخطأ

جرّب بالترتيب `abc` ثم `-1` ثم `3`. تسمح الحلقة بمحاولة جديدة دون إيقاف البرنامج كله.

```python
while True:
    text = input("Quantity: ")
    try:
        quantity = int(text)
    except ValueError:
        print("An integer is required")
        continue
    if quantity < 0:
        print("The quantity must be zero or positive")
        continue
    break

print(f"Accepted = {quantity}")
```

يوضح البرنامج سبب رفض أول قيمتين ثم يعرض `Accepted = 3`. تبدأ `continue` دورة جديدة وتنهي `break` الحلقة بعد نجاح التحقق. يمكن عادةً إيقاف البرنامج باستخدام `Ctrl+C`. يؤدي انتهاء تدفق الإدخال دون سطر متاح إلى `EOFError`، وتحتاج معالجته إلى قرار يناسب التطبيق.

## أخطاء شائعة وتمرين

إذا أُغلقت نافذة البرنامج فورًا، شغّل الملف من طرفية مفتوحة مسبقًا. وإذا كانت بيئة العمل لا توفر إدخالًا تفاعليًا، فاستخدم طرفيتها أو وحدة التحكم المناسبة.

لا تستخدم `eval` لتحويل الإدخال إلى عدد. تعبّر `int` و`float` مباشرة عن التحويل المقصود. ولعدد عشري بفاصلة، حدد أولًا تنسيق الإدخال المقبول ثم تحقق منه.

اكتب دالة تقبل عمرًا صحيحًا بين `0` و`120`. اختبر الحدين والنص الفارغ والعدد `121` ثم اربط الدالة بـ`input`. يوضح [توثيق input](https://docs.python.org/3.13/library/functions.html#input) السلوك بالتفصيل.
