---
title: الفئات والكائنات في بايثون بمثال عملي
description: أنشئ فئة بايثون باستخدام class و__init__ وself. افهم الخصائص والطرائق وبيانات النسخة من خلال برنامج صغير لتتبع التقدّم في الدروس.
category: tutoriels
label: تطبيق عملي · البرمجة الكائنية
minutes: 10
order: 10
published: 2026-12-09
updated: 2026-12-09
related: [fonctions-python, listes-python]
locale: ar
translationKey: classes-objets-python
---
تصف الفئة نوعًا من الكائنات تعرّفه بنفسك. تجمع بيانات تسمى خصائص وعمليات تسمى طرائق. والنسخة `instance` كائن يُنشأ من هذه الفئة.

سنبني الفئة `Progression` لتتبع تقدّم متعلّم. تحتفظ كل نسخة بالاسم وقائمة الدروس المنجزة. تحتاج إلى معرفة [الدوال](/ar/cours/fonctions-python/) و[القوائم](/ar/cours/listes-python/) قبل هذا التطبيق.

## إنشاء فئة ونسخة منها

```python
class Progression:
    def __init__(self, prenom):
        self.prenom = prenom
        self.lecons_terminees = []

progression = Progression("Lina")
print(progression.prenom)
print(progression.lecons_terminees)
```

تظهر النتيجتان `Lina` و`[]`. تعرّف `class` الفئة، وينشئ `Progression("Lina")` نسخة منها. يستدعي بايثون `__init__` لتهيئة البيانات.

يشير `self` إلى النسخة الحالية. تمرر الاسم عند استدعاء الفئة، ويمرر بايثون النسخة إلى `__init__`. تربط العبارة `self.prenom` الاسم بهذه النسخة.

## إضافة طريقة

الطريقة دالة تُعرّف داخل الفئة. تستقبل النسخة ويمكنها تغيير حالتها.

```python
class Progression:
    def __init__(self, prenom):
        self.prenom = prenom
        self.lecons_terminees = []

    def terminer(self, lecon):
        if lecon not in self.lecons_terminees:
            self.lecons_terminees.append(lecon)

    def nombre_lecons(self):
        return len(self.lecons_terminees)

progression = Progression("Lina")
progression.terminer("Variables")
progression.terminer("Boucles")
progression.terminer("Variables")

print(progression.nombre_lecons())
assert progression.nombre_lecons() == 2
```

يعرض البرنامج `2`. تمنع `terminer` إضافة العنوان نفسه مرتين، بينما تعيد `nombre_lecons` عدد العناوين المسجلة.

عند كتابة `progression.terminer("Variables")` تمرر العنوان فقط. يمرر بايثون النسخة تلقائيًا بصفتها الوسيط الأول للطريقة.

## فصل بيانات النسخ

وضعنا `self.lecons_terminees = []` داخل `__init__`، لذلك يحصل كل متعلّم جديد على قائمته الخاصة.

إذا وضعت قائمة مباشرة في جسم الفئة، فقد تشترك فيها النسخ. يصلح هذا لبيانات مشتركة، لكنه يفسد تتبع التقدّم الفردي هنا.

أنشئ نسختين للتحقق. أكمل درسًا في الأولى وتأكد من أن قائمة الثانية ما زالت فارغة.

## متى تختار دالة ومتى تختار فئة؟

تلائم الدالة عملية تمرر إليها جميع مدخلاتها. وتفيد الفئة عندما تستخدم عمليات متعددة البيانات نفسها وتطورها. في هذا المثال، يتعلق تسجيل الدرس وعدّ الدروس بتقدّم الشخص نفسه.

ابدأ بنموذج بسيط. يمكنك دراسة التغليف والتركيب والوراثة عندما يظهر احتياج عملي لها.

## وسّع التمرين

أضف الطريقة `recommencer` لتفريغ قائمة الدروس المنجزة. اختبر تقدّمًا فارغًا وتقدّمًا يتضمن درسين ومحاولة إضافة عنوان مكرر.

يقدّم [مقرر Vincent Archambault-Bouffard عن الفئات بالفرنسية](https://archambaultv.github.io/programmation-python/docs/category/classes) مسارًا نحو التغليف والطرائق الخاصة والوراثة والتركيب. ويوضح [توثيق فئات بايثون](https://docs.python.org/3/tutorial/classes.html) آليات اللغة.
