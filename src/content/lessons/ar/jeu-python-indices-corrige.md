---
title: "لعبة القطع الأربع عشرة ببايثون مع تلميحات وحلول"
description: "حاكِ لعبة منطقية ببايثون وحدّد الحركة الفائزة واختبر خطتك أمام حاسوب يأخذ أكبر عدد ممكن. أربعة تمارين محلولة مع شيفرة قابلة للتشغيل ونتائج متوقعة."
category: exercices
label: "ورشة · لعبة منطقية"
minutes: 25
order: 24
published: 2026-12-26
updated: 2026-12-26
related: ["boucle-for-python", "exercices-python-debutant"]
locale: ar
translationKey: jeu-python-indices-corrige
---
بقيت ست قطع. هل من الأفضل أن تأخذ ثلاثًا؟ جرّب مع صديق وست قصاصات ورق. يأخذ كل لاعب في دوره قطعة أو قطعتين أو ثلاثًا. يفوز من يأخذ القطعة الأخيرة. إذا بدأت بأخذ ثلاث قطع فماذا سيفعل خصمك؟

يبدأ اللاعب A كل مباراة. احفظ كل برنامج من البرامج الأربعة في ملف مستقل وشغّله ببايثون 3. لا تحتاج إلى تثبيت حزم أو إدخال بيانات. راجع [الحلقات](/ar/cours/boucles-python/) و[الدوال](/ar/cours/fonctions-python/) عند الحاجة.

## 1. أعد بناء المباراة على الورق

ابدأ بأربع عشرة قطعة. يأخذ اللاعبان بالتناوب الأعداد `2, 3, 1, 1, 3, 2, 2` بالترتيب. سجّل في كل دور اسم اللاعب وعدد القطع التي أخذها وما بقي منها. من يفوز؟ ماذا يحدث إذا حاول اللاعب أخذ ثلاث قطع في الدور الأخير؟

<details><summary>اعرض سجل المباراة واكتشف الحركة المخالفة</summary>

```python
left = 14
moves = (2, 3, 1, 1, 3, 2, 2)
for turn, take in enumerate(moves):
    player = "AB"[turn % 2]
    if not 1 <= take <= min(3, left):
        raise ValueError((player, left, take))
    left -= take
    print(player, take, left)

assert left == 0
```

```text
A 2 12
B 3 9
A 1 8
B 1 7
A 3 4
B 2 2
A 2 0
```

تعدّ `enumerate` الأدوار من الصفر. يتناوب باقي القسمة على 2 بين 0 و1 فيختار البرنامج A ثم B. يأخذ A آخر قطعتين. غيّر الرقم الأخير من 2 إلى 3، وسيظهر الاستثناء `ValueError` قبل الطرح. هكذا لا يصبح عدد القطع سالبًا.

</details>

## 2. اكتشف النمط

إذا بقيت قطعة أو قطعتان أو ثلاث، يمكنك أخذها كلها. إذا بقيت أربع قطع، فكل حركة تتيح للخصم الفوز في دوره التالي. كم قطعة تأخذ من 14 لتوقع خصمك في فخ مماثل؟

<details><summary>تلميح</summary>

إذا أخذ الخصم `k` من القطع، فابحث عن رد يجعل مجموع ما أخذتماه في الدورين أربع قطع.

</details>

<details><summary>اختبر القاعدة على الأعداد الثمانية الأولى</summary>

```python
def choose(left):
    if left < 1:
        raise ValueError(left)
    rest = left % 4
    return rest if rest else 1


for left in range(1, 9):
    take = choose(left)
    assert 1 <= take <= min(3, left)
    print(left, take, left - take)
```

```text
1 1 0
2 2 0
3 3 0
4 1 3
5 1 4
6 2 4
7 3 4
8 1 7
```

تُظهر الأعمدة العدد قبل الحركة وما تأخذه وما تتركه. خذ قطعتين من 14 لتترك 12. بعد كل حركة يأخذ فيها الخصم `k`، خذ `4 - k`. ستترك له 12 ثم 8 ثم 4 ثم صفرًا.

