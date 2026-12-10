---
title: "Python 3 完整实用参考"
description: "涵盖 Python 3 语法、类型、集合、循环、函数、模块、装饰器、异常与标准库，提供可独立运行的测试示例。"
category: guides
label: "指南 · Python 3 参考"
minutes: 65
order: 20
published: 2026-12-09
updated: 2026-12-09
related: [tuples-python, motifs-python]
locale: zh-Hans
translationKey: python-reference-complete
---
按顺序阅读，或从目录跳转。每个 Python 示例独立运行。主题范围参考 [Chua Hock-Chuan 的 NTU Python Basics](https://www3.ntu.edu.sg/home/ehchua/programming/webprogramming/Python1_Basics.html)，讲解、场景和示例为 InSkill Python 编写。

## 运行 Python 并组织工作

解释器执行指令；交互模式快速尝试表达式，.py 文件保存程序。Windows 通常用 py file.py，macOS/Linux 用 python3 file.py，用 --version 检查。每项目使用独立目录，python -m venv .venv 创建环境，再用其中的 Python 与 -m pip。阅读[安装](/zh-hans/cours/installer-python/)及[venv](https://docs.python.org/3.13/library/venv.html)。


## 语法、注释与缩进

括号内表达式可以跨行。# 开始行注释；模块、类或函数开头的字符串是 docstring。冒号后代码块每级缩进四空格。变量/函数常用 snake_case，类用 PascalCase，常量用大写。参阅[PEP 8](https://peps.python.org/pep-0008/)及[PEP 257](https://peps.python.org/pep-0257/)。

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

## 名称、赋值与动态类型

赋值把名称绑定到对象，类型属于对象；名称以后可引用其他类型。type 查看确切类型，isinstance 也接受子类。名称区分大小写，不以数字开头，不使用关键字。del 删除绑定，不影响其他引用。a = b = [] 共享同一列表，独立状态要分别创建。

```python
valeur = 18
assert isinstance(valeur, int)
valeur = "dix-huit"
assert isinstance(valeur, str)

largeur, hauteur = 4, 7
largeur, hauteur = hauteur, largeur
assert (largeur, hauteur) == (7, 4)
```

## 数字与运算符

int 是整数，float 是浮点数，complex 使用 j。算术运算有 +、-、*、/、//、%、**。// 向负无穷取整，因此 -7 // 3 为 -3。+= 更新结果，int(3.9) 为 3。浮点小数可能近似，按需求使用 math.isclose 或精确十进制 Decimal。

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

## 位、进制与表示

0b1010、0o12、0xA 均表示 10。bin、oct、hex 输出字符串，int("1010", 2) 解析二进制。位与、位或、异或、取反及 <<、>> 用于掩码或二进制格式，与逻辑 and、or、not 不同。

```python
droits = 0b1010
masque = 0b0010
assert droits & masque == 2
assert droits | 0b0100 == 14
assert droits ^ masque == 8
assert 3 << 1 == 6
assert 8 >> 1 == 4
```

## 字符串、Unicode 与编码

str 保存 Unicode。单/双引号界定字符串，三引号支持多行，\n 和 \t 表示换行与制表符。字符串不可变，索引得到单字符字符串。replace、lower、startswith、strip 返回结果，应保存需要的值。Raw string 保留反斜杠。bytes 保存字节，文本转换需明确编码。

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

## 格式化与对齐文本

F-string 插入表达式，冒号后的规格控制精度与对齐。已有程序还可能使用 str.format 或百分号格式化。数据在展示前应保持数值类型。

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

## 输入、输出与 None

print 用 sep 和 end 控制分隔及结束。input 返回字符串，先验证再转换。本参考使用固定数据以便重复测试。None 表示无值，也是不显式 return 的函数结果；用 is None 判断。

```python
from io import StringIO

sortie = StringIO()
print("Python", "3", sep=" / ", end="!", file=sortie)
assert sortie.getvalue() == "Python / 3!"

saisie_simulee = "24"
age = int(saisie_simulee)
assert age == 24
```

## 列表、复制、栈与队列

append 加一个、extend 加多个、insert 按位置加入、pop 删除并返回、remove 删首个匹配值。sort/reverse 原地修改，sort 返回 None；sorted 新建列表，reversed 返回迭代器。copy 与切片是浅拷贝；deepcopy 可递归复制受支持对象。栈后进先出；FIFO 用 deque.popleft，最小优先队列用 heapq。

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

## 元组与解包

元组的关联位置固定，单元素由逗号构成。内部列表仍可变。list/tuple 转换外层结构。return minimum, maximum 返回可解包的元组。阅读[元组课](/zh-hans/cours/tuples-python/)。

```python
position = (3, 8)
x, y = position
assert x == 3
assert y == 8
assert isinstance((3,), tuple)

debut, *reste = (2, 4, 6)
assert reste == [4, 6]
```

## 字典与集合

字典以可哈希键映射值并保持插入顺序。get 提供默认，items 提供键值对，update 添加或替换。set 保存唯一可哈希元素；set() 是空集合，{} 是空字典。支持并、交、差和对称差。discard 忽略不存在元素，remove 触发 KeyError。frozenset 不可变。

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

## 序列、索引与切片

列表、元组和字符串共享 len、in、[开始:结束:步长]。结束位置不包含，负索引从后计数。步长可为负不可为零。类型支持时，序列逐对比较元素直到发现不同。

```python
valeurs = [10, 20, 30, 40, 50]
assert valeurs[1:4] == [20, 30, 40]
assert valeurs[::2] == [10, 30, 50]
assert valeurs[::-1] == [50, 40, 30, 20, 10]
assert "abc" < "abd"
```

## 比较、布尔值与条件

==、!=、<、<=、>、>= 比较值，is 判断身份，in 判断成员。and/or 短路求值，可能返回操作数本身。空集合、零、None 为假。if/elif/else 选首个匹配分支，简单选择可用条件表达式。

```python
note = 14
assert 10 <= note <= 20
statut = "validé" if note >= 10 else "à reprendre"
assert statut == "validé"

nom = "" or "anonyme"
assert nom == "anonyme"
```

## 循环、range 与提前退出

for 遍历 iterable，while 在条件真时继续，range 不含结束值。break 退出最近循环，continue 跳到下一轮，pass 不操作。循环 else 在未通过 break 退出时运行，空 iterable 也如此。确保 while 终止；:= 可在表达式绑定名称，清楚时再使用。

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

## 迭代器、enumerate、zip 与推导式

iter 取迭代器，next 取下一个元素，耗尽触发 StopIteration，除非提供默认值。enumerate 添加编号。zip 默认停在最短输入，strict=True 拒绝不等长。推导式创建列表/集合/字典；生成器表达式惰性求值，yield 定义生成器。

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

## 函数、参数与返回值

def 定义函数。修改传入列表可影响调用者，重新绑定局部参数不会。默认值在定义时求值；每次需独立集合时，用 None 并在内部新建。return 结束调用。类型注解记录约定并帮助检查工具，运行时不会自动强制类型。

```python
def ajouter(valeur, destination=None):
    if destination is None:
        destination = []
    destination.append(valeur)
    return destination

assert ajouter("a") == ["a"]
assert ajouter("b") == ["b"]
```

## 可变参数与展开

*args 把额外位置参数收集为元组，**kwargs 把关键字参数收集为字典。* 后仅限关键字，/ 前仅限位置。同名新函数定义替换旧绑定；多种行为可用清楚参数或 functools.singledispatch。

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

## 测试函数与文档字符串

assert 验证内部假设，失败触发 AssertionError。优化可移除断言，因此用户输入需显式条件和异常。doctest 验证 docstring 示例，unittest 组织更大测试。包括普通、边界与错误情况。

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

## 模块、导入与包

模块通常是 .py 文件。import 保留前缀，from 直接绑定名称。sys.modules 缓存模块。__name__ 判断让入口只在直接执行时运行。常规包有 __init__.py；相对导入需要包上下文。sys.path/PYTHONPATH 找模块，PATH 找可执行程序。避免把脚本命名 json.py。循环导入可将公共依赖移至第三模块；reload 对已导入引用有限制。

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

## 作用域、命名空间与闭包

通常依次查找局部、外层、模块全局与内置名称。locals、globals、dir 可检查环境。闭包保留外层变量；nonlocal 重绑外层名称，global 重绑模块名称。参数和返回值使依赖易测试。函数也是可存储、传递、返回的对象。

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

## Lambda、map、filter 与 reduce

Lambda 只包含一个表达式，适合排序键；多语句用 def。map/filter 产生迭代器，reduce 连续合并值。日常运算用推导式、sum、any、all 往往更直观。

```python
from functools import reduce

produits = [("carnet", 5), ("stylo", 2)]
tries = sorted(produits, key=lambda produit: produit[1])
assert tries[0][0] == "stylo"
assert list(map(lambda valeur: valeur * 2, [2, 3])) == [4, 6]
assert list(filter(lambda valeur: valeur > 2, [1, 3, 5])) == [3, 5]
assert reduce(lambda total, valeur: total + valeur, [2, 3], 0) == 5
```

## 装饰器与 wraps

装饰器接收函数并提供绑定到其名称的对象，@ 在定义时应用。repeter 配置装饰器，内部 decorer 包装函数。wraps 保留元数据及包装关系。可用于计时、验证或缓存。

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

## 异常与验证

针对性 except 处理预期错误，else 在 try 成功后执行，finally 在离开结构时执行。raise 抛出，raise from 保留原因。领域异常继承 Exception。只捕获能够处理的失败，避免隐藏缺陷。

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

## 文件与上下文管理器

with 管理进入/退出并关闭文件。w 创建/覆盖，a 追加，r 读取，b 选择二进制。管理器实现 __enter__/__exit__ 或使用 contextlib.contextmanager。相对路径通常基于当前工作目录，Path(__file__).parent 定位脚本目录。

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

## 基础科学计算

math 提供实数函数，cmath 处理复数，statistics 提供描述统计，random 提供伪随机选择。带种子的局部生成器使测试可重复；安全令牌使用 secrets。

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

## 命令行与 sys

sys.argv 保存参数，索引 0 通常为脚本名。sys.exit 带状态结束执行；stdin、stdout、stderr 是标准流。argparse 处理选项、帮助与基础验证。真实脚本的 parse_args() 读取终端参数，例如 python message.py --fois 3。

```python
import argparse

analyseur = argparse.ArgumentParser(description="Répéter un message")
analyseur.add_argument("--fois", type=int, default=1)
options = analyseur.parse_args(["--fois", "3"])
assert options.fois == 3
```

## 日志

常用等级为 DEBUG、INFO、WARNING、ERROR、CRITICAL。Logger 产生事件，handler 选择目的地，formatter 决定格式。basicConfig 适合简单初始化，dictConfig/fileConfig 集中配置。级别和过滤器分流消息；RotatingFileHandler 控制文件大小，SMTPHandler 需要配置好的邮件环境。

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

## 用 configparser 读取 INI

ConfigParser 按节读取文本配置，getint/getboolean 做转换。read 加载文件，默认项与插值可共享值。启动时验证必需设置，机密不要写入示例或版本库。

```python
import configparser

configuration = configparser.ConfigParser()
configuration.read_string("[application]\nnom = Atelier\nlimite = 12\nactif = yes\n")
assert configuration["application"]["nom"] == "Atelier"
assert configuration.getint("application", "limite") == 12
assert configuration.getboolean("application", "actif")
```

## 日期、时间与时长

date 保存日期，datetime 保存日期时间，timedelta 保存时长。跨系统交换时间宜使用带时区值。strptime 解析已知格式，strftime 输出文本。zoneinfo 提供 IANA 时区及夏令时规则。

```python
from datetime import date, datetime, timedelta, timezone

debut = date(2026, 12, 9)
assert debut + timedelta(days=3) == date(2026, 12, 12)
instant = datetime(2026, 12, 9, 16, 0, tzinfo=timezone.utc)
texte = instant.isoformat()
assert datetime.fromisoformat(texte) == instant
assert debut.strftime("%Y-%m-%d") == "2026-12-09"
```

## JSON 与 Python 序列化

dumps/loads 操作字符串，dump/load 操作文件。JSON 对象键是字符串，日期和自定义对象需显式表示。限制外部数据大小。pickle 加载时可能执行代码，只加载来源受控且经验证的数据。

```python
import json

profil = {"prenom": "Zoé", "lecons": ["listes", "tuples"], "actif": True}
texte = json.dumps(profil, ensure_ascii=False)
assert "Zoé" in texte
assert json.loads(texte) == profil
```

## 构造电子邮件

email 构造消息及头部，smtplib 与 SMTP 服务器通信。示例只在内存创建消息。实际发送需要服务器、端口、合适的加密传输及服务商认证。add_attachment 添加附件。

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

## 中断与信号

signal 将系统事件连接到处理器，键盘 SIGINT 通常转为 KeyboardInterrupt。可用信号与行为依操作系统而异。在入口处理中断可有序结束。Python 信号处理器在主线程运行，signal.signal 受平台限制，尤其 Windows。

```python
import signal

gestionnaire = signal.getsignal(signal.SIGINT)
assert gestionnaire is not None
```

## 综合小项目

完成[成绩与 JSON 项目](/zh-hans/tutoriels/mini-projet-notes-json-python/)：字典列表、验证 0–20、平均值、至少 10 分及导出 JSON。从三条固定记录开始，测试空列表、非法成绩和同名记录。添加输出参数与处理行数日志。复习[课程](/zh-hans/cours/)、[元组](/zh-hans/cours/tuples-python/)、[图案](/zh-hans/exercices/motifs-python/)和[类](/zh-hans/tutoriels/classes-objets-python/)。
