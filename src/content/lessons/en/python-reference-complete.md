---
title: "Python 3: the complete practical reference"
description: "A complete Python 3 reference covering syntax, types, collections, loops, functions, modules, decorators, exceptions and standard-library tools with tested examples."
category: guides
label: "Guide · Python 3 reference"
minutes: 65
order: 20
published: 2026-12-09
updated: 2026-12-09
related: [tuples-python, motifs-python]
locale: en
translationKey: python-reference-complete
---
Use this reference in order or jump to a topic through the contents. Each Python block is independent and can be copied into a `.py` file. The [NTU Python Basics course by Chua Hock-Chuan](https://www3.ntu.edu.sg/home/ehchua/programming/webprogramming/Python1_Basics.html) informed the topic coverage; the explanations, situations and examples were written for InSkill Python.

## Run Python and organise your work

The interpreter executes your instructions. Interactive mode lets you try an expression immediately; a `.py` file saves a program for later. Generally run `py file.py` on Windows or `python3 file.py` on macOS and Linux. Check the interpreter with `--version`.

Use one folder per project. `python -m venv .venv` creates an environment with the chosen interpreter. Use its Python to run scripts and `python -m pip` for packages. Its executable is under `.venv\Scripts` on Windows or `.venv/bin` on macOS and Linux. See [installation](/en/cours/installer-python/) and [venv](https://docs.python.org/3.13/library/venv.html).

## Syntax, comments and indentation

A statement usually occupies one line; parentheses allow an expression to span lines. `#` starts a comment ending at the line break. A docstring is a string at the beginning of a module, class or function that documents it. Blocks follow a colon; use four spaces per level and align statements in the same block.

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

Variables and functions conventionally use `snake_case`, classes `PascalCase`, and constants uppercase, such as `TAILLE_MAXIMALE`. See [PEP 8](https://peps.python.org/pep-0008/) and [PEP 257](https://peps.python.org/pep-0257/).

## Names, assignment and dynamic typing

Assignment binds a name to an object. The object has a type, so one name can refer to an integer and later a string. `type` identifies the exact type; `isinstance` includes subclasses.

```python
valeur = 18
assert isinstance(valeur, int)
valeur = "dix-huit"
assert isinstance(valeur, str)

largeur, hauteur = 4, 7
largeur, hauteur = hauteur, largeur
assert (largeur, hauteur) == (7, 4)
```

Names are case-sensitive, cannot start with a digit, and cannot be reserved keywords such as `for`. `del nom` removes the current binding, not other references to the object. `a = b = []` binds both names to one list; create separate lists for independent state.

## Numbers and operators

`int` represents integers, `float` floating-point numbers, and `complex` complex numbers using `j`. Arithmetic operators are `+`, `-`, `*`, `/`, `//`, `%` and `**`.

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

`//` floors toward negative infinity, so `-7 // 3` is `-3`. Compound assignment such as `+=` reassigns a result; increment with `compteur += 1`. `int(3.9)` gives `3`. Floating-point decimals can be approximate: use `math.isclose` for suitable computed comparisons and `Decimal` when the model requires exact decimals. See [numeric types](https://docs.python.org/3.13/library/stdtypes.html#numeric-types-int-float-complex).

## Bits, bases and representations

`0b1010`, `0o12` and `0xA` all represent `10`. `bin`, `oct` and `hex` format integers as strings; `int("1010", 2)` parses binary.

```python
droits = 0b1010
masque = 0b0010
assert droits & masque == 2
assert droits | 0b0100 == 14
assert droits ^ masque == 8
assert 3 << 1 == 6
assert 8 >> 1 == 4
```

`&`, `|`, `^` and `~` are bitwise operators; `<<` and `>>` shift bits. They are useful for masks and binary formats and differ from logical `and`, `or` and `not`.

## Strings, Unicode and encoding

`str` stores Unicode text. Matched single or double quotes delimit strings; triple quotes allow multiple lines. `\n` and `\t` represent a newline and a tab.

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

Strings are immutable; indexing returns a one-character string. Methods such as `replace`, `lower`, `startswith` and `strip` return results you must retain to reuse. Raw strings such as `r"\d+"` preserve backslashes for other syntaxes. `bytes` stores bytes: choose an encoding when converting to or from text. See [string methods](https://docs.python.org/3.13/library/stdtypes.html#text-sequence-type-str).

## Format and align text

An f-string inserts expressions. Specifications after a colon control precision and alignment. `str.format` and the older `%` formatting also occur in existing programs.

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

Formatting helps display tables and numeric results. Keep values numeric until presentation.

## Input, output and None

`print` converts arguments to text, with `sep` and `end` controlling separation and termination. `input` optionally shows a prompt and returns a string. Validate and convert it before calculating.

```python
from io import StringIO

sortie = StringIO()
print("Python", "3", sep=" / ", end="!", file=sortie)
assert sortie.getvalue() == "Python / 3!"

saisie_simulee = "24"
age = int(saisie_simulee)
assert age == 24
```

For interactive input, use a call such as `texte = input("Your age? ")` and handle conversion errors. This reference uses fixed data for repeatable tests. `None` represents no value, including the implicit result of a function without an explicit return. Test it with `is None`. See [built-in functions](https://docs.python.org/3.13/library/functions.html).

## Lists, copies, stacks and queues

A list is mutable. `append` adds one item, `extend` several, `insert` adds at a position, `pop` removes and returns an item, and `remove` removes the first matching value.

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

`sort` and `reverse` operate in place; `sort` returns `None`. `sorted` creates a list, and `reversed` gives an iterator. `copy` and `[:]` are shallow; `copy.deepcopy` recursively copies supported objects when independence is needed. A stack removes the most recent item. Use `collections.deque` with `append` and `popleft` for an efficient FIFO queue; `heapq` provides a priority queue whose smallest item comes first. See [collections](https://docs.python.org/3.13/library/collections.html#collections.deque).

## Tuples and unpacking

Tuples keep fixed positions for related values. A comma creates a single-item tuple. A nested list remains mutable.

```python
position = (3, 8)
x, y = position
assert x == 3
assert y == 8
assert isinstance((3,), tuple)

debut, *reste = (2, 4, 6)
assert reste == [4, 6]
```

`tuple(liste)` and `list(tuple_existant)` convert the outer structure. `return minimum, maximum` returns a tuple the caller can unpack. See the [tuple lesson](/en/cours/tuples-python/) for edge cases.

## Dictionaries and sets

Dictionaries map hashable keys to values and preserve insertion order. `get` supplies a default, `items` iterates over pairs, and `update` adds or replaces entries.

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

A `set` holds unique hashable items. `set()` creates an empty set, whereas `{}` creates an empty dictionary. Sets support union, intersection, difference and symmetric difference. `discard` ignores an absent item; `remove` raises `KeyError`. `frozenset` is immutable. See [data structures](https://docs.python.org/3.13/tutorial/datastructures.html).

## Sequences, indices and slices

Lists, tuples and strings share sequence operations. `len` counts items, `in` tests membership, and `[start:stop:step]` slices a sequence.

```python
valeurs = [10, 20, 30, 40, 50]
assert valeurs[1:4] == [20, 30, 40]
assert valeurs[::2] == [10, 30, 50]
assert valeurs[::-1] == [50, 40, 30, 20, 10]
assert "abc" < "abd"
```

Sequence comparisons inspect corresponding elements until they differ, provided the types support comparison. A slicing step may be negative but never zero.

## Comparisons, Booleans and conditions

Use `==`, `!=`, `<`, `<=`, `>` and `>=` for comparisons, `is` for identity and `in` for membership. `and` and `or` short-circuit and can return an operand itself.

```python
note = 14
assert 10 <= note <= 20
statut = "validé" if note >= 10 else "à reprendre"
assert statut == "validé"

nom = "" or "anonyme"
assert nom == "anonyme"
```

Empty collections, zero and `None` are false in conditions. `if`, `elif` and `else` select the first applicable branch. Use a conditional expression for a simple choice; expand complex conditions for readability.

## Loops, range and early exits

`for` visits an iterable and `while` continues while its condition is true. `range` excludes its stop. `break` exits the nearest loop, `continue` starts the next iteration, and `pass` does nothing.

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

A loop's `else` runs when the loop ends without `break`, even for an empty iterable. Ensure `while` can terminate. `:=` can bind during a test, as in `while (ligne := fichier.readline())`; use it when it improves clarity. See [compound statements](https://docs.python.org/3.13/reference/compound_stmts.html).

## Iterators, enumerate, zip and comprehensions

`iter` obtains an iterator and `next` retrieves the next item. Exhaustion raises `StopIteration` unless a default is supplied to `next`.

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

`enumerate(sequence, start=1)` adds a counter. `zip` combines iterables and normally stops at the shortest; `strict=True` rejects incompatible lengths. Comprehensions build lists, sets or dictionaries. Parenthesised generator expressions are lazy; `yield` defines a generator. See [iterator types](https://docs.python.org/3.13/library/stdtypes.html#iterator-types).

## Functions, parameters and return values

`def` defines a function. Calls bind supplied objects to parameters. Mutating a received list can affect the caller; rebinding the parameter changes only the local name.

```python
def ajouter(valeur, destination=None):
    if destination is None:
        destination = []
    destination.append(valeur)
    return destination

assert ajouter("a") == ["a"]
assert ajouter("b") == ["b"]
```

Default values are evaluated at definition time. Use a sentinel such as `None` and construct a fresh collection inside when each call needs its own. `return` ends the call and returns an object. Type annotations document expectations and support checking tools, but do not enforce types automatically at runtime. See [functions](https://docs.python.org/3.13/tutorial/controlflow.html#defining-functions).

## Variable arguments and unpacking

Arguments may be positional or named. `*args` gathers additional positional arguments into a tuple; `**kwargs` gathers named arguments into a dictionary.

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

Parameters after `*` are keyword-only; those before `/` are positional-only. Defining another function with the same name replaces that binding. For several behaviours, choose explicit parameters or a mechanism such as `functools.singledispatch`.

## Test a function and its docstring

`assert` checks an internal assumption and raises `AssertionError` if false. Optimisation can remove assertions, so validate user input with explicit conditions and exceptions.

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

`doctest` checks docstring examples. `unittest` structures larger test suites. Test normal input, a boundary and an error case. See [doctest](https://docs.python.org/3.13/library/doctest.html).

## Modules, imports and packages

A module is usually a `.py` file. `import module` retains its prefix; `from module import fonction` binds a name directly. Imported modules are cached in `sys.modules`.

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

The `__name__` guard runs an entry point only when launched directly. Regular packages use a folder with `__init__.py` and can contain subpackages. Relative imports such as `from .outils import calculer` need a package context. `sys.path` and `PYTHONPATH` concern module lookup; system `PATH` finds executables. Avoid naming a script `json.py` when importing standard `json`.

Circular imports can request objects before the other module has finished initialising. Move common dependencies into a third module. `importlib.reload` re-executes a module for some interactive uses, but existing imported references have limitations. See [modules](https://docs.python.org/3.13/tutorial/modules.html).

## Scopes, namespaces and closures

A namespace maps names to objects. Usual lookup follows local, enclosing, module-global and built-in scopes. `locals`, `globals` and `dir` inspect the environment.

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

The inner function retains its enclosing variable: a closure. `nonlocal` rebinds an enclosing name; `global` rebinds a module name. Parameters and return values often make dependencies easier to test. Functions are objects that can be stored, passed, returned and given attributes. See the [execution model](https://docs.python.org/3.13/reference/executionmodel.html).

## Lambda, map, filter and reduce

A lambda creates a function from one expression, often useful as a sorting key. Use `def` for multiple statements.

```python
from functools import reduce

produits = [("carnet", 5), ("stylo", 2)]
tries = sorted(produits, key=lambda produit: produit[1])
assert tries[0][0] == "stylo"
assert list(map(lambda valeur: valeur * 2, [2, 3])) == [4, 6]
assert list(filter(lambda valeur: valeur > 2, [1, 3, 5])) == [3, 5]
assert reduce(lambda total, valeur: total + valeur, [2, 3], 0) == 5
```

`map` and `filter` produce iterators; `reduce` combines successive values into a result. A comprehension, `sum`, `any` or `all` may express everyday operations more directly. Choose the clearest form. See [functools](https://docs.python.org/3.13/library/functools.html).

## Decorators and wraps

A decorator receives a function and supplies the object bound to its name. `@decorateur` applies that transformation when the function is defined.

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

`repeter` configures the decorator, and the nested `decorer` receives the wrapped function. `wraps` preserves its metadata and exposes the wrapping relationship. Decorators can time operations, add validation or cache results.

## Exceptions and validation

Exceptions interrupt normal execution. Targeted `except` handles expected failures. `else` runs after a successful `try`; `finally` runs on leaving the construct, including during an exception.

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

`raise` signals an exception and `raise ... from ...` preserves its cause. Inherit from `Exception` for domain errors. Catch only failures your program can handle; overly broad catching can hide defects. See [exceptions](https://docs.python.org/3.13/tutorial/errors.html).

## Files and context managers

`with` manages entry and exit from a context, closing a file on leaving its block. Mode `w` creates or replaces content, `a` appends, `r` reads, and `b` selects binary mode.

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

Context managers implement `__enter__` and `__exit__`, or use `contextlib.contextmanager`. Relative paths usually depend on the current working folder. `Path(__file__).parent` locates files relative to the script. See [pathlib](https://docs.python.org/3.13/library/pathlib.html).

## Basic scientific calculation

`math` supplies real-valued functions, `cmath` supports complex numbers, `statistics` provides descriptive statistics, and `random` gives pseudorandom choices.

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

A local seeded generator makes test scenarios reproducible. Use `secrets` for security tokens. See the [numeric modules](https://docs.python.org/3.13/library/numeric.html).

## Command lines and sys

`sys.argv` contains arguments, with the script usually at index zero. `sys.exit` ends execution with a status. Standard streams are `sys.stdin`, `sys.stdout` and `sys.stderr`. Use `argparse` for options, help and basic validation.

```python
import argparse

analyseur = argparse.ArgumentParser(description="Répéter un message")
analyseur.add_argument("--fois", type=int, default=1)
options = analyseur.parse_args(["--fois", "3"])
assert options.fois == 3
```

In a real script, `parse_args()` reads terminal arguments. For example, `python message.py --fois 3`. See [argparse](https://docs.python.org/3.13/library/argparse.html).

## Logging

Common levels are `DEBUG`, `INFO`, `WARNING`, `ERROR` and `CRITICAL`. A logger emits events, a handler chooses their destination, and a formatter controls presentation.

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

`basicConfig` suits simple initial setup. `dictConfig` and `fileConfig` centralise configuration. Handler levels and filters route messages. `RotatingFileHandler` limits file size; `SMTPHandler` can send alerts in a configured operational environment. See the [logging guide](https://docs.python.org/3.13/howto/logging.html).

## INI configuration with configparser

INI files organise settings in sections. `ConfigParser` reads text values and supports conversions such as `getint` and `getboolean`.

```python
import configparser

configuration = configparser.ConfigParser()
configuration.read_string("[application]\nnom = Atelier\nlimite = 12\nactif = yes\n")
assert configuration["application"]["nom"] == "Atelier"
assert configuration.getint("application", "limite") == 12
assert configuration.getboolean("application", "actif")
```

`read` loads a file; sections and defaults share settings. Interpolation can refer to other values. Validate required settings at startup and keep secrets outside examples and source control. See [configparser](https://docs.python.org/3.13/library/configparser.html).

## Dates, times and durations

`date` stores a date, `datetime` a date and time, and `timedelta` a duration. Timezone-aware values are useful when exchanging times between systems.

```python
from datetime import date, datetime, timedelta, timezone

debut = date(2026, 12, 9)
assert debut + timedelta(days=3) == date(2026, 12, 12)
instant = datetime(2026, 12, 9, 16, 0, tzinfo=timezone.utc)
texte = instant.isoformat()
assert datetime.fromisoformat(texte) == instant
assert debut.strftime("%Y-%m-%d") == "2026-12-09"
```

`strptime` parses a known format; `strftime` formats text. `zoneinfo` provides IANA timezone rules, including daylight-saving changes. See [datetime](https://docs.python.org/3.13/library/datetime.html).

## JSON and Python serialisation

JSON exchanges structured data across languages. `dumps` creates a string and `loads` parses one; `dump` and `load` work with files.

```python
import json

profil = {"prenom": "Zoé", "lecons": ["listes", "tuples"], "actif": True}
texte = json.dumps(profil, ensure_ascii=False)
assert "Zoé" in texte
assert json.loads(texte) == profil
```

JSON object keys are strings. Dates and custom objects need explicit representations. Limit the size of external data you parse. `pickle` stores Python objects in binary form but can execute code when loading; only load data with controlled, verified provenance. Explicit data formats usually simplify interoperability. See [json](https://docs.python.org/3.13/library/json.html) and [pickle](https://docs.python.org/3.13/library/pickle.html).

## Construct an email message

The `email` package represents a message and its headers; `smtplib` communicates with SMTP servers. Construct and inspect a message locally first.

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

Actual sending needs a server, port, suitable encrypted transport and provider authentication. `add_attachment` adds an attachment. This example prepares only an in-memory message. See [email examples](https://docs.python.org/3.13/library/email.examples.html).

## Interruptions and signals

`signal` connects certain system events to handlers. Keyboard `SIGINT` generally becomes `KeyboardInterrupt`. Available signals and behaviour depend on the operating system.

```python
import signal

gestionnaire = signal.getsignal(signal.SIGINT)
assert gestionnaire is not None
```

A long-running program can catch `KeyboardInterrupt` at its entry point to finish cleanly. Python signal handlers run in the main thread. `signal.signal` must respect platform and application constraints. See [signal](https://docs.python.org/3.13/library/signal.html), including its Windows limitations.

## A mini-project connecting the concepts

The [grades-and-JSON mini-project](/en/tutoriels/mini-projet-notes-json-python/) provides a complete tested program. Store learners in a list of dictionaries, validate grades from `0` to `20`, calculate the mean, display learners reaching `10`, then save JSON.

Begin with three fixed records. Test an empty list, an invalid grade and duplicate names. Add a command-line output option and a log recording the number of processed rows. Revisit the [lessons](/en/cours/), [tuples](/en/cours/tuples-python/), [patterns](/en/exercices/motifs-python/) and [classes](/en/tutoriels/classes-objets-python/).
