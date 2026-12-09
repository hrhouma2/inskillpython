---
title: "Criar um ambiente virtual Python com venv no Windows e Linux"
description: "Crie um ambiente virtual Python com venv no Windows, macOS ou Linux. Confira o interpretador, use pip e compartilhe dependências com requirements.txt."
category: tutoriels
label: "Tutorial · Ambientes virtuais"
minutes: 12
order: 14
published: 2026-12-09
updated: 2026-12-09
related: ["installer-python", "python-reference-complete"]
locale: pt-BR
translationKey: environnement-virtuel-python
---
Um ambiente virtual isola os pacotes de um projeto Python. Dois projetos podem usar versões diferentes de uma biblioteca. `venv` faz parte da biblioteca padrão e usa a versão do interpretador com que você o cria. Ele não fornece sozinho outra versão do Python.

## Preparar a pasta do projeto

Primeiro [instale Python 3](/pt-br/cours/installer-python/) e confira sua versão. Crie uma pasta para o projeto e abra um terminal nela. `.venv` é uma convenção prática para identificar o ambiente local.

As aulas que usam apenas a biblioteca padrão não exigem pacotes externos. Um ambiente é especialmente útil quando o projeto acrescenta dependências.

## Criar venv no Windows

No PowerShell, use os comandos abaixo. Se a instalação não disponibiliza `py`, use o interpretador Python 3 instalado para executar `-m venv`.

```shell
py -3 -m venv .venv
.\.venv\Scripts\python.exe --version
.\.venv\Scripts\python.exe -m pip --version
```

Os caminhos explícitos executam o Python do ambiente sem precisar ativá-lo. Assim, você não depende da configuração de execução de scripts do PowerShell. A ativação é uma conveniência para encurtar comandos, não uma condição para usar o ambiente.

## Criar venv no macOS ou Linux

Geralmente use `python3` para criar o ambiente.

```shell
python3 -m venv .venv
.venv/bin/python --version
.venv/bin/python -m pip --version
```

Algumas distribuições Linux podem precisar de um pacote adicional, como `python3-venv`. Siga as instruções da distribuição se o módulo estiver ausente. Mantenha o Python do sistema no lugar.

## Conferir o interpretador realmente utilizado

Salve este programa como `verifier.py` e execute-o com o Python de `.venv`.

```python
import sys

print(sys.executable)
print(f"Virtual environment: {sys.prefix != sys.base_prefix}")
```

O primeiro resultado deve apontar para o ambiente. O segundo mostra `True` em um ambiente virtual padrão. Se aparecer `False`, você provavelmente executou outro interpretador. Selecione o Python de `.venv` no editor para que execução e instalação de pacotes se refiram ao mesmo projeto.

No Windows, você pode listar pacotes e executar um script assim.

```shell
.\.venv\Scripts\python.exe -m pip list
.\.venv\Scripts\python.exe mon_programme.py
```

No macOS e Linux, use os caminhos correspondentes.

```shell
.venv/bin/python -m pip list
.venv/bin/python mon_programme.py
```

Substitua `mon_programme.py` pelo nome do arquivo que você criou.

## Instalar e compartilhar dependências

Quando precisar de um pacote, use `-m pip` com o interpretador do ambiente. Este é um exemplo para macOS ou Linux.

```shell
.venv/bin/python -m pip install requests
.venv/bin/python -m pip freeze > requirements.txt
```

No Windows, troque `.venv/bin/python` por `.\.venv\Scripts\python.exe`. `freeze` registra o estado dos pacotes instalados. O arquivo permite reinstalar esse estado em um ambiente compatível.

```shell
.venv/bin/python -m pip install -r requirements.txt
```

Guarde o código e `requirements.txt` no repositório. Acrescente `.venv/` ao `.gitignore` do projeto. Um ambiente não foi feito para ser copiado entre computadores, pois seus caminhos e alguns pacotes dependem do sistema. Recrie-o a partir do código e das dependências necessárias.

## Exercício de verificação

Crie um projeto vazio e seu ambiente. Execute `verifier.py` com o Python do sistema e depois com o de `.venv`. Compare os caminhos e o resultado do teste. A [documentação de venv](https://docs.python.org/pt-br/3.13/library/venv.html) e o [tutorial de ambientes virtuais](https://docs.python.org/pt-br/3.13/tutorial/venv.html) detalham as opções.
