---
title: أشكال بايثون — 40 تمرين حلقات مع الحلول
description: تدرّب على حلقات بايثون مع 40 شكلًا محلولًا. مثلثات وأهرام ومعيّنات وأعداد وحروف مع النتائج المتوقعة والخوارزميات وأمثلة مجرّبة.
category: exercices
label: ورشة · الحلقات المتداخلة
minutes: 70
order: 21
published: 2026-12-09
updated: 2026-12-09
related: [boucles-python, python-reference-complete]
locale: ar
translationKey: motifs-python
---
يعلّمك هذا التدريب بناء الأشكال سطرًا بعد سطر. تختار حلقة السطر، وتحدد قاعدة ثانية المحارف. حاول توقع النتيجة قبل فتح الحل. تستخدم الأمثلة ارتفاعات صغيرة لتبقى النتائج واضحة.

استُخدمت [مجموعة الأشكال من PYnative بالإنجليزية](https://pynative.com/print-pattern-python-examples/) مرجعًا لعائلات الأشكال. تعرض هذه الصفحة خوارزمياتها وتنوعاتها الخاصة. تجد شرح `range` والنصوص وصيغ الاستيعاب في [المرجع الشامل لبايثون](/ar/guides/python-reference-complete/).

## كيف تحل تمرين رسم شكل؟

حدد الارتفاع وعرض كل سطر وعدد المسافات على يساره. ارسم شبكة على الورق عند الحاجة. اكتب قاعدة سطر واحد قبل وضعها داخل حلقة. تبقى الرسوم والنصوص البرمجية من اليسار إلى اليمين للحفاظ على مواضع المحارف.

تحتوي `lignes` في الحلول على أسطر الرسم. يجمعها التعبير `"\n".join(lignes)` للعرض. يتيح هذا الفصل اختبار الشكل بوصفه بيانات. يفصل `" ".join(...)` القيم العددية، وقد تكون المسافات نفسها جزءًا من الشكل الرسومي.

## مثلث متزايد

يزداد عرض السطر بمحرف واحد في كل مستوى.

```text
#
##
###
####
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
for largeur in range(1, 5):
    lignes.append("#" * largeur)

print("\n".join(lignes))
```
```text
#
##
###
####
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## مثلث متناقص

مرّ على العروض بترتيب عكسي.

```text
####
###
##
#
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
for largeur in range(4, 0, -1):
    lignes.append("#" * largeur)

print("\n".join(lignes))
```
```text
####
###
##
#
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## مثلث بمحاذاة اليمين

تعوّض المسافات في بداية السطر المحارف الناقصة.

```text
   #
  ##
 ###
####
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
for largeur in range(1, 5):
    lignes.append(" " * (4 - largeur) + "#" * largeur)

print("\n".join(lignes))
```
```text
   #
  ##
 ###
####
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## مثلث معكوس بمحاذاة اليمين

حافظ على الحافة اليمنى أثناء تقليل العرض.

```text
####
 ###
  ##
   #
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
for largeur in range(4, 0, -1):
    lignes.append(" " * (4 - largeur) + "#" * largeur)

print("\n".join(lignes))
```
```text
####
 ###
  ##
   #
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## هرم في المنتصف

يحافظ العرض الفردي على محور مركزي.

```text
   #
  ###
 #####
#######
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
for niveau in range(4):
    espaces = 3 - niveau
    symboles = 2 * niveau + 1
    lignes.append(" " * espaces + "#" * symboles)

print("\n".join(lignes))
```
```text
   #
  ###
 #####
#######
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## هرم مقلوب

أعد استخدام العروض نفسها مع النزول بين المستويات.

```text
#######
 #####
  ###
   #
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
for niveau in range(3, -1, -1):
    lignes.append(" " * (3 - niveau) + "#" * (2 * niveau + 1))

print("\n".join(lignes))
```
```text
#######
 #####
  ###
   #
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## معيّن ممتلئ

تحدد المسافة من الوسط عرض كل سطر.

```text
   #
  ###
 #####
#######
 #####
  ###
   #
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
for position in range(7):
    niveau = 3 - abs(3 - position)
    lignes.append(" " * (3 - niveau) + "#" * (2 * niveau + 1))

print("\n".join(lignes))
```
```text
   #
  ###
 #####
#######
 #####
  ###
   #
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## معيّن مفرغ

ضع محرفًا على طرفي كل سطر فقط.

```text
   #
  # #
 #   #
#     #
 #   #
  # #
   #
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
for position in range(7):
    niveau = 3 - abs(3 - position)
    bord = "#" if niveau == 0 else "#" + " " * (2 * niveau - 1) + "#"
    lignes.append(" " * (3 - niveau) + bord)

print("\n".join(lignes))
```
```text
   #
  # #
 #   #
#     #
 #   #
  # #
   #
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## ساعة رملية

يتناقص العرض حتى الوسط ثم يزداد.

```text
#######
 #####
  ###
   #
  ###
 #####
#######
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
for position in range(7):
    distance = abs(3 - position)
    lignes.append(" " * (3 - distance) + "#" * (2 * distance + 1))

print("\n".join(lignes))
```
```text
#######
 #####
  ###
   #
  ###
 #####
#######
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## مثلثان متجاوران

ابنِ مجموعتين متطابقتين تفصل بينهما مسافات.

```text
#        #
##      ##
###    ###
####  ####
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
for largeur in range(1, 5):
    groupe = "#" * largeur
    lignes.append(groupe + " " * (2 * (4 - largeur) + 2) + groupe)

print("\n".join(lignes))
```
```text
#        #
##      ##
###    ###
####  ####
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## جناح متناظر

زد طول نصف الشكل ثم أنقصه.

```text
#
##
###
####
###
##
#
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
for position in range(7):
    largeur = 4 - abs(3 - position)
    lignes.append("#" * largeur)

print("\n".join(lignes))
```
```text
#
##
###
####
###
##
#
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## جناح متناظر بمحاذاة اليمين

اجمع بين تغيير الطول والمحاذاة إلى اليمين.

```text
   #
  ##
 ###
####
 ###
  ##
   #
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
for position in range(7):
    largeur = 4 - abs(3 - position)
    lignes.append(" " * (4 - largeur) + "#" * largeur)

print("\n".join(lignes))
```
```text
   #
  ##
 ###
####
 ###
  ##
   #
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## مربع ممتلئ

تمرّ الحلقتان على شبكة ذات أبعاد ثابتة.

```text
####
####
####
####
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
for ligne in range(4):
    caracteres = []
    for colonne in range(4):
        caracteres.append("#")
    lignes.append("".join(caracteres))

print("\n".join(lignes))
```
```text
####
####
####
####
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## إطار مربع

تحتوي خلايا الحافة فقط على محرف.

```text
####
#  #
#  #
####
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
for ligne in range(4):
    caracteres = []
    for colonne in range(4):
        est_bord = ligne in (0, 3) or colonne in (0, 3)
        caracteres.append("#" if est_bord else " ")
    lignes.append("".join(caracteres))

print("\n".join(lignes))
```
```text
####
#  #
#  #
####
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## رقعة شطرنج

حدد المحرف حسب زوجية مجموع إحداثيي الخلية.

```text
#.#.#.
.#.#.#
#.#.#.
.#.#.#
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
for ligne in range(4):
    caracteres = []
    for colonne in range(6):
        caracteres.append("#" if (ligne + colonne) % 2 == 0 else ".")
    lignes.append("".join(caracteres))

print("\n".join(lignes))
```
```text
#.#.#.
.#.#.#
#.#.#.
.#.#.#
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## قطران متقاطعان

اختبر القطر الرئيسي والقطر المعاكس.

```text
#   #
 # # 
  #  
 # # 
#   #
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
for ligne in range(5):
    caracteres = []
    for colonne in range(5):
        est_diagonale = colonne == ligne or colonne == 4 - ligne
        caracteres.append("#" if est_diagonale else " ")
    lignes.append("".join(caracteres))

print("\n".join(lignes))
```
```text
#   #
 # # 
  #  
 # # 
#   #
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## مثلث أعداد مكررة

يحدد رقم المستوى القيمة وعدد مرات تكرارها.

```text
1
2 2
3 3 3
4 4 4 4
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
for niveau in range(1, 5):
    lignes.append(" ".join([str(niveau)] * niveau))

print("\n".join(lignes))
```
```text
1
2 2
3 3 3
4 4 4 4
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## مثلث تسلسلات متزايدة

يبدأ كل سطر من واحد وينتهي عند حد أكبر.

```text
1
1 2
1 2 3
1 2 3 4
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
for niveau in range(1, 5):
    nombres = [str(nombre) for nombre in range(1, niveau + 1)]
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
1
1 2
1 2 3
1 2 3 4
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## تسلسلات متزايدة بارتفاع معكوس

يتناقص حد النهاية في كل سطر.

```text
1 2 3 4
1 2 3
1 2
1
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
for largeur in range(4, 0, -1):
    nombres = [str(nombre) for nombre in range(1, largeur + 1)]
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
1 2 3 4
1 2 3
1 2
1
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## قيمة ثابتة وعرض متناقص

يتكرر رقم واحد بعدد مرات يتغير من سطر إلى آخر.

```text
7 7 7 7
7 7 7
7 7
7
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
for largeur in range(4, 0, -1):
    lignes.append(" ".join(["7"] * largeur))

print("\n".join(lignes))
```
```text
7 7 7 7
7 7 7
7 7
7
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## قيمة متزايدة وعرض متناقص

تزداد قيمة السطر بينما يقل عرضه.

```text
1 1 1 1
2 2 2
3 3
4
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
for niveau in range(1, 5):
    lignes.append(" ".join([str(niveau)] * (5 - niveau)))

print("\n".join(lignes))
```
```text
1 1 1 1
2 2 2
3 3
4
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## قيمة وعرض متناقصان

تساوي القيمة المعروضة العرض المتبقي.

```text
4 4 4 4
3 3 3
2 2
1
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
for largeur in range(4, 0, -1):
    lignes.append(" ".join([str(largeur)] * largeur))

print("\n".join(lignes))
```
```text
4 4 4 4
3 3 3
2 2
1
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## أعداد فردية باستخدام while

يتحكم عداد في الارتفاع وتنتج صيغة الأعداد الفردية.

```text
1
3 3
5 5 5
7 7 7 7
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
niveau = 1
while niveau <= 4:
    impair = 2 * niveau - 1
    lignes.append(" ".join([str(impair)] * niveau))
    niveau += 1

print("\n".join(lignes))
```
```text
1
3 3
5 5 5
7 7 7 7
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## أعداد زوجية

اضرب رقم السطر في اثنين.

```text
2
4 4
6 6 6
8 8 8 8
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
for niveau in range(1, 5):
    lignes.append(" ".join([str(2 * niveau)] * niveau))

print("\n".join(lignes))
```
```text
2
4 4
6 6 6
8 8 8 8
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## تسلسلات تنازلية

يبدأ كل سطر من رقمه ثم يعود نحو الواحد.

```text
1
2 1
3 2 1
4 3 2 1
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
for niveau in range(1, 5):
    nombres = [str(nombre) for nombre in range(niveau, 0, -1)]
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
1
2 1
3 2 1
4 3 2 1
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## عد تنازلي مختصر

يبقى العدد الأول ثابتًا ويقل عدد العناصر.

```text
9 8 7 6
9 8 7
9 8
9
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
for largeur in range(4, 0, -1):
    nombres = [str(9 - decalage) for decalage in range(largeur)]
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
9 8 7 6
9 8 7
9 8
9
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## مثلث فلويد

يستمر العداد من سطر إلى السطر التالي.

```text
1
2 3
4 5 6
7 8 9 10
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
valeur = 1
for largeur in range(1, 5):
    nombres = []
    for colonne in range(largeur):
        nombres.append(str(valeur))
        valeur += 1
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
1
2 3
4 5 6
7 8 9 10
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## مثلث باسكال

تبني معاملات ذات الحدين كل مستوى.

```text
1
1 1
1 2 1
1 3 3 1
1 4 6 4 1
```

<details><summary>اعرض الحل المشروح</summary>

```python
from math import comb

lignes = []
for niveau in range(5):
    nombres = [str(comb(niveau, colonne)) for colonne in range(niveau + 1)]
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
1
1 1
1 2 1
1 3 3 1
1 4 6 4 1
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## مربع أعداد

كرّر المرور نفسه على الأعمدة في كل سطر.

```text
1 2 3 4
1 2 3 4
1 2 3 4
1 2 3 4
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
for ligne in range(4):
    lignes.append(" ".join(str(nombre) for nombre in range(1, 5)))

print("\n".join(lignes))
```
```text
1 2 3 4
1 2 3 4
1 2 3 4
1 2 3 4
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## جدول الضرب

تحتوي الخلية على حاصل ضرب إحداثييها.

```text
1 2 3 4
2 4 6 8
3 6 9 12
4 8 12 16
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
for facteur in range(1, 5):
    produits = [str(facteur * colonne) for colonne in range(1, 5)]
    lignes.append(" ".join(produits))

print("\n".join(lignes))
```
```text
1 2 3 4
2 4 6 8
3 6 9 12
4 8 12 16
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## هرم مضاعفات

يحدد السطر عدد حواصل الضرب التي نحسبها.

```text
1
2 4
3 6 9
4 8 12 16
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
for facteur in range(1, 5):
    produits = [str(facteur * colonne) for colonne in range(1, facteur + 1)]
    lignes.append(" ".join(produits))

print("\n".join(lignes))
```
```text
1
2 4
3 6 9
4 8 12 16
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## قوى متتابعة

يصبح رقم العمود أسًا.

```text
1
1 2
1 2 4
1 2 4 8
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
for largeur in range(1, 5):
    puissances = [str(2 ** exposant) for exposant in range(largeur)]
    lignes.append(" ".join(puissances))

print("\n".join(lignes))
```
```text
1
1 2
1 2 4
1 2 4 8
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## أعداد متناظرة

يتصاعد التسلسل نحو الوسط ثم يتناقص.

```text
1
1 2 1
1 2 3 2 1
1 2 3 4 3 2 1
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
for sommet in range(1, 5):
    nombres = list(range(1, sommet + 1)) + list(range(sommet - 1, 0, -1))
    lignes.append(" ".join(str(nombre) for nombre in nombres))

print("\n".join(lignes))
```
```text
1
1 2 1
1 2 3 2 1
1 2 3 4 3 2 1
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## مثلث حروف

حوّل الموضع في الأبجدية إلى محرف.

```text
A
A B
A B C
A B C D
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
for largeur in range(1, 5):
    lettres = [chr(ord("A") + position) for position in range(largeur)]
    lignes.append(" ".join(lettres))

print("\n".join(lignes))
```
```text
A
A B
A B C
A B C D
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## حرف مكرر

يتحدد الحرف بحسب السطر ويتكرر وفق عرضه.

```text
A
B B
C C C
D D D D
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
for niveau in range(4):
    lettre = chr(ord("A") + niveau)
    lignes.append(" ".join([lettre] * (niveau + 1)))

print("\n".join(lignes))
```
```text
A
B B
C C C
D D D D
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## بدايات كلمة

تكشف شريحة متزايدة حروف الكلمة تدريجيًا.

```text
C
CO
COD
CODE
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
mot = "CODE"
for fin in range(1, len(mot) + 1):
    lignes.append(mot[:fin])

print("\n".join(lignes))
```
```text
C
CO
COD
CODE
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## هرم حروف في المنتصف

وسّط سلسلة حروف ذات طول فردي.

```text
   A
  ABC
 ABCDE
ABCDEFG
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
for niveau in range(4):
    lettres = "".join(chr(ord("A") + position) for position in range(2 * niveau + 1))
    lignes.append(" " * (3 - niveau) + lettres)

print("\n".join(lignes))
```
```text
   A
  ABC
 ABCDE
ABCDEFG
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## شبكة شبه عشوائية قابلة للتكرار

تثبت بذرة محلية سيناريو توليد الأعداد.

```text
2 6 6 4
7 3 7 8
2 8 8 3
0 0 5 9
```

<details><summary>اعرض الحل المشروح</summary>

```python
import random

generateur = random.Random(21)
lignes = []
for ligne in range(4):
    nombres = [str(generateur.randrange(10)) for colonne in range(4)]
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
2 6 6 4
7 3 7 8
2 8 8 3
0 0 5 9
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## مثلث مختلط

بدّل بين عدد ورمز بحسب العمود.

```text
1
1 #
1 # 3
1 # 3 #
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
for largeur in range(1, 5):
    valeurs = []
    for colonne in range(1, largeur + 1):
        valeurs.append(str(colonne) if colonne % 2 else "#")
    lignes.append(" ".join(valeurs))

print("\n".join(lignes))
```
```text
1
1 #
1 # 3
1 # 3 #
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## جناح عددي مزدوج

تحيط مجموعتان عدديتان بمساحة وسطية.

```text
1        1
12      21
123    321
1234  4321
```

<details><summary>اعرض الحل المشروح</summary>

```python
lignes = []
for largeur in range(1, 5):
    groupe = "".join(str(nombre) for nombre in range(1, largeur + 1))
    lignes.append(groupe + " " * (2 * (4 - largeur) + 2) + groupe[::-1])

print("\n".join(lignes))
```
```text
1        1
12      21
123    321
1234  4321
```

غيّر الارتفاع أو القيمة المكررة، ثم تحقق من توقعك الجديد.

</details>

## من الرسم إلى البرنامج

اختر ثلاثة أشكال وحوّل بناء كل منها إلى دالة تستقبل الارتفاع وتعيد قائمة من النصوص. حدد سلوكها عندما يكون الارتفاع صفرًا أو عددًا سالبًا، ثم تحقق من أسطر معينة باستخدام `assert`.

راجع [درس الحلقات](/ar/cours/boucles-python/) عند الحاجة، وجرّب فصل بناء البيانات عن عرضها باستخدام [الدوال](/ar/cours/fonctions-python/).
