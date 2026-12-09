---
title: الدوال في بايثون باستخدام def وreturn
description: اكتب أول دالة بايثون باستخدام def والمعاملات وreturn. افهم الفرق بين طباعة القيمة وإعادتها وتدرّب على الوسائط الافتراضية واختبار النتائج.
category: cours
label: الدرس 06 · الدوال
minutes: 8
order: 6
published: 2026-12-09
updated: 2026-12-09
related: [lire-csv-point-virgule-python, boucle-for-python]
locale: ar
translationKey: fonctions-python
---
تجمع الدالة تعليمات تحت اسم واحد. تستطيع استدعاءها مرارًا بقيم مختلفة. تجعل الدوال البرنامج أسهل في القراءة وتجنبك تكرار المعالجة نفسها.

## تعريف دالة واستدعاؤها

```python
def saluer(prenom):
    return f"Bonjour {prenom} !"

message = saluer("Lina")
print(message)
```

تبدأ `def` تعريف الدالة، ويصف الاسم `saluer` عملها. يتلقى المعامل `prenom` القيمة التي نمررها عند الاستدعاء. تعيد `return` النتيجة إلى موضع الاستدعاء.

تعريف الدالة وحده لا ينفّذ جسمها. يبدأ التنفيذ عند `saluer("Lina")`. يعرض البرنامج `Bonjour Lina !`.

## الفرق بين print وreturn

تعرض `print` قيمة، بينما تمرر `return` قيمة إلى بقية البرنامج وتنهي الاستدعاء. أعد نتيجة الحساب إذا أردت استخدامها لاحقًا.

```python
def calculer_total(quantite, prix_unitaire):
    return quantite * prix_unitaire

total = calculer_total(3, 4)
total_avec_livraison = total + 5

print(total_avec_livraison)
assert total_avec_livraison == 17
```

إذا اكتفت الدالة بطباعة الحساب، فستعيد ضمنيًا `None`، وسيفشل الجمع التالي.

## اختيار معاملات واضحة

يمكن تمرير الوسائط بأسمائها. يجعل ذلك الاستدعاء أوضح، خصوصًا عندما تتشابه القيم.

```python
def prix_remise(prix, taux=0.10):
    return prix * (1 - taux)

print(prix_remise(prix=100))
print(prix_remise(prix=100, taux=0.20))
```

تظهر القيمتان `90.0` ثم `80.0`. يملك المعامل `taux` قيمة افتراضية، ويمكن استخدام هذه القيمة أو تمرير غيرها. يُعبّر عن النسبة هنا بعدد بين `0` و`1`.

## اختبار الدالة

تساعد أمثلة المدخلات والمخرجات على التحقق من السلوك. تذكّر الحالة الفارغة والقيم الحدّية.

```python
def compter_reussites(notes):
    total = 0
    for note in notes:
        if note >= 10:
            total += 1
    return total

assert compter_reussites([8, 10, 15]) == 2
assert compter_reussites([]) == 0
print("Les deux vérifications passent")
```

يُنشأ العداد داخل الدالة، لذلك يبدأ كل استدعاء بمجموع جديد. تفترض الدالة أن عناصر القائمة أعداد يمكن مقارنتها بـ`10`.

## ابنِ برنامجك التالي

تعرفت إلى المتغيّرات والشروط والحلقات والقوائم والدوال. أنشئ الآن دالة تستقبل قائمة مبيعات وتعيد مجموعها. اختبرها بالقائمة `[12, 8, 15, 5]` ثم بقائمة فارغة.

يشرح [توثيق دوال بايثون](https://docs.python.org/3/tutorial/controlflow.html#defining-functions) المعاملات بتفصيل أكبر. وللتعامل مع بيانات عملية تابع [قراءة ملف CSV](/ar/tutoriels/lire-csv-point-virgule-python/).
