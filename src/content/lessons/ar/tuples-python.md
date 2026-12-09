---
title: الصفوف tuples في بايثون وإنشاؤها وتفكيكها
description: افهم tuple في بايثون بأمثلة مجرّبة. إنشاء صف فارغ أو بعنصر واحد، الفهرسة والشرائح وعدم قابلية التعديل وتفكيك القيم وإعادة نتائج متعددة.
category: cours
label: الدرس 07 · الصفوف tuples
minutes: 9
order: 7
published: 2026-12-09
updated: 2026-12-09
related: [listes-python, python-reference-complete]
locale: ar
translationKey: tuples-python
---
الصف `tuple` تسلسل مرتب تثبت مواضع عناصره بعد إنشائه. يجمع قيمًا مرتبطة، مثل أبعاد صورة أو نتيجة تحتوي على قياسات متعددة.

## إنشاء صف فارغ أو ممتلئ

```python
vide = ()
dimensions = (1280, 720)
une_valeur = (1280,)

assert isinstance(vide, tuple)
assert len(dimensions) == 2
assert isinstance(une_valeur, tuple)
```

الفاصلة أساسية عندما يحتوي الصف على عنصر واحد. تمثل `(1280)` عددًا صحيحًا بين قوسين، بينما تمثل `(1280,)` صفًا. ويمكن كتابة `dimensions = 1280, 720` أيضًا. تساعد الأقواس غالبًا على إظهار تجميع القيم.

## قراءة العناصر واستخراج شريحة

```python
mesures = (12, 18, 25, 31)

assert mesures[0] == 12
assert mesures[-1] == 31
assert mesures[1:3] == (18, 25)
assert len(mesures) == 4
assert 25 in mesures
```

تبدأ الفهارس من الصفر، وتبدأ الفهارس السالبة من النهاية. تستبعد الشريحة حد نهايتها وتنتج صفًا جديدًا. تحسب `count` مرات ظهور قيمة، وتبحث `index` عن أول موضع لها. ترفع `index` الخطأ `ValueError` إذا لم توجد القيمة.

## فهم عدم قابلية التعديل

يؤدي الإسناد إلى `mesures[0]` إلى `TypeError`. أما الربط مثل `mesures + (40,)` فينشئ صفًا جديدًا. ويمكن ربط الاسم `mesures` بهذه النتيجة الجديدة.

قد يحتوي الصف على كائن قابل للتعديل.

```python
commande = ("carnet", ["bleu"])
commande[1].append("vert")

assert commande[1] == ["bleu", "vert"]
```

بقيت مواضع الصف نفسها، لكن القائمة التي يحتويها تغيرت. ولكي يصلح الصف مفتاحًا لقاموس، يجب أن تكون جميع عناصره قابلة للتجزئة `hashable`. يصلح صف من الأعداد، بينما لا يصلح صف يحتوي على قائمة.

## تفكيك القيم

```python
dimensions = (1280, 720)
largeur, hauteur = dimensions
assert largeur == 1280
assert hauteur == 720

premier, *milieu, dernier = (3, 6, 9, 12)
assert premier == 3
assert milieu == [6, 9]
assert dernier == 12
```

يجب أن يطابق عدد الأسماء عدد العناصر، إلا إذا سبقت أحد الأسماء نجمة `*` لتجميع بقية العناصر في قائمة. يتيح التفكيك أيضًا تبادل قيم متغيّرين باستخدام `largeur, hauteur = hauteur, largeur`.

## إعادة نتائج متعددة

```python
def analyser(notes):
    if not notes:
        raise ValueError("Au moins une note est nécessaire")
    return min(notes), max(notes)

minimum, maximum = analyser([13, 8, 17])
assert (minimum, maximum) == (8, 17)
```

تنشئ العبارة بعد `return` صفًا. يستطيع المستدعي الاحتفاظ بالنتيجة في اسم واحد أو تفكيكها. وعندما يزداد عدد القيم، قد تجعل فئة أو بنية ذات حقول مسماة دور كل قيمة أوضح.

## التحويل بين القائمة والصف

```python
initial = (2, 4)
modifiable = list(initial)
modifiable.append(6)
final = tuple(modifiable)

assert initial == (2, 4)
assert final == (2, 4, 6)
```

ينشئ التحويل نسخة سطحية من البنية. إذا كان أحد العناصر قابلًا للتعديل، فقد تبقى الإشارات إلى ذلك العنصر مشتركة.

## تدرّب بنفسك

إذا ترددت في اختيار البنية، فراجع [المقارنة بين list وtuple](/ar/tutoriels/liste-ou-tuple-python/) لتعرف العمليات المناسبة لكل حاجة.

اكتب دالة تستقبل نقطتين `(x, y)` وتعيد الإزاحة `(dx, dy)`. يجب أن تعطي النقطتان `(1, 4)` و`(5, 9)` النتيجة `(4, 5)`. اختبر نقطتين متطابقتين أيضًا.

للتوسع، راجع [صفحة Python Doctor عن tuples بالفرنسية](https://python.doctor/page-apprendre-tuples-tuple-python) و[توثيق الصفوف والتسلسلات](https://docs.python.org/3/tutorial/datastructures.html#tuples-and-sequences).
