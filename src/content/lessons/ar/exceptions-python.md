---
title: معالجة الأخطاء في بايثون باستخدام try وexcept وfinally
description: افهم رسائل أخطاء بايثون وعالج الاستثناءات المتوقعة باستخدام try وexcept. أمثلة على ValueError وraise وelse وfinally والاحتفاظ بسبب الخطأ.
category: cours
label: الدرس 10 · الاستثناءات
minutes: 12
order: 10
published: 2026-12-09
updated: 2026-12-09
related: ["input-python", "indentation-python"]
locale: ar
translationKey: exceptions-python
---
يشير الاستثناء إلى عملية لم تنتهِ بصورة عادية. قد ترفع قراءة مفتاح غائب أو تحويل نص غير صالح أو فتح ملف غير موجود استثناءً. استخدم `try` و`except` محددة عندما يعرف برنامجك كيف يتعامل مع الحالة.

## اقرأ رسالة الخطأ قبل التعديل

يحتوي آخر سطر من traceback عادةً على نوع الاستثناء ورسالة الخطأ. توضح الأسطر السابقة مسار الاستدعاءات والمواضع المتأثرة. ابحث أولًا عن العملية التي فشلت.

يدل `ValueError` غالبًا على قيمة غير مناسبة للعملية، و`TypeError` على نوع غير ملائم، و`KeyError` على مفتاح غائب، و`FileNotFoundError` على ملف غير موجود. وقد يمنع خطأ في الصياغة أو[الإزاحة](/ar/tutoriels/indentation-python/) بدء التنفيذ أصلًا.

## معالجة خطأ تحويل متوقع

ضع العملية التي يمكن أن تفشل داخل `try` ثم حدد الحالة التي تعرف كيف تعالجها.

```python
text = "twelve"
try:
    quantity = int(text)
except ValueError:
    print("The quantity must be an integer")
```

يعرض البرنامج `The quantity must be an integer` ثم يواصل التنفيذ بعد البناء. اجعل كتلة `try` قصيرة ليسهل تحديد مصدر الخطأ. تجنب `except:` دون نوع لأنها تلتقط أحداثًا قد لا تريد إخفاءها.

## فهم else وfinally

تُنفّذ `else` عندما تنتهي كتلة `try` دون استثناء. وتُنفّذ `finally` عند مغادرة البناء سواء نجحت العملية أم فشلت.

```python
events = []
try:
    number = int("12")
except ValueError:
    events.append("invalid")
else:
    events.append(number * 2)
finally:
    events.append("finished")

assert events == [24, "finished"]
print(events)
```

النتيجة `[24, 'finished']`. إذا فشل `int` فستعمل `except` بدل الحساب، لكن الإضافة النهائية ستحدث. وعند التعامل مع الملفات، يعبّر مدير السياق `with` عادةً عن مدة استخدام المورد وإغلاقه بصورة أوضح.

## رفض المدخل غير الصالح باستخدام raise

قد تكون القيمة من النوع الصحيح لكنها خارج المجال المسموح. يجب أن تبلغ الدالة مستدعيها بهذا الرفض.

```python
def validate_score(score):
    if isinstance(score, bool) or not isinstance(score, (int, float)):
        raise TypeError("A numeric score is required")
    if not 0 <= score <= 20:
        raise ValueError("The score must be between 0 and 20")
    return score

assert validate_score(14) == 14
for invalid in [-1, 21, float("nan")]:
    try:
        validate_score(invalid)
    except ValueError:
        pass
    else:
        raise AssertionError("An invalid score was accepted")
print("Scores checked")
```

يعرض البرنامج `Scores checked`. يستبعد القيم المنطقية صراحةً لأن `bool` نوع فرعي من `int`. ويرفض اختبار المجال القيمة `NaN` أيضًا. يجب أن يبقى التحقق من المدخلات نشطًا، لذا استخدم شرطًا و`raise` بدل الاعتماد على assert وحدها.

## الاحتفاظ بسبب الخطأ

إذا ترجمت الدالة خطأ تقنيًا إلى رسالة مفهومة لمستدعيها، فإن `raise ... from ...` تحافظ على السبب الأصلي.

```python
def read_record(record):
    try:
        return int(record["quantity"])
    except KeyError as error:
        raise ValueError("The quantity field is missing") from error
    except ValueError as error:
        raise ValueError("The quantity field is not an integer") from error

assert read_record({"quantity": "3"}) == 3
try:
    read_record({})
except ValueError as error:
    assert isinstance(error.__cause__, KeyError)
    print(error)
```

النتيجة `The quantity field is missing`. يبقى `KeyError` الأصلي متاحًا بوصفه السبب. تعالج الكتلة الأخرى فشل التحويل. إذا كانت القيمة من نوع لا تدعمه الدالة، فقد يستمر `TypeError` إلى المستدعي. يجعل التقاط الحالات المدعومة فقط حدود عمل الدالة واضحة.

## تمرين وعادات مفيدة

اكتب دالة تحوّل نصًا إلى عدد صحيح بين `1` و`5`. اختبر `1` و`5` و`0` و`6` والنص الفارغ و`abc`. اعرض الرسالة في الجزء الذي يستدعي الدالة واحتفظ بالتحقق مستقلًا عن الواجهة.

اختر بعد الخطأ إجراءً فعليًا، مثل طلب إدخال جديد أو إيقاف العملية. لا تلتقط الاستثناء ثم تواصل بقيمة غير متسقة. يعرض [درس input](/ar/cours/input-python/) إعادة المحاولة. ويتوسع [التوثيق الرسمي للاستثناءات](https://docs.python.org/3.13/tutorial/errors.html) في هذه التراكيب.
