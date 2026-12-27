---
title: "قائمة أم صف في بايثون؟ لماذا تغيّر مبلغ إيصال الأمس؟"
description: "تتبّع خطأً في نسخ القوائم المتداخلة يغيّر المبلغ من 800 إلى 475 سنتًا. أنشئ إيصالًا ثابتًا واختبر بيع المنتج نفسه بسعرين مختلفين."
category: tutoriels
label: "تطبيق عملي · نسخ سلّة المشتريات"
minutes: 16
order: 23
published: 2026-12-26
updated: 2026-12-26
related: [liste-ou-tuple-python, mini-projet-notes-json-python]
locale: ar
translationKey: liste-tuple-copie-panier-python
---
كان المبلغ في إيصال الأمس **800 سنت**. عندما فتحت الإيصال اليوم وجدت المبلغ **475 سنتًا**. كل ما فعلته هو تعديل سلّة الزبون التالي. ما الذي تشترك فيه السلّة الجديدة مع الإيصال القديم؟

نمثّل كل بند بثلاث قيم مرتّبة. أولاها رمز المنتج، ثم الكمية، ثم سعر الوحدة بالسنت. اشترى الزبون وحدتين من المنتج A بسعر 325 للوحدة، ووحدة من B بسعر 150. المجموع `2 × 325 + 150 = 800`. نستخدم أعدادًا صحيحة لكل المبالغ. شغّل كل برنامج من البرامج الثلاثة على حدة باستخدام بايثون 3 دون تثبيت أي حزم إضافية.

## 1. تعديلان يكشفان موضع المشاركة

قبل التشغيل، توقّع أيّ النسخ ستُظهر انخفاض الكمية من وحدتين إلى واحدة. وأيّها سيُظهر المنتج الجديد C أيضًا؟ يمكنك مراجعة [الفرق بين القائمة والصف](/ar/tutoriels/liste-ou-tuple-python/) لمعرفة العمليات التي تدعمها كل بنية.

```python
def total(rows):
    return sum(qty * cents for sku, qty, cents in rows)


cart = [["A", 2, 325], ["B", 1, 150]]
alias = cart
shallow = cart.copy()
outer_tuple = tuple(cart)

assert total(cart) == 800
assert alias is cart
assert shallow is not cart
assert shallow[0] is outer_tuple[0] is cart[0]

cart[0][1] = 1
cart.append(["C", 1, 50])

print(total(alias), total(shallow), total(outer_tuple))
assert [len(x) for x in (alias, shallow, outer_tuple)] == [3, 2, 2]
```

```text
525 475 475
```

- **525** في `alias`. أصبح للسلّة الواحدة اسمان. يظهر التغيير في الكمية وتظهر إضافة C أيضًا.
- **475** في `shallow`. أنشأنا قائمة خارجية جديدة، فلم تُضَف إليها C. لكن البند الأول ما زال مشتركًا مع السلّة، فأصبحت كميته وحدة واحدة من A.
- **475** في `outer_tuple`. يحتفظ الصف `tuple` بالمرجعين نفسيهما. يشير المرجع الأول إلى قائمة تغيّرت الكمية داخلها.

إذا اختبرت الإضافة باستخدام `append` وحدها، فستبدو النسختان الأخيرتان سليمتين. يكشف تعديل `cart[0][1]` أن البند نفسه ما زال مشتركًا. يقارن `==` القيم، أما `is` فيكشف إن كان الطرفان يشيران إلى الكائن نفسه.

## 2. حفظ قيم البنود لحظة الدفع

احتفظ بالسلّة على هيئة قائمة أثناء التسوّق. عند الدفع، حوّل كل بند إلى صف يضمّ رمز المنتج كنص وعددين صحيحين. اجمع هذه الصفوف في صفّ آخر. يمكنك الآن استخدام السلّة من جديد مع بقاء كميات الإيصال وأسعاره كما كانت عند الدفع.

```python
def snapshot(cart):
    lines = []
    for n, row in enumerate(cart, start=1):
        if type(row) not in (list, tuple) or len(row) != 3:
            raise ValueError(f"row {n}: expected 3 fields")
        sku, qty, cents = row
        if type(sku) is not str or not sku.strip():
            raise ValueError(f"row {n}: sku")
        if type(qty) is not int or qty < 1:
            raise ValueError(f"row {n}: qty")
        if type(cents) is not int or cents < 0:
            raise ValueError(f"row {n}: cents")
        lines.append((sku.strip(), qty, cents))
    return tuple(lines)


def total(rows):
    return sum(qty * cents for sku, qty, cents in rows)


cart = [["A", 2, 325], ["B", 1, 150]]
receipt = snapshot(cart)
cart[0][1] = 1
cart.append(["C", 1, 50])

assert receipt == (("A", 2, 325), ("B", 1, 150))
print(total(receipt), total(cart))
assert total(snapshot([])) == 0
assert snapshot([[" G ", 1, 0]]) == (("G", 1, 0),)

for bad in [["A", 1], [" ", 1, 5], ["A", True, 5],
            ["A", 0, 5], ["A", 1, -1], ["A", 1, 1.5]]:
    try:
        snapshot([bad])
    except ValueError:
        continue
    raise AssertionError(bad)
```