يعطي `%` باقي القسمة. إذا كان العدد من مضاعفات 4 فالباقي صفر. لا يجوز أن يمر الدور دون أخذ قطعة. تختار الدالة قطعة واحدة، وهي حركة قانونية لا تضمن الفوز على خصم يلعب دون أخطاء.

</details>

## 3. واجه حاسوبًا يأخذ الحد الأقصى

يأخذ B أكبر عدد مسموح به دائمًا. جرّب نسختين من A مع ست قطع. تقلّد الأولى B وتطبّق الثانية خطتك. توقّع بعد ذلك النتيجة مع 12 و14 قطعة.

<details><summary>قارن المباريات كاملة</summary>

```python
def play(start, smart):
    if start < 1:
        raise ValueError(start)
    left = start
    player = "A"
    moves = []
    while left:
        if player == "A" and smart:
            take = left % 4 or 1
        else:
            take = min(3, left)
        moves.append(take)
        left -= take
        if left == 0:
            return player, moves
        player = "B" if player == "A" else "A"


for start, smart, expected in [(6, False, "B"), (6, True, "A"),
                               (12, True, "B"), (14, True, "A")]:
    winner, moves = play(start, smart)
    assert winner == expected
    print(start, winner, moves)
```

```text
6 B [3, 3]
6 A [2, 3, 1]
12 B [1, 3, 1, 3, 1, 3]
14 A [2, 3, 1, 3, 1, 3, 1]
```

يظهر في كل سطر العدد الأولي والفائز وتسلسل الحركات. عندما تبدأ بست قطع يتيح لك أخذ قطعتين فقط الحصول على القطعة الأخيرة. عند البدء باثنتي عشرة قطعة يقع A في الفخ ويحافظ B على تفوقه. افحص انتهاء المباراة قبل تبديل اللاعب. إذا عكست الخطوتين سيعلن البرنامج فوز الخاسر.

</details>

## 4. تحقّق من الخطة دون استخدام الصيغة

اسمح الآن بأخذ قطعة إلى أربع قطع. ابحث عن كل البدايات الخاسرة حتى العدد 20. ابدأ من الصفر دون استخدام `%`. يكون الوضع رابحًا إذا وُجدت حركة واحدة على الأقل تترك للخصم وضعًا خاسرًا.

<details><summary>اعرض طريقة التحقق المستقلة</summary>

```python
def find_traps(limit):
    winning = [False]
    for left in range(1, 21):
        can_win = False
        for take in range(1, min(limit, left) + 1):
            if not winning[left - take]:
                can_win = True
                break
        winning.append(can_win)
    return [n for n in range(1, 21) if not winning[n]]


assert find_traps(3) == [4, 8, 12, 16, 20]
assert find_traps(4) == [5, 10, 15, 20]
print(find_traps(3))
print(find_traps(4))
```

```text
[4, 8, 12, 16, 20]
[5, 10, 15, 20]
```

قيمة `winning[0]` هي `False` لأن اللاعب السابق أخذ القطعة الأخيرة. إذا بقيت خمس قطع وفق القاعدة الجديدة، فكل حركة تترك للخصم من قطعة إلى أربع قطع يأخذها دفعة واحدة. يصبح طول الدورة خمسًا.

احذف `+ 1` من الحلقة الداخلية وأعد الاختبار. تستبعد `range` الحد الأعلى. عندما تبقى قطعة واحدة لن تجرّب الحلقة أي حركة. أعد الحد الصحيح ثم جرّب حدًا أقصى قدره قطعتان. النتيجة المتوقعة هي `[3, 6, 9, 12, 15, 18]`.

</details>

راجع [توثيق range](https://docs.python.org/3/tutorial/controlflow.html#the-range-function) و[العمليات الحسابية في بايثون](https://docs.python.org/3/reference/expressions.html#binary-arithmetic-operations)، ثم جرّب [ألعاب بايثون الأخرى](/ar/jeux/).
