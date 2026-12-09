---
title: "Python 3 — guia completo de referência em português"
description: "Guia de Python 3 em português do Brasil. Sintaxe, tipos, coleções, funções, módulos, decoradores, exceções e biblioteca padrão com exemplos testados."
category: guides
label: "Guia · Referência de Python 3"
minutes: 65
order: 20
published: 2026-12-09
updated: 2026-12-09
related: [tuples-python, motifs-python]
locale: pt-BR
translationKey: python-reference-complete
---
Este guia reúne os conceitos da linguagem e as ferramentas para escrever um programa Python independente. Leia na ordem ou use o índice para encontrar um assunto. Cada bloco Python é independente e pode ser copiado para um arquivo `.py`.

O [programa Python Basics da NTU, de Chua Hock-Chuan](https://www3.ntu.edu.sg/home/ehchua/programming/webprogramming/Python1_Basics.html), serviu de referência para a cobertura dos temas. As explicações, situações e exemplos foram preparados para o InSkill Python. As APIs apresentadas correspondem ao Python 3. Os identificadores e textos dos programas são mantidos entre os idiomas para permitir comparação.

## Executar Python e organizar o trabalho

O interpretador lê o programa e executa suas instruções. O modo interativo permite experimentar uma expressão imediatamente. Um arquivo `.py` guarda um programa que você pode executar novamente. No terminal, geralmente use `py arquivo.py` no Windows ou `python3 arquivo.py` no macOS e Linux.

Crie uma pasta por projeto. Um ambiente virtual isola suas dependências. `python -m venv .venv` cria o ambiente com o interpretador chamado por `python`. Depois use o interpretador de `.venv` para executar os scripts e `python -m pip` para administrar seus pacotes. No Windows, o interpretador fica em `.venv\Scripts`. No macOS e Linux, em `.venv/bin`.

Confira a versão com `--version`. A [aula de instalação](/pt-br/cours/installer-python/) detalha o primeiro uso. A [documentação de venv](https://docs.python.org/pt-br/3.13/library/venv.html) explica ativação e caminhos em cada sistema.

## Sintaxe, comentários e indentação

Uma instrução geralmente ocupa uma linha. Parênteses permitem distribuir uma expressão em várias linhas. `#` inicia um comentário que vai até o final da linha. Uma docstring é uma string no início de um módulo, classe ou função para documentar esse objeto.

Os blocos vêm depois de uma linha terminada em dois-pontos. Use quatro espaços por nível e mantenha alinhadas as instruções do mesmo bloco.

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

Variáveis e funções costumam usar `snake_case`. Classes usam `PascalCase`. Constantes de convenção são escritas em maiúsculas, como `TAILLE_MAXIMALE`. Esses padrões ajudam na leitura. A [PEP 8](https://peps.python.org/pep-0008/) trata do estilo e a [PEP 257](https://peps.python.org/pep-0257/), das docstrings.

## Nomes, atribuição e tipagem dinâmica

Uma atribuição associa um nome a um objeto. O tipo pertence ao objeto. Assim, o mesmo nome pode representar primeiro um inteiro e depois uma string. `type` revela o tipo exato, enquanto `isinstance` verifica um tipo ou seus subtipos.

```python
valeur = 18
assert isinstance(valeur, int)
valeur = "dix-huit"
assert isinstance(valeur, str)

largeur, hauteur = 4, 7
largeur, hauteur = hauteur, largeur
assert (largeur, hauteur) == (7, 4)
```

Um identificador pode conter letras, números e `_`, mas não começa com número. Maiúsculas importam. Palavras-chave como `for` e `return` são reservadas. `del nome` remove uma associação no espaço de nomes atual. Objetos ainda referenciados em outros lugares continuam acessíveis.

`a = b = []` associa dois nomes à mesma lista. Crie listas separadas se elas precisarem evoluir de forma independente.

## Números e operadores

`int` representa inteiros, `float` representa números de ponto flutuante e `complex` representa complexos, com `j` na parte imaginária. Os operadores aritméticos são `+`, `-`, `*`, `/`, `//`, `%` e `**`.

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

`//` arredonda o quociente para menos infinito. Por isso, `-7 // 3` vale `-3`. Operadores compostos, como `+=`, reatribuem o resultado. Para incrementar, use `compteur += 1`.

`int`, `float` e `str` convertem valores compatíveis. `int(3.9)` produz `3`. Pontos flutuantes representam algumas frações decimais de forma aproximada. Use `math.isclose` para comparar resultados calculados e `Decimal` quando o modelo exigir decimais exatos. Veja as regras na [documentação de tipos numéricos](https://docs.python.org/pt-br/3.13/library/stdtypes.html#numeric-types-int-float-complex).

## Bits, bases numéricas e representações

Os literais `0b1010`, `0o12` e `0xA` representam o inteiro `10`. `bin`, `oct` e `hex` produzem strings nessas bases. `int("1010", 2)` faz a conversão inversa.

```python
droits = 0b1010
masque = 0b0010
assert droits & masque == 2
assert droits | 0b0100 == 14
assert droits ^ masque == 8
assert 3 << 1 == 6
assert 8 >> 1 == 4
```

`&`, `|` e `^` fazem operações bit a bit. `~` inverte bits segundo o modelo dos inteiros Python. `<<` e `>>` deslocam bits. Essas operações aparecem em máscaras de opções e formatos binários. Elas são diferentes dos operadores lógicos `and`, `or` e `not`.

## Strings, Unicode e codificação

Uma `str` contém texto Unicode. Aspas simples e duplas são intercambiáveis quando corretamente fechadas. Aspas triplas permitem várias linhas. As sequências `\n` e `\t` representam quebra de linha e tabulação.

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

Strings são imutáveis. A indexação retorna uma string com um caractere. Métodos como `replace`, `lower`, `startswith` e `strip` produzem resultados que você precisa guardar se quiser reutilizar. Uma string bruta, como `r"\d+"`, preserva barras invertidas úteis em certas sintaxes.

`bytes` contém bytes. Informe a codificação ao converter texto em bytes ou fazer o caminho inverso. A [documentação de strings](https://docs.python.org/pt-br/3.13/library/stdtypes.html#text-sequence-type-str) apresenta os métodos.

## Formatar e alinhar texto

Uma f-string insere expressões em uma string. As especificações depois dos dois-pontos controlam precisão, alinhamento e outros detalhes. `str.format` e o operador antigo `%` ainda aparecem em alguns programas.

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

Os formatos facilitam tabelas de texto e resultados numéricos. Mantenha os dados no tipo usado para calcular até o momento da exibição.

## Entrada, saída e valor None

`print` converte seus argumentos em texto. `sep` define o separador e `end` define o final. `input` pode mostrar uma solicitação e sempre retorna uma string. Valide antes de converter.

```python
from io import StringIO

sortie = StringIO()
print("Python", "3", sep=" / ", end="!", file=sortie)
assert sortie.getvalue() == "Python / 3!"

saisie_simulee = "24"
age = int(saisie_simulee)
assert age == 24
```

Para uma entrada interativa, use `texte = input("Votre âge ? ")` e trate a possibilidade de `ValueError` na conversão. Os exemplos deste guia usam valores definidos para permitir verificação automática.

`None` representa a ausência de valor. Uma função que chega ao final sem `return` explícito retorna `None`. Teste com `is None`. A [documentação de funções embutidas](https://docs.python.org/pt-br/3.13/library/functions.html) explica entradas e saídas.

## Listas, cópias, pilhas e filas

Uma lista é uma sequência mutável. `append` acrescenta um elemento, `extend` acrescenta vários, `insert` insere em uma posição, `pop` remove e retorna um elemento e `remove` retira a primeira ocorrência de um valor.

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

`sort` ordena a própria lista e retorna `None`. `sorted` cria uma nova lista. `reverse` inverte no lugar, enquanto `reversed` fornece um iterador. Uma cópia com `copy` ou `[:]` é rasa. `copy.deepcopy` copia recursivamente os objetos compatíveis quando essa independência é necessária.

Uma pilha retira o último elemento adicionado. Para uma fila que retire o primeiro com eficiência, use `collections.deque` com `append` e `popleft`. Para uma fila de prioridade, `heapq.heappush` e `heapq.heappop` mantêm um heap cujo menor elemento sai primeiro. A [documentação de collections](https://docs.python.org/pt-br/3.13/library/collections.html#collections.deque) apresenta as estruturas especializadas.

## Tuplas e desempacotamento

Uma tupla mantém uma sequência de posições fixas. Ela serve para valores relacionados, como `(largeur, hauteur)`. A vírgula cria uma tupla de um elemento. Uma tupla com uma lista pode manter uma lista cujo conteúdo muda.

```python
position = (3, 8)
x, y = position
assert x == 3
assert y == 8
assert isinstance((3,), tuple)

debut, *reste = (2, 4, 6)
assert reste == [4, 6]
```

`tuple(liste)` e `list(tuple_existant)` convertem a estrutura. `return minimum, maximum` retorna uma tupla que pode ser desempacotada por quem chamou a função. Veja casos específicos na [aula completa de tuplas](/pt-br/cours/tuples-python/).

## Dicionários e conjuntos

Um dicionário associa chaves hashable a valores e preserva a ordem de inserção. `get` oferece um padrão para uma chave ausente, `items` percorre pares e `update` acrescenta ou substitui associações.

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

Um `set` guarda elementos únicos e hashable. Use `set()` para um conjunto vazio. `{}` cria um dicionário vazio. As operações comuns são união, interseção, diferença e diferença simétrica. `add` adiciona, `discard` remove sem erro de ausência e `remove` sinaliza ausência com `KeyError`. `frozenset` oferece um conjunto imutável. A [documentação de estruturas de dados](https://docs.python.org/pt-br/3.13/tutorial/datastructures.html) desenvolve esses assuntos.

## Sequências, índices e fatias

Listas, tuplas e strings compartilham operações de sequência. `len` conta elementos, `in` procura um valor e `[inicio:fim:passo]` extrai uma fatia.

```python
valeurs = [10, 20, 30, 40, 50]
assert valeurs[1:4] == [20, 30, 40]
assert valeurs[::2] == [10, 30, 50]
assert valeurs[::-1] == [50, 40, 30, 20, 10]
assert "abc" < "abd"
```

Uma comparação de sequências examina os elementos em ordem até encontrar uma diferença. Os tipos precisam oferecer suporte à operação. O passo pode ser negativo, mas não pode ser zero.

## Comparações, booleanos e condições

Comparações usam `==`, `!=`, `<`, `<=`, `>` e `>=`. `is` testa a identidade de um objeto e `in` testa pertencimento. `and` e `or` usam avaliação de curto-circuito e podem retornar um dos próprios argumentos.

```python
note = 14
assert 10 <= note <= 20
statut = "validé" if note >= 10 else "à reprendre"
assert statut == "validé"

nom = "" or "anonyme"
assert nom == "anonyme"
```

Coleções vazias, zeros e `None` são falsos em uma condição. `if`, `elif` e `else` escolhem o primeiro bloco aplicável. Uma expressão condicional atende a uma escolha simples. Distribua condições longas em várias linhas para manter a leitura clara.

## Laços, range e interrupção antecipada

`for` percorre um iterável. `while` continua enquanto a condição for verdadeira. `range` oferece uma progressão de inteiros sem incluir o final. `break` sai do laço, `continue` passa à próxima volta e `pass` é uma instrução vazia.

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

O `else` de um laço é executado quando ele termina sem `break`, inclusive com um iterável vazio. Confira se `while` consegue chegar a uma condição de parada. A expressão de atribuição `:=` pode associar um valor durante um teste, como em `while (linha := arquivo.readline())`. Use essa forma quando ela melhorar a leitura. A [referência de instruções compostas](https://docs.python.org/pt-br/3.13/reference/compound_stmts.html) detalha essas construções.

## Iteradores, enumerate, zip e compreensões

Um iterador fornece elementos aos poucos. `iter` cria o iterador e `next` obtém o próximo valor. O esgotamento causa `StopIteration`, a menos que você forneça um padrão a `next`.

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

`enumerate(sequence, start=1)` acrescenta um contador. `zip` associa iteráveis e, por padrão, para no mais curto. `strict=True` sinaliza comprimentos incompatíveis. Uma compreensão pode criar lista, conjunto ou dicionário. Parênteses criam uma expressão geradora avaliada aos poucos. `yield` permite escrever seu próprio gerador. A [documentação de iteradores](https://docs.python.org/pt-br/3.13/library/stdtypes.html#iterator-types) explica o protocolo.

## Funções, parâmetros e retornos

`def` define uma função. A chamada associa os objetos fornecidos aos parâmetros. Modificar uma lista recebida pode ser visível para quem chamou a função. Reatribuir o nome do parâmetro muda apenas essa associação local.

```python
def ajouter(valeur, destination=None):
    if destination is None:
        destination = []
    destination.append(valeur)
    return destination

assert ajouter("a") == ["a"]
assert ajouter("b") == ["b"]
```

Os valores padrão são avaliados na definição. Use um valor como `None` e crie a coleção dentro do corpo quando cada chamada precisar de uma coleção nova.

`return` termina a chamada e devolve um objeto. Uma anotação como `def dobrar(x: int) -> int` documenta os tipos esperados. Um verificador pode usá-la, mas ela não impõe tipos automaticamente durante a execução. A [documentação de funções](https://docs.python.org/pt-br/3.13/tutorial/controlflow.html#defining-functions) cobre as formas de chamada.

## Argumentos variáveis e desempacotamento

Argumentos podem ser fornecidos por posição ou por nome. `*args` reúne argumentos posicionais extras em uma tupla e `**kwargs` reúne argumentos nomeados extras em um dicionário.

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

Na assinatura, os parâmetros depois de `*` são exclusivamente nomeados. Os que vêm antes de `/` são exclusivamente posicionais. Esses marcadores tornam as chamadas previsíveis. Uma nova definição com o mesmo nome substitui a associação anterior. Para vários comportamentos, use parâmetros apropriados ou um mecanismo explícito como `functools.singledispatch`.

## Testar funções e docstrings

`assert` verifica uma hipótese interna e causa `AssertionError` quando ela é falsa. Asserções podem ser removidas com a otimização do Python. Para validar entrada do usuário, use uma verificação explícita com exceção.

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

`doctest` verifica exemplos das docstrings. Em projetos maiores, `unittest` organiza testes na biblioteca padrão. Teste uma entrada comum, um limite e um erro. A [documentação de doctest](https://docs.python.org/pt-br/3.13/library/doctest.html) apresenta as regras de comparação.

## Módulos, importações e pacotes

Um módulo geralmente é um arquivo `.py`. `import module` mantém seu nome como prefixo, enquanto `from module import fonction` associa um nome diretamente. O Python guarda módulos importados em `sys.modules`.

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

A condição com `__name__` permite executar o ponto de entrada quando o arquivo é iniciado diretamente. Um pacote tradicional reúne módulos em uma pasta com `__init__.py` e pode conter subpacotes. Uma importação relativa como `from .ferramentas import calcular` funciona no contexto de um pacote.

`sys.path` contém os caminhos de busca dos módulos e `PYTHONPATH` pode acrescentar outros. A variável de sistema `PATH` participa da busca de executáveis. Evite chamar seu arquivo de `json.py` se quiser importar o módulo padrão `json`.

Importações circulares ocorrem quando módulos dependem de objetos uns dos outros que ainda estão sendo inicializados. Reorganize a dependência comum em um terceiro módulo. `importlib.reload` reexecuta um módulo para certos usos interativos, com limitações para referências importadas antes. Veja a [documentação de módulos](https://docs.python.org/pt-br/3.13/tutorial/modules.html).

## Escopos, espaços de nomes e closures

Um espaço de nomes liga nomes a objetos. A resolução usual procura no escopo local, no envolvente, no global do módulo e depois nos nomes embutidos. `locals`, `globals` e `dir` ajudam a inspecionar o ambiente.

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

A função interna mantém acesso à variável do escopo envolvente. Isso é uma closure. `nonlocal` permite reatribuir uma associação envolvente e `global` permite reatribuir uma associação do módulo. Parâmetros e retornos costumam deixar as dependências mais fáceis de testar.

Uma função também é um objeto. Pode ser atribuída a uma variável, recebida como argumento, retornada por outra função e ter atributos. A [referência do modelo de execução](https://docs.python.org/pt-br/3.13/reference/executionmodel.html) explica os escopos.

## Lambda, map, filter e reduce

Uma lambda cria uma função a partir de uma expressão. Ela é útil como chave de ordenação. Use `def` quando a operação precisar de várias instruções.

```python
from functools import reduce

produits = [("carnet", 5), ("stylo", 2)]
tries = sorted(produits, key=lambda produit: produit[1])
assert tries[0][0] == "stylo"
assert list(map(lambda valeur: valeur * 2, [2, 3])) == [4, 6]
assert list(filter(lambda valeur: valeur > 2, [1, 3, 5])) == [3, 5]
assert reduce(lambda total, valeur: total + valeur, [2, 3], 0) == 5
```

`map` e `filter` fornecem iteradores. `reduce` combina valores gradualmente em um resultado. Uma compreensão, `sum`, `any` ou `all` muitas vezes expressa uma operação comum de forma direta. Escolha o que você consegue explicar com clareza. A [documentação de functools](https://docs.python.org/pt-br/3.13/library/functools.html) descreve essas ferramentas.

## Decoradores e wraps

Um decorador recebe uma função e fornece o objeto que ficará associado ao nome dela. `@decorador` aplica a transformação durante a definição.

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

`repeter` configura o decorador. A função interna `decorer` recebe a função a envolver. `wraps` preserva os metadados da função original e expõe o envolvimento. Decoradores podem medir tempo, acrescentar validação ou guardar resultados em cache.

## Exceções e validação

Uma exceção interrompe o caminho normal de execução. Um `except` específico trata um erro esperado. `else` roda se o `try` terminar com sucesso. `finally` roda na saída da construção, inclusive quando há uma exceção.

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

`raise` lança uma exceção. `raise ... from ...` preserva sua causa. Para definir um erro de domínio, crie uma classe que herde de `Exception`. Capture apenas os erros que o programa sabe tratar. Uma captura ampla demais pode esconder um defeito. Consulte a [documentação de exceções](https://docs.python.org/pt-br/3.13/tutorial/errors.html).

## Arquivos e gerenciadores de contexto

`with` organiza a entrada e a saída de um contexto. Com arquivos, garante o fechamento ao sair do bloco. O modo `w` cria ou substitui o conteúdo, `a` acrescenta ao final e `r` lê. O modo binário usa `b`.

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

Um gerenciador de contexto implementa `__enter__` e `__exit__`, ou pode ser construído com `contextlib.contextmanager`. Caminhos relativos geralmente dependem da pasta atual. `Path(__file__).parent` ajuda a encontrar arquivos em relação ao script. A [documentação de pathlib](https://docs.python.org/pt-br/3.13/library/pathlib.html) apresenta as operações.

## Cálculo científico básico

`math` oferece funções para números reais. `cmath` aceita complexos. `statistics` faz estatística descritiva e `random` produz valores pseudoaleatórios.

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

Um gerador local com semente permite reproduzir um teste. Para segredos e tokens de segurança, use o módulo `secrets`. Os [módulos numéricos da biblioteca padrão](https://docs.python.org/pt-br/3.13/library/numeric.html) reúnem essas ferramentas.

## Linha de comando e módulo sys

`sys.argv` contém os argumentos passados ao programa. O elemento de índice zero geralmente identifica o script. `sys.exit` encerra a execução com um status. Os fluxos padrão são `sys.stdin`, `sys.stdout` e `sys.stderr`.

Use `argparse` para definir opções com ajuda e validação básica.

```python
import argparse

analyseur = argparse.ArgumentParser(description="Répéter un message")
analyseur.add_argument("--fois", type=int, default=1)
options = analyseur.parse_args(["--fois", "3"])
assert options.fois == 3
```

Em um script real, `parse_args()` usa os argumentos do terminal. Uma chamada poderia ser `python message.py --fois 3`. A [documentação de argparse](https://docs.python.org/pt-br/3.13/library/argparse.html) detalha opções e subcomandos.

## Registro de eventos com logging

Logs registram os eventos de um programa. Os níveis usuais são `DEBUG`, `INFO`, `WARNING`, `ERROR` e `CRITICAL`. Um logger emite eventos, um handler escolhe o destino e um formatter define a apresentação.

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

`basicConfig` atende a uma configuração inicial simples. `dictConfig` e `fileConfig` permitem configuração centralizada. Filtros e níveis dos handlers podem distribuir as mensagens. `RotatingFileHandler` limita o tamanho dos arquivos. `SMTPHandler` pode enviar alertas conforme a configuração de operação. O [guia oficial de logging](https://docs.python.org/pt-br/3.13/howto/logging.html) explica os componentes.

## Configuração INI com configparser

Um arquivo INI organiza configurações por seções. `ConfigParser` lê os valores como texto e oferece conversões como `getint` e `getboolean`.

```python
import configparser

configuration = configparser.ConfigParser()
configuration.read_string("[application]\nnom = Atelier\nlimite = 12\nactif = yes\n")
assert configuration["application"]["nom"] == "Atelier"
assert configuration.getint("application", "limite") == 12
assert configuration.getboolean("application", "actif")
```

`read` carrega um arquivo. Seções e valores padrão permitem compartilhar ajustes. A interpolação pode referenciar outros valores. Valide os parâmetros necessários no início e mantenha segredos fora dos exemplos e do repositório. A [documentação de configparser](https://docs.python.org/pt-br/3.13/library/configparser.html) explica modos de interpolação e possíveis erros.

## Datas, horários e durações

`date` representa uma data, `datetime` uma data com horário e `timedelta` uma duração. Um horário acompanhado de fuso é adequado para trocas entre sistemas.

```python
from datetime import date, datetime, timedelta, timezone

debut = date(2026, 12, 9)
assert debut + timedelta(days=3) == date(2026, 12, 12)
instant = datetime(2026, 12, 9, 16, 0, tzinfo=timezone.utc)
texte = instant.isoformat()
assert datetime.fromisoformat(texte) == instant
assert debut.strftime("%Y-%m-%d") == "2026-12-09"
```

`strptime` interpreta texto em um formato conhecido. `strftime` produz texto formatado. `zoneinfo` oferece regras dos fusos IANA, inclusive mudanças de horário. A [documentação de datetime](https://docs.python.org/pt-br/3.13/library/datetime.html) explica valores com e sem fuso.

## JSON e serialização de objetos Python

JSON permite trocar dados estruturados entre linguagens. `dumps` produz uma string e `loads` faz sua leitura. `dump` e `load` trabalham com arquivos.

```python
import json

profil = {"prenom": "Zoé", "lecons": ["listes", "tuples"], "actif": True}
texte = json.dumps(profil, ensure_ascii=False)
assert "Zoé" in texte
assert json.loads(texte) == profil
```

Os objetos JSON têm chaves textuais. Datas e objetos personalizados precisam de uma representação explícita. Limite o tamanho dos dados externos que serão analisados. A [documentação de json](https://docs.python.org/pt-br/3.13/library/json.html) descreve as conversões.

`pickle` guarda objetos Python em formato binário. Carregue apenas dados cuja procedência você controla e verifica, pois a desserialização pode executar código. Para trocar valores simples, um formato de dados explícito facilita a interoperabilidade. A [documentação de pickle](https://docs.python.org/pt-br/3.13/library/pickle.html) explica garantias e limites.

## Construir uma mensagem de e-mail

O pacote `email` representa conteúdo e cabeçalhos. `smtplib` administra a comunicação com um servidor SMTP. Você pode começar construindo e inspecionando a mensagem localmente.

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

O envio real exige servidor, porta, transporte criptografado adequado e os parâmetros de autenticação do provedor. Use `add_attachment` para acrescentar um anexo. Este exemplo apenas prepara a mensagem em memória. Os [exemplos oficiais de email](https://docs.python.org/pt-br/3.13/library/email.examples.html) mostram construção e transmissão.

## Interrupção e sinais

`signal` associa alguns eventos do sistema a funções de tratamento. `SIGINT` geralmente corresponde à interrupção pelo teclado e se transforma em `KeyboardInterrupt`. Os sinais disponíveis e seus comportamentos dependem do sistema.

```python
import signal

gestionnaire = signal.getsignal(signal.SIGINT)
assert gestionnaire is not None
```

Uma aplicação longa pode tratar `KeyboardInterrupt` no ponto de entrada para concluir de forma organizada. Os handlers de sinais do Python são executados na thread principal. Alterações com `signal.signal` devem respeitar as restrições do sistema e da aplicação. A [documentação de signal](https://docs.python.org/pt-br/3.13/library/signal.html) explica as limitações, especialmente no Windows.

## Um projeto para conectar os conceitos

O [projeto de análise de notas e exportação JSON](/pt-br/tutoriels/mini-projet-notes-json-python/) oferece um programa completo, disponível para baixar e verificado, para colocar essas ideias em prática.

Crie um pequeno acompanhamento de notas. Uma lista terá vários dicionários, um por nome e nota. Uma função validará a nota entre `0` e `20` e outra calculará a média. O programa mostrará as pessoas que atingiram `10` e salvará os resultados em JSON.

Comece com três registros fixos no código. Depois teste uma lista vazia, uma nota inválida e dois nomes iguais. Acrescente uma opção de linha de comando para escolher a saída e um log com a quantidade de registros processados.

Para revisar, consulte as [aulas progressivas](/pt-br/cours/), a [aula de tuplas](/pt-br/cours/tuples-python/) e os [exercícios de padrões](/pt-br/exercices/motifs-python/). Para organizar um estado e suas operações, continue com [classes e objetos](/pt-br/tutoriels/classes-objets-python/).
