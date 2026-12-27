---
title: "قاموس بايثون لحساب الأصوات ومعالجة التعادل"
description: "تتبّع خمسة أصوات صحيحة في قاموس بايثون واكتشف كيف ضاعت ثلاثة منها. أصلح العدّ باستخدام dict.get واختبر التعادل وحالة الأوراق الفارغة."
category: tutoriels
label: "تطبيق عملي · فرز الأصوات"
minutes: 14
order: 25
published: 2026-12-26
updated: 2026-12-26
related: [dictionnaires-python, parcourir-dictionnaire-python]
locale: ar
translationKey: dictionnaire-compter-votes-python
---
يختار أعضاء النادي لون القمصان. وصلت ستّ إجابات، لكن البرنامج الأول أعلن تعادل اللونين بصوت واحد لكل منهما. تتذكر أن كلمة Blue ظهرت في أول ورقة وآخر ورقة. فأين ذهبت بقية الأصوات؟

## حدّد ما يُحسب صوتًا

تمثّل كل سلسلة نصية في القائمة ورقة مستقلة. قد يختار شخصان اللون نفسه، لذا احتفظ بالإجابات المكرّرة. تجاهل النص الفارغ والنص الذي لا يحتوي إلا على مسافات.

في [قاموس بايثون](/ar/cours/dictionnaires-python/) يمثّل المفتاح اللون وتمثّل القيمة عدد أصواته. تحذف `strip()` الفراغات من الطرفين، وتتيح `casefold()` المقارنة دون التمييز بين الحروف الكبيرة والصغيرة. هكذا تجتمع `" blue "` و`"Blue"` تحت المفتاح `"blue"`. يسمح النادي بالكتابة الحرّة، والبرنامج لا يترجم الألوان، لذلك يبقى `"Blue"` و`"Bleu"` خيارين منفصلين.

يمكن تشغيل كل ملف من ملفات ZIP الثلاثة على حدة. احسب الأصوات الصحيحة يدويًا قبل تشغيل الملف الأول.

## أين ضاعت ثلاثة أصوات؟

```python
votes = ["Blue", "Red", " blue ", "", "RED", "Blue"]
scores = {}

for vote in votes:
    cle = vote.strip().casefold()
    if not cle:
        continue
    scores[cle] = 1

print(scores)
print(sum(scores.values()))
```

```text
{'blue': 1, 'red': 1}
2
```

ينتهي البرنامج بلا رسالة خطأ. عند الورقة الثالثة تستبدل التعليمة `scores[cle] = 1` بالقيمة 1 المحفوظة للون `blue` القيمة 1 نفسها. ويتكرّر ذلك مع الورقتين الخامسة والسادسة. نعرف الآن الألوان التي وردت، لكننا فقدنا عدد مرات ورودها.

تعطي `len(scores)` عدد الألوان المختلفة. أما `sum(scores.values())` فينبغي أن تساوي عدد الأصوات الصحيحة، وهو خمسة هنا. لو اختار كل عضو لونًا مختلفًا لما كشف الاختبار هذا الخلل.

## اقرأ العدد السابق قبل زيادة العداد

```python
votes = ["Blue", "Red", " blue ", "", "RED", "Blue"]
scores = {}

for ligne, vote in enumerate(votes, start=1):
    cle = vote.strip().casefold()
    if not cle:
        continue
    avant = scores.get(cle, 0)
    scores[cle] = scores.get(cle, 0) + 1
    print(ligne, cle, avant, "->", scores[cle])

print(scores)
assert scores == {"blue": 3, "red": 2}
assert sum(scores.values()) == 5
```

```text
1 blue 0 -> 1
2 red 0 -> 1
3 blue 1 -> 2
5 red 1 -> 2
6 blue 2 -> 3
{'blue': 3, 'red': 2}
```

يعني السطر `3 blue 1 -> 2` أن الورقة الثالثة رفعت رصيد الأزرق من صوت إلى صوتين. تحافظ `enumerate` على أرقام الأوراق الأصلية. غاب الرقم 4 لأن `continue` تجاوزت الورقة الفارغة.

