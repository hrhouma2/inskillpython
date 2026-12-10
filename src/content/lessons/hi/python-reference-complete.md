---
title: "Python 3 की पूरी व्यावहारिक संदर्शिका"
description: "Python 3 के सिंटैक्स, प्रकार, संग्रह, लूप, फ़ंक्शन, मॉड्यूल, डेकोरेटर, अपवाद और मानक लाइब्रेरी के परीक्षण किए गए उदाहरण पढ़ें।"
category: guides
label: "मार्गदर्शिका · Python 3 संदर्भ"
minutes: 65
order: 20
published: 2026-12-09
updated: 2026-12-09
related: [tuples-python, motifs-python]
locale: hi
translationKey: python-reference-complete
---
क्रम से पढ़ें या विषय सूची से चुनें। हर Python ब्लॉक स्वतंत्र है। विषयों का विस्तार [Chua Hock-Chuan के NTU Python Basics](https://www3.ntu.edu.sg/home/ehchua/programming/webprogramming/Python1_Basics.html) से प्रेरित है; व्याख्याएँ और उदाहरण InSkill Python के लिए लिखे गए हैं।

## Python चलाएँ और काम व्यवस्थित करें

इंटरप्रेटर निर्देश चलाता है; interactive mode तुरंत अभिव्यक्ति जाँचता है, .py फ़ाइल प्रोग्राम बचाती है। Windows में py file.py, macOS/Linux में python3 file.py आम हैं। --version जाँचें। हर परियोजना का फ़ोल्डर और python -m venv .venv रखें। वातावरण का Python और -m pip लें। [स्थापना](/hi/cours/installer-python/) तथा [venv](https://docs.python.org/3.13/library/venv.html) देखें।


## सिंटैक्स, टिप्पणी और इंडेंटेशन

कोष्ठक से अभिव्यक्ति कई पंक्तियों में लिख सकते हैं। # टिप्पणी शुरू करता है; मॉड्यूल, क्लास या फ़ंक्शन का पहला string docstring है। कोलन के बाद ब्लॉक चार स्पेस आगे होता है। नामों में snake_case, क्लास में PascalCase, स्थिरांक में बड़े अक्षर प्रचलित हैं। [PEP 8](https://peps.python.org/pep-0008/) और [PEP 257](https://peps.python.org/pep-0257/) देखें।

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

## नाम, असाइनमेंट और गतिशील प्रकार

असाइनमेंट नाम को वस्तु से जोड़ता है; प्रकार वस्तु का होता है। नाम बाद में दूसरे प्रकार से जुड़ सकता है। type सटीक प्रकार, isinstance उपप्रकार भी पहचानता है। नाम अंक से शुरू या आरक्षित शब्द नहीं हो सकता। del नाम का संबंध हटाता है। a = b = [] एक सूची साझा करता है; स्वतंत्र सूची अलग बनाएँ।

```python
valeur = 18
assert isinstance(valeur, int)
valeur = "dix-huit"
assert isinstance(valeur, str)

largeur, hauteur = 4, 7
largeur, hauteur = hauteur, largeur
assert (largeur, hauteur) == (7, 4)
```

## संख्या और ऑपरेटर

int पूर्णांक, float निकटतम दशमलव, complex में j है। +, -, *, /, //, %, ** उपयोग करें। // नीचे पूर्णांक की ओर जाता है: -7 // 3 = -3। += मान अपडेट करता है; int(3.9) = 3। Float तुलना में उपयुक्त math.isclose या सटीक दशमलव मॉडल में Decimal लें।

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

## बिट, आधार और निरूपण

0b1010, 0o12 और 0xA सभी 10 हैं। bin, oct, hex string बनाते हैं; int("1010", 2) बाइनरी पढ़ता है। बिट AND, OR, XOR, complement और <<, >> बिट स्तर पर काम करते हैं; ये and, or, not से अलग हैं।

```python
droits = 0b1010
masque = 0b0010
assert droits & masque == 2
assert droits | 0b0100 == 14
assert droits ^ masque == 8
assert 3 << 1 == 6
assert 8 >> 1 == 4
```

## String, Unicode और encoding

str Unicode टेक्स्ट है। समान उद्धरण टेक्स्ट घेरते हैं; तीन उद्धरण कई पंक्तियाँ देते हैं। \n newline और \t tab है। String अपरिवर्तनीय है। replace, lower, startswith, strip के परिणाम संभालें। Raw string backslash रखती है। bytes बाइट रखता है; टेक्स्ट रूपांतरण में encoding चुनें।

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

## टेक्स्ट का प्रारूप और संरेखण

F-string अभिव्यक्ति जोड़ता है; कोलन बाद विनिर्देश precision और alignment नियंत्रित करते हैं। पुराने कोड में str.format और प्रतिशत प्रारूप भी मिलते हैं। प्रस्तुति तक संख्या को संख्या रखें।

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

## इनपुट, आउटपुट और None

print में sep और end अलगाव व समाप्ति तय करते हैं। input string देता है; जाँचकर बदलें। उदाहरण दोहराने योग्य स्थिर डेटा लेते हैं। None अनुपस्थित मान और बिना return फ़ंक्शन का परिणाम है; `is None` से जाँचें।

```python
from io import StringIO

sortie = StringIO()
print("Python", "3", sep=" / ", end="!", file=sortie)
assert sortie.getvalue() == "Python / 3!"

saisie_simulee = "24"
age = int(saisie_simulee)
assert age == 24
```

## सूची, प्रति, स्टैक और कतार

append एक, extend कई, insert स्थान पर जोड़ता है; pop हटाकर लौटाता, remove पहला मेल हटाता है। sort/reverse वहीं बदलते हैं; sort None देता है। sorted नई सूची, reversed iterator देता है। copy और slice उथले हैं; deepcopy समर्थित वस्तु भीतर तक कॉपी करता है। Stack अंतिम जोड़ा पहले लेता है; FIFO में deque.popleft, न्यूनतम प्राथमिकता में heapq लें।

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

## टपल और unpacking

टपल की स्थितियाँ निश्चित; एक तत्व में कॉमा चाहिए। अंदर की सूची बदल सकती है। list/tuple रूपांतरण बाहरी संरचना बदलता है। return minimum, maximum टपल देता है। [टपल पाठ](/hi/cours/tuples-python/) देखें।

```python
position = (3, 8)
x, y = position
assert x == 3
assert y == 8
assert isinstance((3,), tuple)

debut, *reste = (2, 4, 6)
assert reste == [4, 6]
```

## Dictionary और set

dict hashable कुंजी से मान जोड़ता और प्रविष्टि क्रम रखता है। get डिफ़ॉल्ट, items जोड़े, update जोड़/बदल देता है। set अद्वितीय hashable तत्व रखता है; set() खाली set, {} खाली dict। Union, intersection, difference, symmetric difference उपलब्ध हैं। discard गायब तत्व छोड़ता, remove KeyError देता है। frozenset अपरिवर्तनीय है।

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

## अनुक्रम, इंडेक्स और स्लाइस

सूची, टपल और string में len, in तथा [आरंभ:अंत:कदम] हैं। अंत शामिल नहीं, ऋणात्मक इंडेक्स पीछे से है। कदम ऋणात्मक हो सकता है, शून्य नहीं। तुलना संबंधित तत्वों पर चलती है यदि प्रकार अनुमति दें।

```python
valeurs = [10, 20, 30, 40, 50]
assert valeurs[1:4] == [20, 30, 40]
assert valeurs[::2] == [10, 30, 50]
assert valeurs[::-1] == [50, 40, 30, 20, 10]
assert "abc" < "abd"
```

## तुलना, Boolean और शर्तें

==, !=, <, <=, >, >= तुलना; is पहचान; in सदस्यता जाँचता है। and/or short-circuit करते और operand लौटा सकते हैं। खाली संग्रह, शून्य, None false हैं। if/elif/else पहली सही शाखा चुनता है। सरल चयन में conditional expression उपयोगी है।

```python
note = 14
assert 10 <= note <= 20
statut = "validé" if note >= 10 else "à reprendre"
assert statut == "validé"

nom = "" or "anonyme"
assert nom == "anonyme"
```

## लूप, range और जल्दी बाहर निकलना

for iterable पर, while सही शर्त तक चलता है। range अंत छोड़ता है। break बाहर, continue अगली पुनरावृत्ति, pass कुछ नहीं करता। लूप का else बिना break समाप्त होने पर, खाली iterable में भी चलता है। while समाप्त होने योग्य रखें। := अभिव्यक्ति में नाम बाँधता है; स्पष्टता बढ़े तभी उपयोग करें।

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

## Iterator, enumerate, zip और comprehension

iter iterator देता, next अगला तत्व; समाप्ति पर StopIteration या दिया गया डिफ़ॉल्ट मिलता है। enumerate क्रमांक जोड़ता है। zip सबसे छोटे पर रुकता; strict=True असमान लंबाई रोकता है। Comprehension list, set, dict बनाती है। Generator expression lazy है; yield generator फ़ंक्शन बनाता है।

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

## फ़ंक्शन, पैरामीटर और परिणाम

def परिभाषा करता है। मिली सूची बदलने से caller प्रभावित हो सकता है; स्थानीय नाम फिर बाँधने से नहीं। डिफ़ॉल्ट परिभाषा के समय बनते हैं; हर कॉल नई collection के लिए None लेकर अंदर बनाएँ। return कॉल समाप्त करता है। Type annotation दस्तावेज़ और जाँच उपकरणों के लिए है, स्वतः runtime enforcement नहीं।

```python
def ajouter(valeur, destination=None):
    if destination is None:
        destination = []
    destination.append(valeur)
    return destination

assert ajouter("a") == ["a"]
assert ajouter("b") == ["b"]
```

## परिवर्तनशील तर्क और unpacking

*args अतिरिक्त positional तर्क tuple में, **kwargs नामित तर्क dict में रखता है। * बाद पैरामीटर keyword-only; / पहले positional-only हैं। समान नाम की नई परिभाषा पुरानी binding बदलती है। कई व्यवहार में स्पष्ट पैरामीटर या functools.singledispatch लें।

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

## फ़ंक्शन और docstring जाँचें

assert अंदरूनी धारणा जाँचता और AssertionError देता है। Optimization इसे हटा सकता है, इसलिए उपयोगकर्ता डेटा में स्पष्ट शर्त/अपवाद लें। doctest docstring उदाहरण, unittest बड़े परीक्षण जाँचता है। सामान्य, सीमा और गलत इनपुट शामिल करें।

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

## मॉड्यूल, import और पैकेज

मॉड्यूल आमतौर पर .py फ़ाइल है। import prefix रखता, from नाम सीधे लाता है। sys.modules में cache रहता है। __name__ guard सीधे चलने पर entry point चलाता है। नियमित पैकेज में __init__.py; relative import को package context चाहिए। sys.path/PYTHONPATH मॉड्यूल, PATH executable खोजता है। json.py नाम से बचें। Circular import में साझा निर्भरता तीसरे मॉड्यूल में रखें; reload की पुरानी references पर सीमाएँ हैं।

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

## स्कोप, namespace और closure

नाम सामान्यतः local, enclosing, module-global, built-in क्रम में खोजे जाते हैं। locals, globals, dir निरीक्षण करते हैं। Closure बाहर का मान रखता है; nonlocal बाहरी और global मॉड्यूल नाम पुनः बाँधता है। स्पष्ट पैरामीटर/परिणाम परीक्षण आसान करते हैं। फ़ंक्शन भी रखने, भेजने और लौटाने योग्य वस्तु है।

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

## Lambda, map, filter और reduce

Lambda एक अभिव्यक्ति का फ़ंक्शन है, जैसे sorting key। कई statements के लिए def लें। map/filter iterator, reduce संचयी परिणाम देता है। Comprehension, sum, any, all अक्सर सरल विकल्प हैं।

```python
from functools import reduce

produits = [("carnet", 5), ("stylo", 2)]
tries = sorted(produits, key=lambda produit: produit[1])
assert tries[0][0] == "stylo"
assert list(map(lambda valeur: valeur * 2, [2, 3])) == [4, 6]
assert list(filter(lambda valeur: valeur > 2, [1, 3, 5])) == [3, 5]
assert reduce(lambda total, valeur: total + valeur, [2, 3], 0) == 5
```

## डेकोरेटर और wraps

डेकोरेटर फ़ंक्शन लेकर उसके नाम से जुड़ने वाला ऑब्जेक्ट देता है; @ परिभाषा के समय लागू होता है। repeter विन्यास और अंदर decorer wrapping करता है। wraps metadata और मूल संबंध रखता है। समय मापन, validation या cache में उपयोग हो सकता है।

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

## अपवाद और validation

विशेष except अपेक्षित गलती, else सफल try और finally बाहर निकलना सँभालता है। raise गलती देता, raise from कारण रखता है। अपने domain errors को Exception से बनाएँ। केवल सँभालने योग्य गलती पकड़ें ताकि दोष न छिपें।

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

## फ़ाइल और context manager

with प्रवेश/निकास सँभालकर फ़ाइल बंद करता है। w बनाता/बदलता, a जोड़ता, r पढ़ता और b binary है। Context manager में __enter__/__exit__ या contextlib.contextmanager होता है। सापेक्ष पथ working folder से है; Path(__file__).parent स्क्रिप्ट का फ़ोल्डर देता है।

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

## मूल वैज्ञानिक गणना

math real, cmath complex, statistics वर्णनात्मक आँकड़े और random छद्मयादृच्छिक विकल्प देता है। स्थानीय seeded generator परीक्षण दोहराता है। सुरक्षा token के लिए secrets लें।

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

## कमांड लाइन और sys

sys.argv में सामान्यतः इंडेक्स 0 पर स्क्रिप्ट, आगे तर्क होते हैं। sys.exit status देकर रुकता है। stdin, stdout, stderr मानक streams हैं। argparse options, help और मूल validation देता है। असली स्क्रिप्ट में parse_args() टर्मिनल पढ़ता है, जैसे python message.py --fois 3।

```python
import argparse

analyseur = argparse.ArgumentParser(description="Répéter un message")
analyseur.add_argument("--fois", type=int, default=1)
options = analyseur.parse_args(["--fois", "3"])
assert options.fois == 3
```

## Logging

DEBUG, INFO, WARNING, ERROR, CRITICAL सामान्य स्तर हैं। Logger घटना, handler गंतव्य और formatter रूप तय करता है। basicConfig सरल शुरुआत; dictConfig/fileConfig केंद्रीय विन्यास हैं। Filters और levels संदेश भेजते हैं। RotatingFileHandler आकार सीमित करता; SMTPHandler को configured mail environment चाहिए।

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

## configparser से INI विन्यास

ConfigParser sections में text values पढ़ता है; getint/getboolean बदलते हैं। read फ़ाइल लाता है; defaults और interpolation मान साझा करते हैं। जरूरी settings शुरू में जाँचें और secrets उदाहरण/स्रोत नियंत्रण से बाहर रखें।

```python
import configparser

configuration = configparser.ConfigParser()
configuration.read_string("[application]\nnom = Atelier\nlimite = 12\nactif = yes\n")
assert configuration["application"]["nom"] == "Atelier"
assert configuration.getint("application", "limite") == 12
assert configuration.getboolean("application", "actif")
```

## तारीख, समय और अवधि

date तारीख, datetime तारीख-समय, timedelta अवधि रखता है। सिस्टमों के बीच timezone-aware समय लें। strptime ज्ञात प्रारूप पढ़ता, strftime लिखता है। zoneinfo में IANA नियम और daylight-saving बदलाव हैं।

```python
from datetime import date, datetime, timedelta, timezone

debut = date(2026, 12, 9)
assert debut + timedelta(days=3) == date(2026, 12, 12)
instant = datetime(2026, 12, 9, 16, 0, tzinfo=timezone.utc)
texte = instant.isoformat()
assert datetime.fromisoformat(texte) == instant
assert debut.strftime("%Y-%m-%d") == "2026-12-09"
```

## JSON और Python serialization

dumps/loads string, dump/load फ़ाइल पर काम करते हैं। JSON object keys string हैं; तारीख और custom object का स्पष्ट निरूपण चाहिए। बाहरी डेटा का आकार सीमित करें। pickle लोड करते समय कोड चला सकता है; केवल नियंत्रित और सत्यापित स्रोत लोड करें।

```python
import json

profil = {"prenom": "Zoé", "lecons": ["listes", "tuples"], "actif": True}
texte = json.dumps(profil, ensure_ascii=False)
assert "Zoé" in texte
assert json.loads(texte) == profil
```

## ईमेल संदेश बनाएँ

email पैकेज संदेश/headers बनाता, smtplib SMTP से जुड़ता है। उदाहरण केवल मेमोरी में संदेश तैयार करता है। असली भेजने में server, port, उचित encrypted transport और provider authentication चाहिए। add_attachment फ़ाइल जोड़ता है।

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

## इंटरप्ट और signals

signal सिस्टम घटनाओं को handlers से जोड़ता है। Keyboard SIGINT सामान्यतः KeyboardInterrupt बनता है। उपलब्ध signals सिस्टम पर निर्भर हैं। Entry point पर संभालकर साफ समाप्त करें। Python handlers main thread में चलते और signal.signal की platform सीमाएँ हैं, विशेषकर Windows।

```python
import signal

gestionnaire = signal.getsignal(signal.SIGINT)
assert gestionnaire is not None
```

## सभी अवधारणाओं की लघु परियोजना

[अंक और JSON परियोजना](/hi/tutoriels/mini-projet-notes-json-python/) में list of dict, 0–20 validation, औसत, कम से कम 10 और JSON जोड़ें। तीन रिकॉर्ड से शुरू करें; खाली, गलत अंक और समान नाम जाँचें। Output option और processed rows log जोड़ें। [पाठ](/hi/cours/), [टपल](/hi/cours/tuples-python/), [पैटर्न](/hi/exercices/motifs-python/) और [क्लास](/hi/tutoriels/classes-objets-python/) दोहराएँ।
