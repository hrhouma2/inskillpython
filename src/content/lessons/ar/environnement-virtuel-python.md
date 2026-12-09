---
title: إنشاء بيئة افتراضية لبايثون باستخدام venv على Windows وLinux
description: أنشئ بيئة Python افتراضية باستخدام venv على Windows وmacOS وLinux. تحقق من المفسّر الصحيح واستخدم pip وشارك الاعتمادات بملف requirements.txt.
category: tutoriels
label: تطبيق عملي · البيئات الافتراضية
minutes: 12
order: 14
published: 2026-12-09
updated: 2026-12-09
related: ["installer-python", "python-reference-complete"]
locale: ar
translationKey: environnement-virtuel-python
---
تعزل البيئة الافتراضية حزم مشروع بايثون. يستطيع مشروعان بذلك استخدام إصدارين مختلفين من مكتبة. تنتمي `venv` إلى المكتبة القياسية وتستخدم إصدار المفسّر الذي أنشأتها به. لا توفر وحدها إصدارًا مختلفًا من بايثون.

## إعداد مجلد المشروع

ثبّت أولًا [Python 3](/ar/cours/installer-python/) وتحقق من الإصدار. أنشئ مجلدًا لمشروعك وافتح الطرفية داخله. الاسم `.venv` عرف مفيد لتمييز البيئة المحلية.

يمكنك البدء بالدروس التي تعتمد على المكتبة القياسية دون تثبيت حزم خارجية. تصبح البيئة مهمة خصوصًا عندما تضيف اعتمادات إلى المشروع.

## إنشاء venv على Windows

استخدم الأوامر التالية في PowerShell. إذا لم يتوفر `py` في تثبيتك، فاستخدم مفسّر Python 3 المثبّت لتشغيل `-m venv`.

```shell
py -3 -m venv .venv
.\.venv\Scripts\python.exe --version
.\.venv\Scripts\python.exe -m pip --version
```

تشغّل المسارات الصريحة بايثون البيئة دون الحاجة إلى تنشيطها. بذلك لا تعتمد الأوامر على إعداد تشغيل نصوص PowerShell. التنشيط وسيلة لاختصار الأوامر، وليس شرطًا لاستخدام البيئة.

## إنشاء venv على macOS أو Linux

استخدم عادةً `python3` لإنشاء البيئة.

```shell
python3 -m venv .venv
.venv/bin/python --version
.venv/bin/python -m pip --version
```

قد تحتاج بعض توزيعات Linux إلى حزمة إضافية مثل `python3-venv`. اتبع تعليمات توزيعتك إذا غاب الموديول، واترك تثبيت بايثون الخاص بالنظام في مكانه.

## التحقق من المفسّر المستخدم فعلًا

احفظ البرنامج التالي باسم `verifier.py` وشغّله باستخدام بايثون الموجود في `.venv`.

```python
import sys

print(sys.executable)
print(f"Virtual environment: {sys.prefix != sys.base_prefix}")
```

يجب أن يشير المسار الأول إلى بيئتك. وتعرض النتيجة الثانية `True` مع بيئة افتراضية قياسية. إذا ظهرت `False`، فمن المحتمل أنك شغّلت مفسّرًا آخر. اختر مفسّر `.venv` في محررك أيضًا حتى يرتبط التشغيل وتثبيت الحزم بالمشروع نفسه.

يمكنك على Windows استعراض الحزم وتشغيل ملف بهذه الطريقة.

```shell
.\.venv\Scripts\python.exe -m pip list
.\.venv\Scripts\python.exe mon_programme.py
```

وعلى macOS وLinux استخدم المسارات المقابلة.

```shell
.venv/bin/python -m pip list
.venv/bin/python mon_programme.py
```

استبدل `mon_programme.py` باسم الملف الذي أنشأته.

## تثبيت الاعتمادات ومشاركتها

عندما يحتاج المشروع إلى حزمة، استخدم `-m pip` مع مفسّر البيئة. المثال التالي على macOS أو Linux.

```shell
.venv/bin/python -m pip install requests
.venv/bin/python -m pip freeze > requirements.txt
```

على Windows استبدل `.venv/bin/python` بالمسار `.\.venv\Scripts\python.exe`. تحفظ `freeze` حالة الحزم المثبتة. ويمكن استخدام الملف لإعادة تثبيت هذه الحالة في بيئة متوافقة.

```shell
.venv/bin/python -m pip install -r requirements.txt
```

احتفظ بالشيفرة و`requirements.txt` في المستودع، وأضف `.venv/` إلى `.gitignore` الخاص بالمشروع. لا تُنسخ البيئة عادةً بين الأجهزة، لأن مساراتها وبعض حزمها ترتبط بالنظام. أعد إنشاءها من الشيفرة والاعتمادات المطلوبة.

## تمرين للتحقق

أنشئ مشروعًا فارغًا وبيئته. شغّل `verifier.py` باستخدام بايثون النظام ثم باستخدام بايثون `.venv`. قارن المسارين ونتيجة الاختبار. يوضح [توثيق venv](https://docs.python.org/3.13/library/venv.html) و[دليل البيئات الافتراضية](https://docs.python.org/3.13/tutorial/venv.html) الخيارات المتاحة.
