---
title: قوائم بايثون والوصول إلى عناصرها
description: أنشئ قائمة بايثون واقرأ عناصرها وعدّلها باستخدام append وlen والشرائح. تعلّم الفهارس وenumerate وكيف تتجنب IndexError.
category: cours
label: الدرس 05 · القوائم
minutes: 7
order: 5
published: 2026-12-09
updated: 2026-12-09
related: [fonctions-python, boucle-for-python, dictionnaires-python]
locale: ar
translationKey: listes-python
---
تجمع القائمة عناصر متعددة بترتيب محدد. يمكنك قراءة عناصرها وإضافتها وتعديلها وحذفها. تُكتب القوائم بين قوسين مربعين.

## إنشاء قائمة وقراءة عنصر

```python
langages = ["Python", "JavaScript", "Rust"]

print(langages[0])
print(langages[-1])
print(len(langages))
```

تظهر القيم `Python` ثم `Rust` ثم `3`. يبدأ فهرس العنصر الأول من `0`، ويصل الفهرس `-1` إلى العنصر الأخير. تعيد `len` عدد العناصر.

الفهارس الموجبة الصالحة لهذه القائمة هي `0` و`1` و`2`. يؤدي `langages[3]` إلى `IndexError` لعدم وجود عنصر رابع.

## إضافة العناصر وتعديلها

```python
taches = ["installer Python", "lire la leçon"]
taches.append("écrire un programme")
taches[1] = "pratiquer les listes"

print(taches)
assert len(taches) == 3
```

تضيف `append` عنصرًا في نهاية القائمة، ويستبدل الإسناد `taches[1] = ...` العنصر الثاني. تحتوي القائمة بعدها على ثلاث مهام.

اكتب `taches.append(...)` في سطر مستقل. تعدّل هذه الطريقة القائمة وتعيد `None`. إذا كتبت `taches = taches.append(...)` فستستبدل قيمة متغيّرك بـ`None`.

## استخراج جزء من القائمة

نكتب الشريحة بحد بداية وحد نهاية تفصل بينهما نقطتان رأسيتان. حد النهاية غير مشمول.

```python
notes = [12, 15, 9, 18]
premieres_notes = notes[0:2]

print(premieres_notes)
assert premieres_notes == [12, 15]
```

يمكن كتابة `notes[:2]` للبدء من أول القائمة، أو `notes[2:]` للاستمرار إلى نهايتها. تنشئ الشريحة قائمة جديدة. وإذا احتوت القائمة على كائنات قابلة للتعديل فتبقى هذه الكائنات مشتركة بين القائمتين.

## المرور مع ترقيم العناصر

توفر `enumerate` عدادًا مع كل عنصر.

```python
etapes = ["Comprendre", "Essayer", "Construire"]

for numero, etape in enumerate(etapes, start=1):
    print(f"{numero}. {etape}")
```

يعرض البرنامج المراحل الثلاث مرقّمة من `1` إلى `3`. تغنيك هذه الطريقة عن إدارة العداد بنفسك.

## جرّب بنفسك

أنشئ قائمة بثلاثة أسماء. أضف اسمًا رابعًا باستخدام `append`، ثم اعرض الاسمين الأولين فقط. استخدم `len` للتحقق من أن القائمة الكاملة ما زالت تحتوي على أربعة عناصر.

يفصّل [توثيق هياكل البيانات](https://docs.python.org/3/tutorial/datastructures.html) طرق القوائم. تابع درس [دوال بايثون](/ar/cours/fonctions-python/) لتجمع عملياتك في أجزاء قابلة لإعادة الاستخدام.
