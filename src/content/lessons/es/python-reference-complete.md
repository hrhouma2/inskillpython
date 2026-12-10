---
title: "Python 3: referencia práctica completa"
description: "Referencia de Python 3 en español: sintaxis, tipos, colecciones, bucles, funciones, módulos, decoradores, excepciones y biblioteca estándar con ejemplos probados."
category: guides
label: "Guía · Referencia Python 3"
minutes: 65
order: 20
published: 2026-12-09
updated: 2026-12-09
related: [tuples-python, motifs-python]
locale: es
translationKey: python-reference-complete
---
Lee por orden o salta a un tema mediante el índice. Cada bloque Python es independiente y puede copiarse en un archivo `.py`. El [curso Python Basics de NTU de Chua Hock-Chuan](https://www3.ntu.edu.sg/home/ehchua/programming/webprogramming/Python1_Basics.html) orientó la cobertura; las explicaciones y ejemplos se redactaron para InSkill Python.

## Ejecutar Python y organizar el trabajo

El intérprete ejecuta instrucciones. El modo interactivo prueba expresiones; un archivo `.py` conserva programas. Normalmente usa `py archivo.py` en Windows o `python3 archivo.py` en macOS o Linux. Comprueba la versión con `--version`.

Dedica una carpeta a cada proyecto. `python -m venv .venv` crea un entorno con ese intérprete; usa su Python para scripts y `python -m pip` para paquetes. El ejecutable está en `.venv\Scripts` en Windows y `.venv/bin` en otros sistemas. Consulta [instalación](/es/cours/installer-python/) y [venv](https://docs.python.org/es/3.13/library/venv.html).

## Sintaxis, comentarios e indentación

Una instrucción suele ocupar una línea; los paréntesis permiten varias. `#` inicia un comentario hasta el final. Una docstring es una cadena al comienzo de un módulo, clase o función para documentarlo. Los bloques siguen a dos puntos: usa cuatro espacios por nivel.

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

Variables y funciones suelen usar `snake_case`, clases `PascalCase` y constantes mayúsculas. Consulta [PEP 8](https://peps.python.org/pep-0008/) y [PEP 257](https://peps.python.org/pep-0257/).

## Nombres, asignación y tipado dinámico

La asignación relaciona un nombre con un objeto. El tipo pertenece al objeto, así que un nombre puede señalar primero un entero y luego una cadena. `type` identifica el tipo exacto e `isinstance` incluye subtipos.

```python
valeur = 18
assert isinstance(valeur, int)
valeur = "dix-huit"
assert isinstance(valeur, str)

largeur, hauteur = 4, 7
largeur, hauteur = hauteur, largeur
assert (largeur, hauteur) == (7, 4)
```

Los nombres distinguen mayúsculas, no empiezan por dígitos ni usan palabras reservadas. `del nom` elimina una asociación, no otras referencias al objeto. `a = b = []` comparte una lista; crea dos listas si deben ser independientes.

## Números y operadores

`int` representa enteros, `float` coma flotante y `complex` números complejos con `j`. Los operadores son `+`, `-`, `*`, `/`, `//`, `%` y `**`.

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

`//` redondea hacia menos infinito: `-7 // 3` es `-3`. `+=` reasigna el resultado; incrementa con `compteur += 1`. `int(3.9)` da `3`. Algunos decimales flotantes son aproximados: usa `math.isclose` para comparaciones calculadas adecuadas y `Decimal` si necesitas decimales exactos. Consulta [tipos numéricos](https://docs.python.org/es/3.13/library/stdtypes.html#numeric-types-int-float-complex).

## Bits, bases y representaciones

`0b1010`, `0o12` y `0xA` representan `10`. `bin`, `oct` y `hex` generan cadenas; `int("1010", 2)` interpreta binario.

```python
droits = 0b1010
masque = 0b0010
assert droits & masque == 2
assert droits | 0b0100 == 14
assert droits ^ masque == 8
assert 3 << 1 == 6
assert 8 >> 1 == 4
```

`&`, `|`, `^` y `~` operan por bits; `<<` y `>>` desplazan bits. Sirven para máscaras y formatos binarios, y son distintos de `and`, `or` y `not`.

## Cadenas, Unicode y codificación

`str` almacena texto Unicode. Se usan comillas simples o dobles emparejadas; las triples permiten varias líneas. `\n` es salto de línea y `\t` tabulación.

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

Las cadenas son inmutables. Un índice devuelve una cadena de un carácter. Conserva los resultados de `replace`, `lower`, `startswith` y `strip` para reutilizarlos. Las cadenas raw, como `r"\d+"`, preservan barras inversas. `bytes` almacena bytes: indica la codificación al convertir. Consulta [str](https://docs.python.org/es/3.13/library/stdtypes.html#text-sequence-type-str).

## Formatear y alinear texto

Las f-strings insertan expresiones. Después de dos puntos se controla precisión o alineación. También existen `str.format` y el formato antiguo con `%`.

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

Formatea al presentar tablas y resultados; conserva los valores numéricos mientras calculas.

## Entrada, salida y None

`print` convierte argumentos en texto; `sep` y `end` controlan separadores y terminación. `input` muestra una invitación opcional y devuelve una cadena: valida antes de convertir.

```python
from io import StringIO

sortie = StringIO()
print("Python", "3", sep=" / ", end="!", file=sortie)
assert sortie.getvalue() == "Python / 3!"

saisie_simulee = "24"
age = int(saisie_simulee)
assert age == 24
```

En un programa interactivo usa, por ejemplo, `texte = input("Edad: ")` y trata los errores de conversión. Esta guía usa datos fijos para pruebas reproducibles. `None` representa ausencia y es el resultado implícito de una función sin retorno explícito. Compruébalo con `is None`. Consulta [funciones incorporadas](https://docs.python.org/es/3.13/library/functions.html).

## Listas, copias, pilas y colas

Las listas son modificables. `append` añade uno, `extend` varios, `insert` inserta, `pop` elimina y devuelve, y `remove` elimina la primera coincidencia.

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

`sort` y `reverse` modifican in situ; `sort` devuelve `None`. `sorted` crea una lista y `reversed` un iterador. `copy` y `[:]` son superficiales; `copy.deepcopy` copia recursivamente objetos compatibles. Una pila retira el último añadido. Para una cola eficiente usa `collections.deque` con `append` y `popleft`; `heapq` organiza prioridades con el menor primero. Consulta [collections](https://docs.python.org/es/3.13/library/collections.html#collections.deque).

## Tuplas y desempaquetado

Las tuplas agrupan posiciones fijas. La coma crea la tupla de un elemento. Una lista anidada sigue siendo modificable.

```python
position = (3, 8)
x, y = position
assert x == 3
assert y == 8
assert isinstance((3,), tuple)

debut, *reste = (2, 4, 6)
assert reste == [4, 6]
```

`tuple(liste)` y `list(tuple_existant)` convierten la estructura externa. `return minimum, maximum` devuelve una tupla desempaquetable. Consulta [las tuplas](/es/cours/tuples-python/).

## Diccionarios y conjuntos

Los diccionarios relacionan claves hashables y valores, conservando el orden de inserción. `get` ofrece un valor predeterminado, `items` pares y `update` añade o reemplaza.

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

`set` mantiene elementos únicos y hashables. Usa `set()` para el conjunto vacío; `{}` es un diccionario. Hay unión, intersección, diferencia y diferencia simétrica. `discard` ignora ausencias; `remove` genera `KeyError`. `frozenset` es inmutable. Consulta [estructuras de datos](https://docs.python.org/es/3.13/tutorial/datastructures.html).

## Secuencias, índices y cortes

Listas, tuplas y cadenas comparten `len`, `in` y cortes `[inicio:fin:paso]`.

```python
valeurs = [10, 20, 30, 40, 50]
assert valeurs[1:4] == [20, 30, 40]
assert valeurs[::2] == [10, 30, 50]
assert valeurs[::-1] == [50, 40, 30, 20, 10]
assert "abc" < "abd"
```

La comparación examina elementos en orden hasta encontrar una diferencia, si los tipos admiten la operación. El paso de un corte puede ser negativo, pero nunca cero.

## Comparaciones, booleanos y condiciones

Usa `==`, `!=`, `<`, `<=`, `>` y `>=` para comparar; `is` para identidad e `in` para pertenencia. `and` y `or` cortocircuitan y pueden devolver un operando.

```python
note = 14
assert 10 <= note <= 20
statut = "validé" if note >= 10 else "à reprendre"
assert statut == "validé"

nom = "" or "anonyme"
assert nom == "anonyme"
```

Colecciones vacías, cero y `None` son falsos. `if`, `elif` y `else` eligen la primera rama aplicable. Las expresiones condicionales sirven para elecciones simples; desarrolla las condiciones complejas para facilitar la lectura.

## Bucles, range y salidas anticipadas

`for` recorre iterables y `while` continúa mientras la condición sea verdadera. `range` excluye el final. `break` sale, `continue` pasa a la vuelta siguiente y `pass` no hace nada.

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

El `else` del bucle se ejecuta al terminar sin `break`, incluso con un iterable vacío. Asegura que `while` pueda finalizar. `:=` asigna durante una prueba, como `while (ligne := fichier.readline())`; úsalo si aclara el código. Consulta [instrucciones compuestas](https://docs.python.org/es/3.13/reference/compound_stmts.html).

## Iteradores, enumerate, zip y comprensiones

`iter` obtiene el iterador y `next` el siguiente elemento. Al agotarse produce `StopIteration`, salvo si proporcionas un valor predeterminado.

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

`enumerate(sequence, start=1)` añade contador. `zip` combina iterables hasta el más corto; `strict=True` rechaza longitudes incompatibles. Las comprensiones crean listas, conjuntos o diccionarios. Una expresión generadora entre paréntesis es perezosa; `yield` define generadores. Consulta [iteradores](https://docs.python.org/es/3.13/library/stdtypes.html#iterator-types).

## Funciones, parámetros y retornos

`def` define funciones. Los parámetros se asocian a los objetos proporcionados. Modificar una lista recibida puede afectar al llamante; reasignar el parámetro solo cambia el nombre local.

```python
def ajouter(valeur, destination=None):
    if destination is None:
        destination = []
    destination.append(valeur)
    return destination

assert ajouter("a") == ["a"]
assert ajouter("b") == ["b"]
```

Los valores predeterminados se evalúan al definir. Usa `None` y crea la colección dentro si cada llamada necesita una nueva. `return` termina y devuelve un objeto. Las anotaciones documentan tipos y ayudan a herramientas, pero no los imponen automáticamente al ejecutar. Consulta [funciones](https://docs.python.org/es/3.13/tutorial/controlflow.html#defining-functions).

## Argumentos variables y desempaquetado

Puedes pasar argumentos por posición o nombre. `*args` reúne posicionales extra en una tupla y `**kwargs` nombrados extra en un diccionario.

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

Después de `*` los parámetros son solo nombrados; antes de `/`, solo posicionales. Otra definición con el mismo nombre reemplaza la asociación anterior. Para varios comportamientos elige parámetros explícitos o `functools.singledispatch`.

## Probar una función y su docstring

`assert` comprueba hipótesis internas y produce `AssertionError` si fallan. La optimización puede quitarlo; valida entradas mediante condiciones y excepciones explícitas.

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

`doctest` verifica ejemplos de docstrings. `unittest` organiza conjuntos mayores de pruebas. Incluye entrada normal, un límite y un error. Consulta [doctest](https://docs.python.org/es/3.13/library/doctest.html).

## Módulos, importaciones y paquetes

Un módulo suele ser un `.py`. `import module` conserva un prefijo y `from module import fonction` asocia el nombre directamente. Los módulos se almacenan en `sys.modules`.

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

La guarda `__name__` ejecuta el punto de entrada al iniciar el archivo directamente. Los paquetes habituales incluyen `__init__.py`, subpaquetes e importaciones relativas dentro de su contexto. `sys.path` y `PYTHONPATH` buscan módulos; `PATH` busca ejecutables. Evita llamar `json.py` a un archivo que importa el módulo estándar.

Las importaciones circulares pueden pedir objetos aún no inicializados: mueve lo común a un tercer módulo. `importlib.reload` vuelve a ejecutar, pero tiene límites con las referencias ya importadas. Consulta [módulos](https://docs.python.org/es/3.13/tutorial/modules.html).

## Ámbitos, espacios de nombres y closures

Los espacios de nombres relacionan nombres y objetos. La búsqueda habitual sigue ámbito local, envolvente, global del módulo y nombres incorporados. `locals`, `globals` y `dir` permiten inspeccionar.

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

La función interna conserva acceso a la variable exterior: es una closure. `nonlocal` reasigna en el ámbito envolvente y `global` en el módulo. Parámetros y retornos suelen facilitar las pruebas. Las funciones son objetos que pueden guardarse, pasarse y devolverse. Consulta el [modelo de ejecución](https://docs.python.org/es/3.13/reference/executionmodel.html).

## Lambda, map, filter y reduce

Una lambda crea una función de una expresión, útil como clave de ordenación. Para varias instrucciones usa `def`.

```python
from functools import reduce

produits = [("carnet", 5), ("stylo", 2)]
tries = sorted(produits, key=lambda produit: produit[1])
assert tries[0][0] == "stylo"
assert list(map(lambda valeur: valeur * 2, [2, 3])) == [4, 6]
assert list(filter(lambda valeur: valeur > 2, [1, 3, 5])) == [3, 5]
assert reduce(lambda total, valeur: total + valeur, [2, 3], 0) == 5
```

`map` y `filter` devuelven iteradores; `reduce` combina valores sucesivos. Una comprensión, `sum`, `any` o `all` puede expresar mejor operaciones comunes. Elige claridad. Consulta [functools](https://docs.python.org/es/3.13/library/functools.html).

## Decoradores y wraps

Un decorador recibe una función y devuelve el objeto que quedará asociado a su nombre. `@decorateur` lo aplica al definir.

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

`repeter` configura el decorador y `decorer` recibe la función. `wraps` conserva metadatos y permite examinar la función original. Los decoradores pueden medir tiempos, validar o guardar resultados en caché.

## Excepciones y validación

Una excepción interrumpe el flujo normal. `except` específico trata fallos previstos; `else` sigue a un `try` exitoso y `finally` se ejecuta al salir, incluso por excepción.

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

`raise` señala errores y `raise ... from ...` conserva causas. Hereda de `Exception` para errores del dominio. Captura solo lo que puedas gestionar: una captura amplia puede ocultar defectos. Consulta [excepciones](https://docs.python.org/es/3.13/tutorial/errors.html).

## Archivos y gestores de contexto

`with` organiza la entrada y salida del contexto y cierra el archivo al salir. `w` crea o reemplaza, `a` añade, `r` lee y `b` selecciona binario.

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

Los gestores implementan `__enter__` y `__exit__`, o usan `contextlib.contextmanager`. Las rutas relativas suelen partir de la carpeta actual. `Path(__file__).parent` localiza datos junto al script. Consulta [pathlib](https://docs.python.org/es/3.13/library/pathlib.html).

## Cálculo científico básico

`math` ofrece funciones reales, `cmath` complejas, `statistics` estadísticas descriptivas y `random` elecciones pseudoaleatorias.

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

Un generador local con semilla hace reproducibles los escenarios de prueba. Para tokens de seguridad utiliza `secrets`. Consulta los [módulos numéricos](https://docs.python.org/es/3.13/library/numeric.html).

## Línea de comandos y sys

`sys.argv` contiene argumentos y normalmente el script en la posición cero. `sys.exit` termina con un estado. Los flujos son `sys.stdin`, `sys.stdout` y `sys.stderr`. `argparse` aporta opciones, ayuda y validación básica.

```python
import argparse

analyseur = argparse.ArgumentParser(description="Répéter un message")
analyseur.add_argument("--fois", type=int, default=1)
options = analyseur.parse_args(["--fois", "3"])
assert options.fois == 3
```

En un script real, `parse_args()` lee la terminal. Por ejemplo: `python message.py --fois 3`. Consulta [argparse](https://docs.python.org/es/3.13/library/argparse.html).

## Registros con logging

Los niveles habituales son `DEBUG`, `INFO`, `WARNING`, `ERROR` y `CRITICAL`. El logger emite eventos, el handler elige destino y el formatter su presentación.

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

`basicConfig` sirve para empezar; `dictConfig` y `fileConfig` centralizan configuraciones. Filtros y niveles dirigen mensajes. `RotatingFileHandler` limita tamaño y `SMTPHandler` permite alertas con la configuración correspondiente. Consulta la [guía logging](https://docs.python.org/es/3.13/howto/logging.html).

## Configuración INI con configparser

INI organiza ajustes por secciones. `ConfigParser` lee texto y ofrece `getint` y `getboolean`.

```python
import configparser

configuration = configparser.ConfigParser()
configuration.read_string("[application]\nnom = Atelier\nlimite = 12\nactif = yes\n")
assert configuration["application"]["nom"] == "Atelier"
assert configuration.getint("application", "limite") == 12
assert configuration.getboolean("application", "actif")
```

`read` carga archivos; secciones y valores predeterminados comparten ajustes. La interpolación referencia otros valores. Valida lo necesario al iniciar y guarda secretos fuera de ejemplos y repositorios. Consulta [configparser](https://docs.python.org/es/3.13/library/configparser.html).

## Fechas, horas y duraciones

`date` representa una fecha, `datetime` fecha y hora, y `timedelta` una duración. Las zonas horarias son necesarias para intercambiar instantes entre sistemas.

```python
from datetime import date, datetime, timedelta, timezone

debut = date(2026, 12, 9)
assert debut + timedelta(days=3) == date(2026, 12, 12)
instant = datetime(2026, 12, 9, 16, 0, tzinfo=timezone.utc)
texte = instant.isoformat()
assert datetime.fromisoformat(texte) == instant
assert debut.strftime("%Y-%m-%d") == "2026-12-09"
```

`strptime` analiza formatos conocidos y `strftime` los produce. `zoneinfo` incorpora reglas IANA, incluidos cambios de horario. Consulta [datetime](https://docs.python.org/es/3.13/library/datetime.html).

## JSON y serialización Python

JSON intercambia datos estructurados. `dumps` crea una cadena y `loads` la interpreta; `dump` y `load` trabajan con archivos.

```python
import json

profil = {"prenom": "Zoé", "lecons": ["listes", "tuples"], "actif": True}
texte = json.dumps(profil, ensure_ascii=False)
assert "Zoé" in texte
assert json.loads(texte) == profil
```

Las claves JSON son texto; fechas y objetos propios necesitan una representación explícita. Limita el tamaño de entradas externas. `pickle` guarda objetos Python en binario, pero cargarlo puede ejecutar código: utiliza solo datos de procedencia controlada y verificada. Consulta [json](https://docs.python.org/es/3.13/library/json.html) y [pickle](https://docs.python.org/es/3.13/library/pickle.html).

## Construir un correo electrónico

`email` representa contenido y encabezados; `smtplib` comunica con SMTP. Primero construye e inspecciona localmente.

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

Enviar requiere servidor, puerto, transporte cifrado y autenticación del proveedor. `add_attachment` añade adjuntos. Este ejemplo solo prepara un mensaje en memoria. Consulta [los ejemplos de email](https://docs.python.org/es/3.13/library/email.examples.html).

## Interrupciones y señales

`signal` relaciona eventos del sistema con manejadores. `SIGINT` suele convertirse en `KeyboardInterrupt`. Las señales disponibles dependen del sistema.

```python
import signal

gestionnaire = signal.getsignal(signal.SIGINT)
assert gestionnaire is not None
```

Puedes capturar `KeyboardInterrupt` en la entrada del programa para terminar ordenadamente. Los manejadores Python se ejecutan en el hilo principal y `signal.signal` debe respetar las restricciones de la plataforma. Consulta [signal](https://docs.python.org/es/3.13/library/signal.html).

## Un miniproyecto para unirlo todo

El [proyecto de notas y JSON](/es/tutoriels/mini-projet-notes-json-python/) proporciona un programa completo y probado. Guarda personas en una lista de diccionarios, valida notas de `0` a `20`, calcula la media, muestra quienes llegan a `10` y guarda JSON.

Empieza con tres registros. Prueba lista vacía, nota inválida y nombres iguales. Añade una opción para elegir la salida y un registro de filas procesadas. Repasa [lecciones](/es/cours/), [tuplas](/es/cours/tuples-python/), [patrones](/es/exercices/motifs-python/) y [clases](/es/tutoriels/classes-objets-python/).
