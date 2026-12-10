---
title: "Python 3-এর সম্পূর্ণ ব্যবহারিক রেফারেন্স"
description: "Python 3 সিনট্যাক্স, ধরন, সংগ্রহ, লুপ, ফাংশন, মডিউল, ডেকোরেটর, ব্যতিক্রম ও মানক লাইব্রেরি পরীক্ষিত উদাহরণে শিখুন।"
category: guides
label: "নির্দেশিকা · Python 3 রেফারেন্স"
minutes: 65
order: 20
published: 2026-12-09
updated: 2026-12-09
related: [tuples-python, motifs-python]
locale: bn
translationKey: python-reference-complete
---
ক্রমে পড়ুন বা সূচি থেকে বিষয় নিন। প্রতিটি Python ব্লক স্বাধীন। বিষয়ের পরিসর [Chua Hock-Chuan-এর NTU Python Basics](https://www3.ntu.edu.sg/home/ehchua/programming/webprogramming/Python1_Basics.html) থেকে অনুপ্রাণিত; ব্যাখ্যা ও উদাহরণ InSkill Python-এর জন্য লেখা।

## Python চালিয়ে কাজ গুছিয়ে নিন

ইন্টারপ্রেটার নির্দেশ চালায়; interactive mode সঙ্গে সঙ্গে পরীক্ষা করে, .py ফাইল প্রোগ্রাম রাখে। Windows-এ py file.py, macOS/Linux-এ python3 file.py সাধারণ। --version দেখুন। প্রতি প্রকল্পে ফোল্ডার ও python -m venv .venv নিন, পরিবেশের Python ও -m pip ব্যবহার করুন। [ইনস্টলেশন](/bn/cours/installer-python/) ও [venv](https://docs.python.org/3.13/library/venv.html) দেখুন।


## সিনট্যাক্স, মন্তব্য ও ইন্ডেন্টেশন

বন্ধনীর অভিব্যক্তি একাধিক লাইনে চলে। # মন্তব্য শুরু করে; মডিউল, ক্লাস বা ফাংশনের প্রথম string হলো docstring। কোলনের পর ব্লক প্রতি স্তরে চার স্পেস এগোয়। নামের জন্য snake_case, ক্লাসে PascalCase, ধ্রুবকে বড় অক্ষর প্রচলিত। [PEP 8](https://peps.python.org/pep-0008/) ও [PEP 257](https://peps.python.org/pep-0257/) পড়ুন।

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

## নাম, মান নির্ধারণ ও গতিশীল ধরন

নাম বস্তুর সঙ্গে যুক্ত হয়; ধরন বস্তুর। একই নাম পরে অন্য ধরন নিতে পারে। type সঠিক ধরন, isinstance উপধরনও চেনে। নাম সংখ্যা দিয়ে শুরু বা সংরক্ষিত শব্দ হয় না। del সংযোগ সরায়, অন্য রেফারেন্স নয়। a = b = [] একই তালিকা ভাগ করে; স্বাধীনতা চাইলে আলাদা তৈরি করুন।

```python
valeur = 18
assert isinstance(valeur, int)
valeur = "dix-huit"
assert isinstance(valeur, str)

largeur, hauteur = 4, 7
largeur, hauteur = hauteur, largeur
assert (largeur, hauteur) == (7, 4)
```

## সংখ্যা ও অপারেটর

int পূর্ণসংখ্যা, float ভাসমান সংখ্যা, complex-এ j থাকে। +, -, *, /, //, %, ** ব্যবহার করুন। // নিচের দিকে পূর্ণসংখ্যা নেয়: -7 // 3 = -3। += আপডেট করে; int(3.9) = 3। Float আনুমানিক হতে পারে; উপযুক্ত math.isclose বা নির্ভুল দশমিক মডেলে Decimal নিন।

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

## বিট, ভিত্তি ও উপস্থাপন

0b1010, 0o12, 0xA সবই 10। bin, oct, hex লেখা দেয়; int("1010", 2) বাইনারি পড়ে। Bit AND, OR, XOR, complement এবং <<, >> বিটে কাজ করে; এগুলো যৌক্তিক and, or, not থেকে আলাদা।

```python
droits = 0b1010
masque = 0b0010
assert droits & masque == 2
assert droits | 0b0100 == 14
assert droits ^ masque == 8
assert 3 << 1 == 6
assert 8 >> 1 == 4
```

## String, Unicode ও encoding

str Unicode লেখা রাখে। এক/দুই উদ্ধৃতি ঘিরে, তিন উদ্ধৃতি একাধিক লাইন দেয়। \n নতুন লাইন, \t tab। String অপরিবর্তনীয়; index এক অক্ষরের string দেয়। replace, lower, startswith, strip-এর ফল রাখুন। Raw string backslash ধরে। bytes বাইট রাখে; রূপান্তরে encoding বাছুন।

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

## লেখার বিন্যাস ও সারিবদ্ধতা

F-string অভিব্যক্তি বসায়; কোলনের পরের নিয়ম precision ও alignment ঠিক করে। পুরোনো কোডে str.format ও শতাংশ format আছে। প্রদর্শনের আগ পর্যন্ত সংখ্যা সংখ্যাই রাখুন।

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

## ইনপুট, আউটপুট ও None

print-এ sep ও end বিভাজন এবং সমাপ্তি নিয়ন্ত্রণ করে। input string দেয়; আগে যাচাই ও রূপান্তর করুন। উদাহরণ পুনরায় পরীক্ষার জন্য স্থির তথ্য নেয়। None অনুপস্থিত মান এবং return-ছাড়া ফাংশনের ফল; is None দিয়ে দেখুন।

```python
from io import StringIO

sortie = StringIO()
print("Python", "3", sep=" / ", end="!", file=sortie)
assert sortie.getvalue() == "Python / 3!"

saisie_simulee = "24"
age = int(saisie_simulee)
assert age == 24
```

## তালিকা, কপি, স্ট্যাক ও সারি

append একটি, extend একাধিক, insert নির্দিষ্ট স্থানে যোগ করে; pop সরিয়ে ফেরায়, remove প্রথম মিল বাদ দেয়। sort/reverse একই তালিকা বদলায়; sort None দেয়। sorted নতুন তালিকা, reversed iterator। copy ও slice অগভীর; deepcopy সমর্থিত বস্তু ভেতর পর্যন্ত কপি করে। Stack শেষে যোগ আগে নেয়; FIFO-তে deque.popleft, ন্যূনতম অগ্রাধিকারে heapq।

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

## টাপল ও unpacking

টাপলের অবস্থান স্থির; এক উপাদানে কমা লাগে। ভেতরের তালিকা বদলাতে পারে। list/tuple বাইরের কাঠামো রূপান্তর করে। return minimum, maximum খোলা যায় এমন টাপল দেয়। [টাপল পাঠ](/bn/cours/tuples-python/) দেখুন।

```python
position = (3, 8)
x, y = position
assert x == 3
assert y == 8
assert isinstance((3,), tuple)

debut, *reste = (2, 4, 6)
assert reste == [4, 6]
```

## Dictionary ও set

dict hashable key-এর মান রাখে, ঢোকানোর ক্রম ধরে। get ডিফল্ট, items জোড়া, update যোগ/বদল দেয়। set অনন্য hashable উপাদান রাখে; set() খালি set, {} খালি dict। Union, intersection, difference ও symmetric difference আছে। discard অনুপস্থিতটি ছাড়ে; remove KeyError দেয়। frozenset অপরিবর্তনীয়।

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

## Sequence, index ও slice

তালিকা, টাপল, string-এ len, in এবং [শুরু:শেষ:ধাপ] চলে। শেষ বাদ, ঋণাত্মক ইনডেক্স পেছন থেকে। ধাপ ঋণাত্মক হতে পারে, শূন্য নয়। ধরন সমর্থন করলে সংশ্লিষ্ট উপাদান ধরে তুলনা হয়।

```python
valeurs = [10, 20, 30, 40, 50]
assert valeurs[1:4] == [20, 30, 40]
assert valeurs[::2] == [10, 30, 50]
assert valeurs[::-1] == [50, 40, 30, 20, 10]
assert "abc" < "abd"
```

## তুলনা, Boolean ও শর্ত

==, !=, <, <=, >, >= মান, is পরিচয়, in সদস্যতা দেখে। and/or short-circuit করে এবং operand ফেরাতে পারে। খালি সংগ্রহ, শূন্য, None মিথ্যা। if/elif/else প্রথম সঠিক শাখা নেয়; সহজ বাছাইয়ে conditional expression চলে।

```python
note = 14
assert 10 <= note <= 20
statut = "validé" if note >= 10 else "à reprendre"
assert statut == "validé"

nom = "" or "anonyme"
assert nom == "anonyme"
```

## লুপ, range ও আগেই বের হওয়া

for iterable ঘোরে, while সত্য শর্তে চলে; range শেষ বাদ দেয়। break বের হয়, continue পরের ধাপ, pass কিছু করে না। break ছাড়া শেষ হলে loop else চলে, খালি iterable-এও। while থামার ব্যবস্থা রাখুন। := অভিব্যক্তিতে নাম বাঁধে; পরিষ্কার হলে ব্যবহার করুন।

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

## Iterator, enumerate, zip ও comprehension

iter iterator নেয়, next পরেরটি দেয়; শেষ হলে StopIteration বা দেওয়া ডিফল্ট। enumerate নম্বর যোগ করে। zip ছোটটির শেষে থামে; strict=True অসম দৈর্ঘ্য আটকায়। Comprehension তালিকা/set/dict বানায়; generator expression অলস, yield generator তৈরি করে।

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

## ফাংশন, প্যারামিটার ও ফল

def সংজ্ঞা দেয়। পাওয়া তালিকা বদলালে কলকারী প্রভাবিত হয়; স্থানীয় নাম নতুন করে বাঁধলে নয়। ডিফল্ট সংজ্ঞার সময় তৈরি হয়; প্রতিবার নতুন সংগ্রহ চাইলে None নিয়ে ভেতরে বানান। return কল শেষ করে। Type annotation নথি ও পরীক্ষককে সাহায্য করে, নিজে runtime-এ ধরন বাধ্য করে না।

```python
def ajouter(valeur, destination=None):
    if destination is None:
        destination = []
    destination.append(valeur)
    return destination

assert ajouter("a") == ["a"]
assert ajouter("b") == ["b"]
```

## পরিবর্তনশীল আর্গুমেন্ট ও unpacking

*args অতিরিক্ত positional মান tuple-এ, **kwargs নামযুক্ত মান dict-এ রাখে। *-এর পর keyword-only, /-এর আগে positional-only। একই নামে নতুন ফাংশন পুরোনো binding বদলায়। একাধিক আচরণে স্পষ্ট প্যারামিটার বা functools.singledispatch নিন।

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

## ফাংশন ও docstring পরীক্ষা

assert ভেতরের ধারণা পরীক্ষা করে, ভুলে AssertionError দেয়। Optimization তা সরাতে পারে, তাই ব্যবহারকারী যাচাইয়ে স্পষ্ট শর্ত ও ব্যতিক্রম চাই। doctest docstring, unittest বড় পরীক্ষা চালায়। স্বাভাবিক, সীমা ও ভুল ইনপুট দিন।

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

## মডিউল, import ও package

মডিউল সাধারণত .py। import prefix রাখে, from সরাসরি নাম আনে। sys.modules cache করে। __name__ guard সরাসরি চালালে entry point চালায়। সাধারণ package-এ __init__.py; relative import-এ package context লাগে। sys.path/PYTHONPATH মডিউল, PATH executable খোঁজে। json.py নাম এড়ান। Circular import-এ যৌথ অংশ তৃতীয় মডিউলে নিন; reload-এর পুরোনো references-এ সীমা আছে।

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

## Scope, namespace ও closure

নাম সাধারণত local, enclosing, module-global, built-in ক্রমে খোঁজে। locals, globals, dir পরিবেশ দেখায়। Closure বাইরের মান রাখে; nonlocal বাইরের, global মডিউলের নাম পুনরায় বাঁধে। স্পষ্ট প্যারামিটার ও ফল পরীক্ষা সহজ করে। ফাংশন রাখা, পাঠানো ও ফেরানো যায় এমন বস্তু।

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

## Lambda, map, filter ও reduce

Lambda এক অভিব্যক্তির ফাংশন, যেমন sorting key। একাধিক নির্দেশে def। map/filter iterator, reduce জমা ফল দেয়। Comprehension, sum, any, all অনেক সময় বেশি পরিষ্কার।

```python
from functools import reduce

produits = [("carnet", 5), ("stylo", 2)]
tries = sorted(produits, key=lambda produit: produit[1])
assert tries[0][0] == "stylo"
assert list(map(lambda valeur: valeur * 2, [2, 3])) == [4, 6]
assert list(filter(lambda valeur: valeur > 2, [1, 3, 5])) == [3, 5]
assert reduce(lambda total, valeur: total + valeur, [2, 3], 0) == 5
```

## ডেকোরেটর ও wraps

ডেকোরেটর ফাংশন নিয়ে তার নামে যুক্ত বস্তু দেয়; @ সংজ্ঞার সময় প্রয়োগ হয়। repeter সেটিং দেয়, ভেতরের decorer মোড়ায়। wraps metadata ও মূল সম্পর্ক রাখে। সময় মাপা, যাচাই বা cache-এ কাজে লাগে।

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

## ব্যতিক্রম ও যাচাই

নির্দিষ্ট except প্রত্যাশিত ভুল ধরে, else সফল try-এর পর, finally বের হওয়ার সময় চলে। raise ব্যতিক্রম দেয়; raise from কারণ রাখে। নিজস্ব ভুল Exception থেকে বানান। সামলানো যায় এমন ভুলই ধরুন, যেন ত্রুটি না লুকায়।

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

## ফাইল ও context manager

with প্রবেশ/প্রস্থান সামলে ফাইল বন্ধ করে। w তৈরি/বদল, a যোগ, r পড়া, b binary। Manager-এ __enter__/__exit__ বা contextlib.contextmanager আছে। Relative path বর্তমান working folder থেকে; Path(__file__).parent স্ক্রিপ্টের ফোল্ডার।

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

## প্রাথমিক বৈজ্ঞানিক হিসাব

math বাস্তব, cmath জটিল সংখ্যা, statistics বর্ণনামূলক পরিসংখ্যান, random ছদ্ম-এলোমেলো বাছাই দেয়। স্থানীয় seeded generator পরীক্ষা পুনরাবৃত্তিযোগ্য করে। নিরাপত্তা token-এ secrets নিন।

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

## কমান্ড লাইন ও sys

sys.argv-এ index 0 সাধারণত স্ক্রিপ্ট, পরে আর্গুমেন্ট। sys.exit status দিয়ে থামে; stdin, stdout, stderr মানক stream। argparse option, help ও প্রাথমিক যাচাই দেয়। বাস্তব স্ক্রিপ্টে parse_args() টার্মিনাল পড়ে, যেমন python message.py --fois 3।

```python
import argparse

analyseur = argparse.ArgumentParser(description="Répéter un message")
analyseur.add_argument("--fois", type=int, default=1)
options = analyseur.parse_args(["--fois", "3"])
assert options.fois == 3
```

## Logging

DEBUG, INFO, WARNING, ERROR, CRITICAL সাধারণ স্তর। Logger ঘটনা, handler গন্তব্য, formatter চেহারা ঠিক করে। basicConfig সহজ শুরু; dictConfig/fileConfig কেন্দ্রীয় সেটিং। Level ও filter বার্তা পাঠায়। RotatingFileHandler আকার সীমিত করে; SMTPHandler-এ প্রস্তুত mail environment লাগে।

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

## configparser দিয়ে INI

ConfigParser section-এ লেখা মান পড়ে; getint/getboolean বদলায়। read ফাইল আনে; default ও interpolation মান ভাগ করে। শুরুতে বাধ্যতামূলক সেটিং পরীক্ষা এবং secrets উদাহরণ ও repository-র বাইরে রাখুন।

```python
import configparser

configuration = configparser.ConfigParser()
configuration.read_string("[application]\nnom = Atelier\nlimite = 12\nactif = yes\n")
assert configuration["application"]["nom"] == "Atelier"
assert configuration.getint("application", "limite") == 12
assert configuration.getboolean("application", "actif")
```

## তারিখ, সময় ও স্থায়িত্ব

date তারিখ, datetime তারিখ-সময়, timedelta সময়কাল রাখে। সিস্টেম বদলে তথ্য পাঠালে timezone-aware মান ভালো। strptime পরিচিত format পড়ে; strftime লেখা দেয়। zoneinfo IANA ও daylight-saving নিয়ম দেয়।

```python
from datetime import date, datetime, timedelta, timezone

debut = date(2026, 12, 9)
assert debut + timedelta(days=3) == date(2026, 12, 12)
instant = datetime(2026, 12, 9, 16, 0, tzinfo=timezone.utc)
texte = instant.isoformat()
assert datetime.fromisoformat(texte) == instant
assert debut.strftime("%Y-%m-%d") == "2026-12-09"
```

## JSON ও Python serialization

dumps/loads string, dump/load ফাইলে কাজ করে। JSON object key string; তারিখ ও নিজস্ব বস্তুর স্পষ্ট রূপ চাই। বাইরের তথ্যের আকার সীমিত করুন। pickle পড়লে কোড চলতে পারে; শুধু নিয়ন্ত্রিত ও যাচাই করা উৎস নিন।

```python
import json

profil = {"prenom": "Zoé", "lecons": ["listes", "tuples"], "actif": True}
texte = json.dumps(profil, ensure_ascii=False)
assert "Zoé" in texte
assert json.loads(texte) == profil
```

## ইমেইল বার্তা তৈরি

email বার্তা ও header বানায়, smtplib SMTP-তে যোগাযোগ করে। উদাহরণ কেবল মেমোরিতে বার্তা প্রস্তুত করে। সত্যিকারের পাঠাতে server, port, যথাযথ encrypted transport এবং provider authentication চাই। add_attachment সংযুক্তি যোগ করে।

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

## Interrupt ও signal

signal সিস্টেম ঘটনাকে handler-এ যুক্ত করে। Keyboard SIGINT সাধারণত KeyboardInterrupt হয়। সিগন্যাল সিস্টেমভেদে আলাদা। Entry point-এ ধরে পরিষ্কারভাবে শেষ করুন। Python handler main thread-এ চলে; signal.signal-এর platform সীমা আছে, বিশেষত Windows।

```python
import signal

gestionnaire = signal.getsignal(signal.SIGINT)
assert gestionnaire is not None
```

## সব ধারণার ছোট প্রকল্প

[নম্বর ও JSON প্রকল্প](/bn/tutoriels/mini-projet-notes-json-python/)-এ list of dict, 0–20 যাচাই, গড়, অন্তত 10 এবং JSON মিলিয়ে নিন। তিন রেকর্ড দিয়ে শুরু; খালি, ভুল নম্বর ও একই নাম পরীক্ষা করুন। Output option ও processed rows log যোগ করুন। [পাঠ](/bn/cours/), [টাপল](/bn/cours/tuples-python/), [প্যাটার্ন](/bn/exercices/motifs-python/) ও [ক্লাস](/bn/tutoriels/classes-objets-python/) দেখুন।