```text
800 525
```

العدد الأول مجموع الإيصال، والثاني مجموع السلّة بعد التعديل. يفحص الاختبار الخاص بـ `receipt` تفاصيل البنود أيضًا. فقد يزيد مبلغ أحد البنود وينقص مبلغ آخر بالقيمة نفسها، فيظلّ المجموع صحيحًا رغم الخطأين.

**لماذا نقبل سعرًا يساوي صفرًا ونرفض كمية تساوي صفرًا؟** يسمح المتجر بتقديم هدايا مجانية. أمّا حذف منتج فيعني إزالة البند كله. مجموع السلّة الفارغة يساوي صفرًا عند معاينة الطلب. يحول فحص النوع بدقّة دون قبول `True` التي تعاملها بايثون في العمليات الحسابية معاملة العدد واحد. إذا ظهرت `row 2: cents` فراجع الحقل الثالث في البند الثاني.

## 3. تحدٍّ عملي لمنتج واحد بسعرين

يحتوي إيصال آخر على وحدتين من A بسعر 325 للوحدة، ثم وحدة ثالثة بسعر مخفّض قدره 200 ووحدة من B بسعر 150. أصبح سعر A اليوم 400 وبقي سعر B عند 150. احسب المبلغ الذي دفعه الزبون وتكلفة المشتريات نفسها اليوم والفرق بينهما. احتفظ بالبنود الثلاثة لتشرح حسابك.

<details><summary>راجع الحل واعرف لماذا قد تحصل على مجموع قدره 750</summary>

```python
def subtotals(receipt):
    amounts = {}
    for sku, qty, cents in receipt:
        amounts[sku] = amounts.get(sku, 0) + qty * cents
    return amounts


receipt = (("A", 2, 325), ("A", 1, 200), ("B", 1, 150))
catalog = {"A": 400, "B": 150}

by_sku = subtotals(receipt)
paid = sum(by_sku.values())
today = sum(qty * catalog[sku] for sku, qty, _ in receipt)

assert by_sku == {"A": 850, "B": 150}
assert subtotals(()) == {}
print(paid, today, today - paid)

catalog["A"] = 999
revised = sum(qty * catalog[sku] for sku, qty, _ in receipt)
assert (today, revised) == (1350, 3147)
assert sum(subtotals(receipt).values()) == 1000
```

```text
1000 1350 350
```

بلغت تكلفة الوحدات الثلاث من A يوم الشراء `650 + 200 = 850`. بإضافة B أصبح المبلغ المدفوع `1 000`. أمّا اليوم فتكلفة الوحدات الثلاث من A وحدها `1 200`. إذا حصلت على `750` فربما استخدمت آخر سعر للمنتج A لجميع وحداته. احسب مبلغ كل بند قبل جمع المبالغ حسب رمز المنتج. يغيّر الاختبار الأخير سعر المنتج في الكتالوج مرّة أخرى للتأكد من بقاء المبلغ الأصلي ثابتًا.

</details>

## 4. كيف تختار طريقة النسخ في تطبيقك؟

لتجربة خصم مع إمكان تعديل البنود، تُنشئ `copy.deepcopy(cart)` نسخة مستقلة من هذه السلّة يمكن تعديلها. ولحفظ تفاصيل عملية بيع مكتملة، تحتفظ `snapshot` بالقيم اللازمة فقط. إذا أضفت إلى البند قائمة بخيارات التخصيص، فحوّلها أيضًا عند الدفع إلى صفّ من السلاسل النصية.

يختفي الإيصال من الذاكرة عند إغلاق البرنامج. للاحتفاظ به، جرّب [مشروع كتابة ملف JSON وقراءته](/ar/tutoriels/mini-projet-notes-json-python/). عند القراءة باستخدام `json.loads` تصبح مصفوفة JSON قائمة في بايثون. مرّر البنود المقروءة إلى `snapshot` للتحقق منها وإعادة بناء الصفوف.

راجع توثيق بايثون حول [النسخ السطحي والعميق](https://docs.python.org/3/library/copy.html) و[هويّة الكائن وقيمته](https://docs.python.org/3/reference/datamodel.html#objects-values-and-types).