عند ظهور لون جديد تعيد `scores.get(cle, 0)` صفرًا دون إضافة مفتاح. تحسب بايثون الطرف الأيمن وتضيف واحدًا ثم تحفظ الناتج. يحتفظ المتغير `avant` بالقيمة السابقة لعرض التغيير. يمكنك أيضًا كتابة `scores[cle] = avant + 1`. أما استخدام `scores[cle] += 1` مع مفتاح غير موجود فيؤدي إلى `KeyError`.

## تحدٍّ — ماذا يعلن النادي؟

وصلت إجابتان إضافيتان هما `" red "` و`"  "`. كم صوتًا صحيحًا أصبح لدينا؟ يريد النادي عرض كل الألوان المتصدرة بالترتيب نفسه حتى لو بدأ الفرز بالأحمر. فكّر أيضًا في النتيجة إذا كانت كل الأوراق فارغة.

<details><summary>اعرض الحساب والبرنامج الكامل والاختبارات</summary>

حصل الأحمر على صوت إضافي ولم تغيّر الورقة الفارغة الرصيد. أصبح لدينا ستة أصوات صحيحة، ثلاثة لكل لون. إذا كانت الأوراق كلّها فارغة فلا فائز.

```python
def compter(votes):
    scores = {}
    for vote in votes:
        cle = vote.strip().casefold()
        if cle:
            scores[cle] = scores.get(cle, 0) + 1
    return scores


def gagnants(scores):
    if not scores:
        return []
    maximum = max(scores.values())
    return sorted(cle for cle, n in scores.items() if n == maximum)


votes = ["Blue", "Red", " blue ", "", "RED", "Blue"]
scores = compter(votes)
egalite = compter(votes + [" red ", "  "])
vide = compter(["", "   "])

for resultat in (scores, egalite, vide):
    print(resultat, gagnants(resultat))

assert gagnants(scores) == ["blue"]
assert egalite == {"blue": 3, "red": 3}
assert gagnants(egalite) == ["blue", "red"]
assert gagnants(compter(["Red"] + votes)) == ["blue", "red"]
assert gagnants(vide) == []
assert compter([]) == {}
assert compter(["Blue", "Blue", "BLUE"]) == {"blue": 3}
assert compter(["Blue", "Bleu"]) == {"blue": 1, "bleu": 1}
```

```text
{'blue': 3, 'red': 2} ['blue']
{'blue': 3, 'red': 3} ['blue', 'red']
{} []
```

تنشئ `compter` قاموسًا جديدًا في كل استدعاء. إذا كان فارغًا تعيد `gagnants` قائمة فارغة قبل استدعاء `max`. وإلا نبحث عن أكبر عدد أصوات، ثم نحتفظ عبر `items()` بكل مفتاح بلغت قيمته هذا العدد. تحدّد `sorted` ترتيب العرض دون ترجيح لون على آخر.

جرّب `max(scores, key=scores.get)` مع ترتيبي الفرز في حالة التعادل. ستعيد أول مفتاح تصادفه بين أصحاب أعلى رصيد فقط. يكشف الاختبار الذي يبدأ بـ`["Red"]` كيف يحابي هذا الاختصار أول لون يُقرأ.

</details>

## عدّل القاعدة إذا كانت الخيارات محددة

إذا كان النادي يقبل Blue وRed فقط، فأضف عدادًا للإجابات غير المعروفة مثل `"Bleu"` بعد تجاوز الأوراق الفارغة. في القائمة `["Blue", "Bleu", " ", "RED"]` نتوقع صوتين صحيحين وإجابة مجهولة وورقة فارغة. يجب أن يكون مجموع الفئات الثلاث أربع أوراق.

تدرّب على [المرور على أزواج القاموس باستخدام items()](/ar/tutoriels/parcourir-dictionnaire-python/)، ثم راجع توثيق بايثون لكل من [casefold](https://docs.python.org/3.13/library/stdtypes.html#str.casefold) و[dict.get](https://docs.python.org/3.13/library/stdtypes.html#dict.get) و[max](https://docs.python.org/3.13/library/functions.html#max).
