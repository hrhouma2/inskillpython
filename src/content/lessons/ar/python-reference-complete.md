---
title: بايثون 3 — المرجع الشامل بالعربية
description: مرجع بايثون شامل بالعربية في صفحة واحدة. الصياغة والأنواع والمجموعات والدوال والوحدات والمزيّنات والاستثناءات والمكتبة القياسية بأمثلة مجرّبة.
category: guides
label: دليل · مرجع بايثون 3
minutes: 65
order: 20
published: 2026-12-09
updated: 2026-12-09
related: [tuples-python, motifs-python]
locale: ar
translationKey: python-reference-complete
---
يجمع هذا المرجع مفاهيم اللغة والأدوات اللازمة لكتابة برنامج بايثون مستقل. اقرأه بالترتيب أو استخدم الفهرس للوصول إلى موضوع محدد. كل كتلة بايثون مستقلة ويمكن نسخها إلى ملف بامتداد `.py`.

استُخدم [مقرر Python Basics من NTU لمؤلفه Chua Hock-Chuan](https://www3.ntu.edu.sg/home/ehchua/programming/webprogramming/Python1_Basics.html) مرجعًا لتحديد نطاق الموضوعات. أُعدّت شروح هذه الصفحة وسياقاتها وأمثلتها خصيصًا لـInSkill Python. تنطبق الواجهات المعروضة على Python 3. يحتفظ الكود بأسماء متغيّراته ونصوصه الأصلية لتسهيل المقارنة بين اللغتين.

## تشغيل بايثون وتنظيم العمل

يقرأ المفسّر برنامجك وينفّذ تعليماته. يتيح الوضع التفاعلي تجربة عبارة مباشرة، بينما يحفظ ملف `.py` برنامجًا يمكنك تشغيله مرارًا. استخدم عادةً `py fichier.py` على Windows أو`python3 fichier.py` على macOS وLinux.

أنشئ مجلدًا لكل مشروع. تعزل البيئة الافتراضية اعتماداته. ينشئ `python -m venv .venv` البيئة باستخدام المفسّر الذي يشير إليه `python`. استخدم مفسّر `.venv` لتشغيل البرامج، و`python -m pip` لإدارة حزمها. يوجد المفسّر في `.venv\Scripts` على Windows وفي `.venv/bin` على macOS وLinux.

تحقق من الإصدار باستخدام `--version`. يوضح [درس التثبيت](/ar/cours/installer-python/) البداية، ويشرح [توثيق venv](https://docs.python.org/3/library/venv.html) التنشيط والمسارات بحسب النظام.

## الصياغة والتعليقات والإزاحة

تشغل التعليمة عادةً سطرًا واحدًا. تسمح الأقواس بتقسيم عبارة على أسطر متعددة. يبدأ `#` تعليقًا يستمر حتى نهاية السطر. أما `docstring` فهي سلسلة نصية في بداية وحدة أو فئة أو دالة لتوثيقها.

تأتي الكتل بعد سطر ينتهي بنقطتين رأسيتين. استخدم أربع مسافات لكل مستوى، وحافظ على محاذاة تعليمات الكتلة نفسها.

```python
def cout_total(prix, quantite):
    """Calcule le coût d'une quantité de produits."""
    total = (
        prix
        * quantite
    )
    return total

assert cout_total(6, 3) == 18
```

تستخدم أسماء المتغيّرات والدوال عادةً `snake_case`، وأسماء الفئات `PascalCase`. وتُكتب الثوابت وفق العرف بأحرف كبيرة مثل `TAILLE_MAXIMALE`. تساعد هذه الأعراف على القراءة. تفصّل [PEP 8](https://peps.python.org/pep-0008/) الأسلوب وتشرح [PEP 257](https://peps.python.org/pep-0257/) توثيق السلاسل.

## الأسماء والإسناد والأنواع الديناميكية

يربط الإسناد اسمًا بكائن. ينتمي النوع إلى الكائن، لذلك يمكن للاسم نفسه أن يشير إلى عدد صحيح ثم إلى نص. تكشف `type` النوع الدقيق، وتتحقق `isinstance` من الانتماء إلى نوع أو أحد أنواعه الفرعية.

```python
valeur = 18
assert isinstance(valeur, int)
valeur = "dix-huit"
assert isinstance(valeur, str)

largeur, hauteur = 4, 7
largeur, hauteur = hauteur, largeur
assert (largeur, hauteur) == (7, 4)
```

يمكن أن يحتوي المعرّف على حروف وأرقام و`_`، لكنه لا يبدأ برقم. حالة الأحرف مهمة. الكلمات مثل `for` و`return` محجوزة. تحذف `del nom` ارتباط الاسم في فضاء الأسماء الحالي، وتبقى الكائنات التي توجد إليها مراجع أخرى متاحة.

يربط `a = b = []` اسمين بالقائمة نفسها. أنشئ قائمتين منفصلتين إذا أردت تعديل كل منهما بصورة مستقلة.

## الأعداد والمعاملات

يمثل `int` الأعداد الصحيحة و`float` أعداد الفاصلة العائمة و`complex` الأعداد المركبة مع `j` للجزء التخيلي. المعاملات الحسابية هي `+` و`-` و`*` و`/` و`//` و`%` و`**`.

```python
assert 17 / 4 == 4.25
assert 17 // 4 == 4
assert 17 % 4 == 1
assert 3 ** 3 == 27
assert divmod(17, 4) == (4, 1)
assert abs(-8) == 8

compteur = 4
compteur += 1
assert compteur == 5
```

تقرّب `//` حاصل القسمة نحو سالب ما لا نهاية. لذلك تساوي `-7 // 3` القيمة `-3`. تعيد معاملات مثل `+=` إسناد النتيجة. وللزيادة بواحد استخدم `compteur += 1`.

تحوّل `int` و`float` و`str` القيم المتوافقة. تنتج `int(3.9)` القيمة `3`. تمثل أعداد الفاصلة العائمة بعض الكسور العشرية بصورة تقريبية. استخدم `math.isclose` لمقارنة النتائج العددية المحسوبة، و`Decimal` عندما يتطلب النموذج تمثيلًا عشريًا دقيقًا. راجع [توثيق الأنواع العددية](https://docs.python.org/3/library/stdtypes.html#numeric-types-int-float-complex) لقواعد الحساب.

## البتات وقواعد العد والتمثيلات

تمثل القيم الحرفية `0b1010` و`0o12` و`0xA` العدد الصحيح `10`. تنتج `bin` و`oct` و`hex` نصوصًا بهذه القواعد، بينما يجري `int("1010", 2)` التحويل العكسي.

```python
droits = 0b1010
masque = 0b0010
assert droits & masque == 2
assert droits | 0b0100 == 14
assert droits ^ masque == 8
assert 3 << 1 == 6
assert 8 >> 1 == 4
```

تجري `&` و`|` و`^` عمليات بتية. يعكس `~` البتات وفق نموذج أعداد بايثون الصحيحة، وتحرك `<<` و`>>` البتات. تُستخدم هذه العمليات مثلًا في أقنعة الصلاحيات والتنسيقات الثنائية. وهي تختلف عن المعاملات المنطقية `and` و`or` و`not`.

## النصوص وUnicode والترميز

تحتوي `str` على نص Unicode. يمكنك استخدام علامتي اقتباس مفردتين أو مزدوجتين شرط تطابقهما. تسمح علامات الاقتباس الثلاثية بنص متعدد الأسطر. يمثل `\n` سطرًا جديدًا و`\t` علامة جدولة.

```python
nom = "  Zoé  "
nettoye = nom.strip()
assert nettoye.upper() == "ZOÉ"
assert "a,b,c".split(",") == ["a", "b", "c"]
assert " / ".join(["cours", "python"]) == "cours / python"
assert ord("A") == 65
assert chr(65) == "A"

octets = nettoye.encode("utf-8")
assert octets.decode("utf-8") == nettoye
```

السلسلة النصية غير قابلة للتعديل. تعيد الفهرسة سلسلة من محرف واحد. تنتج `replace` و`lower` و`startswith` و`strip` نتائج يجب الاحتفاظ بها عند الحاجة إلى إعادة استخدامها. تحافظ السلسلة الخام مثل `r"\d+"` على الشرطات المائلة العكسية المفيدة لبعض الصياغات.

تحتوي `bytes` على بايتات. حدد الترميز عند التحويل بين النص والبايتات. يفصّل [توثيق النصوص](https://docs.python.org/3/library/stdtypes.html#text-sequence-type-str) الطرائق المتاحة.

## تنسيق النص ومحاذاته

تدرج f-string عبارات داخل سلسلة نصية. تتحكم المواصفات بعد النقطتين في الدقة والمحاذاة وغيرهما. ستجد `str.format` ومعامل `%` الأقدم في بعض البرامج أيضًا.

```python
prix = 12.5
assert f"{prix:.2f}" == "12.50"
assert "{nom} apprend".format(nom="Lina") == "Lina apprend"
assert "%04d" % 7 == "0007"
assert "7".zfill(4) == "0007"
assert "py".rjust(4) == "  py"
assert "py".ljust(4) == "py  "
assert "py".center(4, ".") == ".py."
```

تسهل التنسيقات كتابة الجداول النصية وعرض النتائج العددية. احتفظ بالأعداد في أنواعها الحسابية حتى يحين وقت عرضها.

## الإدخال والإخراج والقيمة None

تحوّل `print` وسائطها إلى نص. تحدد `sep` الفاصل بينها و`end` النهاية. تعرض `input` رسالة اختيارية وتعيد نصًا دائمًا. تحقق من النص قبل تحويله.

```python
from io import StringIO

sortie = StringIO()
print("Python", "3", sep=" / ", end="!", file=sortie)
assert sortie.getvalue() == "Python / 3!"

saisie_simulee = "24"
age = int(saisie_simulee)
assert age == 24
```

لإدخال تفاعلي استخدم `texte = input("Votre âge ? ")` ثم عالج احتمال `ValueError` أثناء التحويل. تستخدم أمثلة هذا المرجع قيمًا محددة مسبقًا لتعمل ضمن الاختبارات التلقائية.

تمثل `None` غياب قيمة. تعيد الدالة التي تصل إلى نهايتها دون `return` صريحة القيمة `None`. اختبرها باستخدام `is None`. يشرح [توثيق الدوال المضمنة](https://docs.python.org/3/library/functions.html) أدوات الإدخال والإخراج.

## القوائم والنسخ والمكدسات والطوابير

القائمة تسلسل قابل للتعديل. تضيف `append` عنصرًا و`extend` عناصر متعددة. وتدرج `insert` عنصرًا في موضع، وتحذف `pop` عنصرًا وتعيده، وتحذف `remove` أول قيمة مطابقة.

```python
taches = ["lire", "coder"]
copie = taches.copy()
copie.append("tester")
assert taches == ["lire", "coder"]

pile = []
pile.append("page A")
pile.append("page B")
assert pile.pop() == "page B"
```

ترتب `sort` القائمة نفسها وتعيد `None`، بينما تنشئ `sorted` قائمة جديدة. تعكس `reverse` الترتيب في مكانه، وتنتج `reversed` مكرّرًا. النسخة باستخدام `copy` أو`[:]` سطحية. تنسخ `copy.deepcopy` الكائنات المدعومة تكراريًا عندما تحتاج إلى استقلالها.

يحذف المكدس آخر عنصر أضيف. لطابور يحذف العنصر الأول بكفاءة استخدم `collections.deque` مع `append` و`popleft`. ولطابور أولوية تستخدم `heapq.heappush` و`heapq.heappop` كومة يخرج منها الأصغر أولًا. يشرح [توثيق collections](https://docs.python.org/3/library/collections.html#collections.deque) البنى المتخصصة.

## الصفوف tuples وتفكيكها

يحفظ الصف تسلسلًا بمواضع ثابتة. يناسب القيم المترابطة مثل `(largeur, hauteur)`. تنشئ الفاصلة صفًا بعنصر واحد. ويمكن أن يحتوي صف ثابت على قائمة يتغير محتواها.

```python
position = (3, 8)
x, y = position
assert x == 3
assert y == 8
assert isinstance((3,), tuple)

debut, *reste = (2, 4, 6)
assert reste == [4, 6]
```

تحوّل `tuple(liste)` و`list(tuple_existant)` بنية الحاوية. تعيد الدالة التي تكتب `return minimum, maximum` صفًا يمكن للمستدعي تفكيكه. تجد الحالات الحدّية في [درس الصفوف الكامل](/ar/cours/tuples-python/).

## القواميس والمجموعات

يربط القاموس مفاتيح قابلة للتجزئة بقيم ويحافظ على ترتيب الإدراج. توفر `get` قيمة افتراضية لمفتاح غائب. تمرّ `items` على الأزواج، وتضيف `update` الارتباطات أو تستبدلها.

```python
stock = {"carnet": 4, "stylo": 7}
assert stock.get("gomme", 0) == 0
stock.update({"carnet": 6})
assert stock["carnet"] == 6

groupe_a = {"Lina", "Sam"}
groupe_b = {"Sam", "Noé"}
assert groupe_a & groupe_b == {"Sam"}
assert groupe_a - groupe_b == {"Lina"}
assert len(groupe_a | groupe_b) == 3
assert groupe_a ^ groupe_b == {"Lina", "Noé"}
```

تحتفظ `set` بعناصر فريدة قابلة للتجزئة. استخدم `set()` لمجموعة فارغة، لأن `{}` ينشئ قاموسًا فارغًا. من العمليات الاتحاد والتقاطع والفرق والفرق المتماثل. تضيف `add` عنصرًا وتحذف `discard` دون خطأ عند غيابه، بينما ترفع `remove` الخطأ `KeyError` عند الغياب. توفر `frozenset` مجموعة غير قابلة للتعديل. يتوسع [توثيق هياكل البيانات](https://docs.python.org/3/tutorial/datastructures.html) في هذه البنى.

## التسلسلات والفهارس والشرائح

تشترك القوائم والصفوف والنصوص في عمليات التسلسل. تحسب `len` العناصر، وتبحث `in` عن قيمة، وتستخرج `[debut:fin:pas]` شريحة.

```python
valeurs = [10, 20, 30, 40, 50]
assert valeurs[1:4] == [20, 30, 40]
assert valeurs[::2] == [10, 30, 50]
assert valeurs[::-1] == [50, 40, 30, 20, 10]
assert "abc" < "abd"
```

تقارن التسلسلات عناصرها بالترتيب حتى تجد اختلافًا، ويجب أن تدعم الأنواع العملية المطلوبة. يمكن أن تكون خطوة الشريحة سالبة، لكنها لا تكون صفرًا.

## المقارنات والقيم المنطقية والشروط

تستخدم المقارنات `==` و`!=` و`<` و`<=` و`>` و`>=`. تختبر `is` هوية الكائن و`in` الانتماء. تعمل `and` و`or` بالتقييم المختصر وقد تعيدان أحد الوسيطين نفسه.

```python
note = 14
assert 10 <= note <= 20
statut = "validé" if note >= 10 else "à reprendre"
assert statut == "validé"

nom = "" or "anonyme"
assert nom == "anonyme"
```

تُعامل المجموعات الفارغة والأصفار و`None` كقيم غير صحيحة في الشرط. تختار `if` و`elif` و`else` أول كتلة مناسبة. تلائم العبارة الشرطية الاختيارات البسيطة. وزّع الشرط الطويل على أسطر متعددة للحفاظ على الوضوح.

## الحلقات وrange والإيقاف المبكر

تمرّ `for` على كائن قابل للتكرار، وتستمر `while` ما دام شرطها صحيحًا. تنتج `range` أعدادًا صحيحة مع استبعاد حد النهاية. تخرج `break` من الحلقة، وتنتقل `continue` إلى الدورة التالية، وتمثل `pass` تعليمة فارغة.

```python
valeurs = [5, 9, 12]
for valeur in valeurs:
    if valeur % 2 == 0:
        trouve = valeur
        break
else:
    trouve = None

assert trouve == 12
assert list(range(6, 0, -2)) == [6, 4, 2]
```

تُنفّذ `else` الخاصة بالحلقة إذا انتهت الحلقة دون `break`، حتى إذا كان الكائن القابل للتكرار فارغًا. تأكد من أن `while` تستطيع الوصول إلى شرط ينهيها. يمكن لعبارة الإسناد `:=` ربط قيمة أثناء الاختبار، كما في `while (ligne := fichier.readline())`. استخدم هذه الصياغة عندما تحسن وضوح الشيفرة. يشرح [مرجع التعليمات المركبة](https://docs.python.org/3/reference/compound_stmts.html) هذه التراكيب، ويمكنك تطبيقها في [تمارين الحلقات](/ar/exercices/boucle-for-python/).

## المكرّرات وenumerate وzip وصيغ الاستيعاب

يوفر المكرّر عناصره تدريجيًا. تنشئ `iter` المكرّر وتجلب `next` قيمته التالية. يؤدي نفاده إلى `StopIteration` ما لم توفر قيمة افتراضية لـ`next`.

```python
notes = [8, 14, 17]
carres = [note ** 2 for note in notes if note >= 10]
assert carres == [196, 289]

prenoms = ["Lina", "Sam"]
resultats = dict(zip(prenoms, [14, 17], strict=True))
assert resultats["Sam"] == 17

parcours = iter([3, 6])
assert next(parcours) == 3
assert next(parcours) == 6
assert next(parcours, None) is None
```

تضيف `enumerate(sequence, start=1)` عدادًا. تربط `zip` كائنات قابلة للتكرار وتتوقف افتراضيًا عند أقصرها. يكشف `strict=True` اختلاف الأطوال. يمكن لصيغة الاستيعاب إنشاء قائمة أو مجموعة أو قاموس. تنشئ الأقواس العادية عبارة مولّدة تُقيّم تدريجيًا، وتتيح `yield` كتابة مولّد خاص بك. يشرح [توثيق المكرّرات](https://docs.python.org/3/library/stdtypes.html#iterator-types) البروتوكول.

## الدوال والمعاملات والقيم المعادة

تعرّف `def` دالة. يربط الاستدعاء الكائنات الممررة بالمعاملات، لذلك قد يظهر تعديل قائمة مستلمة لدى المستدعي. أما إعادة إسناد اسم المعامل فتغيّر الارتباط المحلي فقط.

```python
def ajouter(valeur, destination=None):
    if destination is None:
        destination = []
    destination.append(valeur)
    return destination

assert ajouter("a") == ["a"]
assert ajouter("b") == ["b"]
```

تُقيّم القيم الافتراضية عند تعريف الدالة. استخدم قيمة مثل `None` ثم أنشئ المجموعة داخل الجسم إذا احتجت إلى مجموعة جديدة لكل استدعاء.

تنهي `return` الاستدعاء وتعيد كائنًا. يوثق التعليق النوعي مثل `def doubler(x: int) -> int` الأنواع المتوقعة ويستطيع مدقق الأنواع الاستفادة منه. لكنه لا يفرض الأنواع تلقائيًا أثناء التنفيذ. يوضح [توثيق الدوال](https://docs.python.org/3/tutorial/controlflow.html#defining-functions) أشكال الاستدعاء.

## الوسائط المتغيرة وفك الحزم

يمكن تمرير الوسائط بالموضع أو بالاسم. تجمع `*args` الوسائط الموضعية الإضافية في صف، وتجمع `**kwargs` الوسائط المسماة الإضافية في قاموس.

```python
def presenter(titre, *sujets, prefixe="Cours", **options):
    return prefixe, titre, sujets, options

donnees = ["Python", "listes", "tuples"]
options = {"niveau": "débutant"}
resultat = presenter(*donnees, prefixe="Atelier", **options)
assert resultat == (
    "Atelier", "Python", ("listes", "tuples"), {"niveau": "débutant"}
)
```

المعاملات بعد `*` مسماة فقط، والمعاملات قبل `/` موضعية فقط. تجعل هذه العلامات الاستدعاءات متوقعة. يعيد تعريف دالة بالاسم نفسه ربط الاسم بالتعريف الجديد. لتقديم سلوكات متعددة استخدم معاملات مناسبة أو آلية صريحة مثل `functools.singledispatch`.

## اختبار الدالة وسلسلة توثيقها

تتحقق `assert` من فرضية داخلية وترفع `AssertionError` عند فشلها. قد تُحذف هذه التعليمات مع تحسينات تشغيل بايثون، لذلك استخدم تحققًا صريحًا واستثناءً لفحص مدخلات المستخدم.

```python
import doctest

def tripler(nombre):
    """Multiplie par trois.

    >>> tripler(4)
    12
    """
    return nombre * 3

resultat = doctest.testmod()
assert resultat.failed == 0
```

تختبر `doctest` الأمثلة الموجودة في سلاسل التوثيق. ويوفر `unittest` تنظيمًا للاختبارات في المكتبة القياسية للمشاريع الأكبر. اختبر حالة عادية وقيمة حدّية وحالة خطأ. يشرح [توثيق doctest](https://docs.python.org/3/library/doctest.html) قواعد المقارنة.

## الوحدات والاستيراد والحزم

تقابل الوحدة عادةً ملفًا بامتداد `.py`. تحتفظ `import module` باسم الوحدة بادئةً، بينما تربط `from module import fonction` اسمًا مباشرة. يخزّن بايثون الوحدات المستوردة في `sys.modules`.

```python
import math
from statistics import mean

assert math.isqrt(81) == 9
assert mean([10, 14, 18]) == 14

def main():
    return "Programme prêt"

if __name__ == "__main__":
    print(main())
```

يسمح حارس `__name__` بتشغيل نقطة الدخول عند تشغيل الملف مباشرة. تجمع الحزمة التقليدية وحدات في مجلد يحتوي على `__init__.py`، وقد تضم حزمًا فرعية. يعمل الاستيراد النسبي مثل `from .outils import calculer` ضمن سياق حزمة.

تحتوي `sys.path` على مسارات البحث عن الوحدات ويمكن أن تكملها `PYTHONPATH`. أما متغيّر النظام `PATH` فيبحث عن الملفات التنفيذية. تجنب تسمية ملفك `json.py` إذا أردت استيراد الوحدة القياسية `json`.

يحدث الاستيراد الدائري عندما تعتمد وحدات بعضها على بعض قبل اكتمال تهيئة الكائنات. انقل الاعتماد المشترك إلى وحدة ثالثة. تعيد `importlib.reload` تنفيذ الوحدة لبعض الاستخدامات التفاعلية، لكنها لا تحدث كل المراجع المستوردة سابقًا. راجع [توثيق الوحدات](https://docs.python.org/3/tutorial/modules.html).

## النطاقات وفضاءات الأسماء والإغلاقات

يربط فضاء الأسماء الأسماء بالكائنات. يبدأ البحث المعتاد بالنطاق المحلي ثم المحيط ثم نطاق الوحدة العام ثم الأسماء المضمنة. تساعد `locals` و`globals` و`dir` على فحص بيئة التنفيذ.

```python
def creer_compteur():
    total = 0

    def incrementer():
        nonlocal total
        total += 1
        return total

    return incrementer

compter = creer_compteur()
assert compter() == 1
assert compter() == 2
```

تحتفظ الدالة الداخلية بالوصول إلى المتغيّر في النطاق المحيط، ويسمى ذلك إغلاقًا `closure`. تسمح `nonlocal` بإعادة إسناد ارتباط محيط، وتسمح `global` بإعادة إسناد ارتباط في الوحدة. تجعل المعاملات والقيم المعادة الاعتمادات أسهل في الاختبار غالبًا.

الدالة نفسها كائن، فيمكن إسنادها إلى متغيّر أو تمريرها وسيطًا أو إعادتها من دالة أخرى، كما يمكن أن تحمل خصائص. يشرح [نموذج التنفيذ](https://docs.python.org/3/reference/executionmodel.html) قواعد النطاقات.

## Lambda وmap وfilter وreduce

تنشئ `lambda` دالة من عبارة واحدة، وتفيد مثلًا مفتاحًا للترتيب. استخدم `def` لعملية تحتاج إلى تعليمات متعددة.

```python
from functools import reduce

produits = [("carnet", 5), ("stylo", 2)]
tries = sorted(produits, key=lambda produit: produit[1])
assert tries[0][0] == "stylo"
assert list(map(lambda valeur: valeur * 2, [2, 3])) == [4, 6]
assert list(filter(lambda valeur: valeur > 2, [1, 3, 5])) == [3, 5]
assert reduce(lambda total, valeur: total + valeur, [2, 3], 0) == 5
```

توفر `map` و`filter` مكرّرات. تختزل `reduce` القيم تدريجيًا إلى نتيجة. تعبر صيغة استيعاب أو`sum` أو`any` أو`all` عن كثير من العمليات الشائعة مباشرة. اختر ما تستطيع شرحه بوضوح. يصف [توثيق functools](https://docs.python.org/3/library/functools.html) هذه الأدوات.

## المزيّنات decorators وwraps

يستقبل المزيّن دالة ويعيد الكائن الذي سيرتبط باسمها. تطبق الصياغة `@decorateur` هذا التحويل أثناء التعريف.

```python
from functools import wraps

def repeter(fois):
    def decorer(fonction):
        @wraps(fonction)
        def enveloppe(*args, **kwargs):
            return [fonction(*args, **kwargs) for _ in range(fois)]
        return enveloppe
    return decorer

@repeter(2)
def saluer(prenom):
    """Construit une salutation."""
    return f"Bonjour {prenom}"

assert saluer("Sam") == ["Bonjour Sam", "Bonjour Sam"]
assert saluer.__name__ == "saluer"
```

تضبط `repeter` المزيّن، وتستقبل الدالة الداخلية `decorer` الدالة المراد تغليفها. تحافظ `wraps` على بيانات الدالة الأصلية الوصفية وتكشف عملية تغليفها. قد تقيس المزيّنات زمن التنفيذ أو تضيف التحقق أو تخزن نتائج الحساب مؤقتًا.

## الاستثناءات والتحقق

يقطع الاستثناء مسار التنفيذ العادي. تعالج `except` المحددة خطأ متوقعًا، وتعمل `else` إذا نجح `try`. وتعمل `finally` عند مغادرة البناء حتى عند وقوع استثناء.

```python
def lire_quantite(texte):
    try:
        quantite = int(texte)
    except ValueError as erreur:
        raise ValueError("La quantité doit être un entier") from erreur
    if quantite < 0:
        raise ValueError("La quantité doit être positive ou nulle")
    return quantite

assert lire_quantite("3") == 3
try:
    lire_quantite("-2")
except ValueError:
    print("Erreur attendue traitée")
```

تطلق `raise` استثناءً، وتحفظ `raise ... from ...` السبب الأصلي. أنشئ فئة ترث من `Exception` لتعريف خطأ خاص بالمجال. التقط فقط الأخطاء التي يعرف البرنامج كيف يعالجها، فالتقاط أخطاء عامة جدًا قد يخفي عيبًا برمجيًا. راجع [توثيق الاستثناءات](https://docs.python.org/3/tutorial/errors.html).

## الملفات ومديرو السياق

تنظم `with` الدخول إلى سياق والخروج منه. وتضمن إغلاق الملف عند الخروج من الكتلة. ينشئ الوضع `w` الملف أو يستبدل محتواه، ويضيف `a` في النهاية، ويقرأ `r`. نضيف `b` للوضع الثنائي.

```python
from pathlib import Path
from tempfile import TemporaryDirectory

with TemporaryDirectory() as dossier:
    chemin = Path(dossier) / "notes.txt"
    with chemin.open("w", encoding="utf-8") as fichier:
        fichier.write("Python\n")
    with chemin.open(encoding="utf-8") as fichier:
        assert fichier.read() == "Python\n"
```

ينفّذ مدير السياق `__enter__` و`__exit__`، أو يُبنى باستخدام `contextlib.contextmanager`. ترتبط المسارات النسبية عادةً بالمجلد الحالي. تساعد `Path(__file__).parent` على تحديد الملفات بالنسبة إلى البرنامج. يعرض [توثيق pathlib](https://docs.python.org/3/library/pathlib.html) عمليات المسارات.

## الحساب العلمي الأساسي

توفر `math` دوال للأعداد الحقيقية وتقبل `cmath` الأعداد المركبة. تجري `statistics` إحصاءات وصفية وتنتج `random` سحوبات شبه عشوائية.

```python
import cmath
import math
import random
import statistics

assert math.isclose(math.sqrt(2) ** 2, 2)
assert cmath.sqrt(-1) == 1j
assert statistics.mean([3, 6, 9]) == 6
assert statistics.median([3, 6, 20]) == 6

generateur = random.Random(42)
tirages = [generateur.randint(1, 6) for _ in range(4)]
assert len(tirages) == 4
assert all(1 <= valeur <= 6 for valeur in tirages)
```

يسمح مولّد محلي ببذرة محددة بإعادة سيناريو الاختبار. استخدم `secrets` للأسرار ورموز الأمان. تجمع [الوحدات العددية في المكتبة القياسية](https://docs.python.org/3/library/numeric.html) هذه الأدوات.

## سطر الأوامر والموديول sys

تحتوي `sys.argv` على الوسائط التي تُمرر إلى البرنامج. يشير العنصر ذو الفهرس صفر عادةً إلى الملف. تنهي `sys.exit` التنفيذ بحالة خروج. والتدفقات القياسية هي `sys.stdin` و`sys.stdout` و`sys.stderr`.

استخدم `argparse` لتعريف خيارات مع تعليمات مساعدة وتحقق أساسي.

```python
import argparse

analyseur = argparse.ArgumentParser(description="Répéter un message")
analyseur.add_argument("--fois", type=int, default=1)
options = analyseur.parse_args(["--fois", "3"])
assert options.fois == 3
```

تقرأ `parse_args()` في البرنامج الحقيقي وسائط الطرفية. مثال للاستدعاء هو `python message.py --fois 3`. يفصّل [توثيق argparse](https://docs.python.org/3/library/argparse.html) الخيارات والأوامر الفرعية.

## تسجيل الأحداث باستخدام logging

تحفظ السجلات أحداث البرنامج. المستويات المعتادة هي `DEBUG` و`INFO` و`WARNING` و`ERROR` و`CRITICAL`. يصدر logger الأحداث، ويحدد handler وجهتها، ويحدد formatter طريقة عرضها.

```python
import logging
from io import StringIO

sortie = StringIO()
journal = logging.getLogger("fiche.exemple")
journal.setLevel(logging.INFO)
journal.propagate = False
handler = logging.StreamHandler(sortie)
handler.setFormatter(logging.Formatter("%(levelname)s %(message)s"))
journal.addHandler(handler)
try:
    journal.info("Traitement de %s lignes", 12)
    assert "INFO Traitement de 12 lignes" in sortie.getvalue()
finally:
    journal.removeHandler(handler)
    handler.close()
```

تلائم `basicConfig` إعدادًا أوليًا بسيطًا. وتتيح `dictConfig` و`fileConfig` إدارة الإعداد مركزيًا. يمكن للمرشحات ومستويات المعالجات توزيع الرسائل. يحد `RotatingFileHandler` من حجم الملفات، ويمكن لـ`SMTPHandler` إرسال تنبيهات عند تهيئته في بيئة التشغيل. يشرح [دليل logging الرسمي](https://docs.python.org/3/howto/logging.html) المكونات.

## إعدادات INI باستخدام configparser

ينظم ملف INI الإعدادات في أقسام. يقرأ `ConfigParser` القيم نصوصًا ويوفر تحويلات مثل `getint` و`getboolean`.

```python
import configparser

configuration = configparser.ConfigParser()
configuration.read_string("[application]\nnom = Atelier\nlimite = 12\nactif = yes\n")
assert configuration["application"]["nom"] == "Atelier"
assert configuration.getint("application", "limite") == 12
assert configuration.getboolean("application", "actif")
```

تقرأ `read` ملفًا. تسمح الأقسام والقيم الافتراضية بمشاركة الإعدادات، وقد يشير الاستيفاء إلى قيم أخرى. تحقق من الإعدادات الضرورية عند بدء التشغيل واحتفظ بالأسرار خارج الأمثلة والمستودع. يصف [توثيق configparser](https://docs.python.org/3/library/configparser.html) الاستيفاء والأخطاء الممكنة.

## التواريخ والأوقات والمدد

تمثل `date` تاريخًا و`datetime` تاريخًا مع وقت و`timedelta` مدة زمنية. يناسب الوقت المرتبط بمنطقة زمنية تبادل البيانات بين الأنظمة.

```python
from datetime import date, datetime, timedelta, timezone

debut = date(2026, 12, 9)
assert debut + timedelta(days=3) == date(2026, 12, 12)
instant = datetime(2026, 12, 9, 16, 0, tzinfo=timezone.utc)
texte = instant.isoformat()
assert datetime.fromisoformat(texte) == instant
assert debut.strftime("%Y-%m-%d") == "2026-12-09"
```

تحلل `strptime` نصًا بتنسيق معروف، وتنتج `strftime` نصًا منسقًا. يوفر `zoneinfo` قواعد مناطق IANA الزمنية، بما فيها تغييرات التوقيت. يوضح [توثيق datetime](https://docs.python.org/3/library/datetime.html) الفرق بين القيم المرتبطة بمنطقة زمنية وغير المرتبطة بها.

## JSON وتسلسل كائنات بايثون

يتيح JSON تبادل بيانات منظمة بين اللغات. تنتج `dumps` نصًا وتعيد `loads` قراءته. وتعمل `dump` و`load` مع الملفات.

```python
import json

profil = {"prenom": "Zoé", "lecons": ["listes", "tuples"], "actif": True}
texte = json.dumps(profil, ensure_ascii=False)
assert "Zoé" in texte
assert json.loads(texte) == profil
```

مفاتيح كائنات JSON نصية. تحتاج التواريخ والكائنات المخصصة إلى تمثيل صريح. ضع حدًا لحجم البيانات الخارجية التي تحللها. يوضح [توثيق json](https://docs.python.org/3/library/json.html) التحويلات.

يحفظ `pickle` كائنات بايثون بتنسيق ثنائي. حمّل فقط البيانات التي تتحكم في مصدرها وتتحقق منه، لأن فك التسلسل قد ينفّذ شيفرة. يسهل التنسيق الصريح للبيانات التوافق بين اللغات عند تبادل قيم بسيطة. يشرح [توثيق pickle](https://docs.python.org/3/library/pickle.html) الضمانات والحدود.

## بناء رسالة بريد إلكتروني

تمثل حزمة `email` المحتوى والترويسات، بينما تدير `smtplib` الاتصال بخادم SMTP. ابدأ ببناء الرسالة وفحصها محليًا.

```python
from email.message import EmailMessage

message = EmailMessage()
message["Subject"] = "Progression Python"
message["From"] = "atelier@example.com"
message["To"] = "apprenant@example.com"
message.set_content("Votre fiche de progression est prête.")

assert message["Subject"] == "Progression Python"
assert "progression" in message.get_content()
```

يتطلب الإرسال الفعلي خادمًا ومنفذًا ونقلًا مشفرًا مناسبًا وبيانات مصادقة المزود. يمكن إضافة مرفق باستخدام `add_attachment`. يجهز المثال الرسالة في الذاكرة فقط. تعرض [أمثلة حزمة email الرسمية](https://docs.python.org/3/library/email.examples.html) بناء الرسائل ونقلها.

## المقاطعة والإشارات

يربط `signal` بعض أحداث النظام بمعالجات. ترتبط `SIGINT` عادةً بالمقاطعة من لوحة المفاتيح وتتحول إلى `KeyboardInterrupt`. تختلف الإشارات المتاحة وسلوكاتها باختلاف النظام.

```python
import signal

gestionnaire = signal.getsignal(signal.SIGINT)
assert gestionnaire is not None
```

يمكن لتطبيق طويل التشغيل معالجة `KeyboardInterrupt` عند نقطة الدخول لإنهاء العمل بصورة منظمة. تعمل معالجات إشارات بايثون في الخيط الرئيسي. يجب أن تراعي التغييرات عبر `signal.signal` قيود النظام والتطبيق. يشرح [توثيق signal](https://docs.python.org/3/library/signal.html) الحدود، خصوصًا على Windows.

## مشروع صغير لربط المفاهيم

يقدّم [مشروع تحليل الدرجات وتصدير JSON](/ar/tutoriels/mini-projet-notes-json-python/) برنامجًا كاملًا قابلًا للتنزيل والتحقق لتطبيق هذه المفاهيم.

أنشئ نظامًا صغيرًا للدرجات. تحتوي قائمة على قواميس يمثل كل منها اسمًا ودرجة. تتحقق دالة من أن الدرجة بين `0` و`20`، وتحسب أخرى المتوسط. يعرض البرنامج من بلغوا `10` ثم يحفظ النتائج في JSON.

ابدأ بثلاثة سجلات محددة في الشيفرة. اختبر بعد ذلك قائمة فارغة ودرجة غير صالحة واسمين متطابقين. أضف خيارًا لسطر الأوامر يختار ملف الإخراج ثم سجلًا يعرض عدد السجلات المعالجة.

للمراجعة، ارجع إلى [الدروس المتدرجة](/ar/cours/) و[درس الصفوف](/ar/cours/tuples-python/) و[تمارين الأشكال](/ar/exercices/motifs-python/). ولتنظيم الحالة وعملياتها تابع [الفئات والكائنات](/ar/tutoriels/classes-objets-python/).
