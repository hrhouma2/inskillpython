---
title: "Instalar Python e executar seu primeiro programa"
description: "Instale Python no Windows, macOS ou Linux, confira a versão e execute seu primeiro arquivo .py pelo terminal. Um passo a passo para quem está começando."
category: cours
label: "Aula 01 · Instalação"
minutes: 8
order: 1
published: 2026-12-09
updated: 2026-12-09
related: [variables-types-python, indentation-python, environnement-virtuel-python]
locale: pt-BR
translationKey: installer-python
---
Python é uma linguagem de programação para escrever scripts, automatizar tarefas e trabalhar com dados. Para começar, você precisa do interpretador Python e de um editor de texto. O interpretador executa seu programa.

## Instalar Python no seu sistema

No **Windows**, siga o método apresentado no site oficial do Python. Se usar o instalador tradicional, marque a opção de adicionar ao `PATH` quando ela aparecer. O gerenciador de instalação do Python também pode disponibilizar os comandos `python` e `py`. Feche e abra novamente o terminal depois da instalação.

No **macOS**, baixe a versão Python 3 oferecida pelo python.org. O instalador disponibiliza um interpretador acessível pelo comando `python3`. Mantenha os arquivos fornecidos pelo sistema no lugar.

No **Linux**, Python 3 costuma estar instalado. Confira primeiro se ele está disponível. Se precisar, instale o pacote `python3` pelo gerenciador da sua distribuição. No Ubuntu ou Debian, você pode usar `sudo apt install python3` depois de atualizar a lista de pacotes.

Os instaladores e as instruções completas estão na [documentação oficial de instalação](https://docs.python.org/pt-br/3.13/using/index.html).

## Conferir a instalação

No PowerShell do Windows, experimente este comando.

```shell
py --version
```

No macOS e no Linux, geralmente use o seguinte.

```shell
python3 --version
```

O terminal deve mostrar `Python 3` seguido do número da versão. Se o comando não for encontrado, abra o terminal novamente e confira a instalação. Dependendo da configuração, `python --version` também pode funcionar.

## Criar um arquivo Python

Crie uma pasta chamada `mes-programmes` e, dentro dela, um arquivo `bonjour.py`. Use um editor de texto simples, como o IDLE fornecido em algumas instalações, ou seu editor de código preferido. Confira se a extensão é realmente `.py`.

Escreva este programa e salve o arquivo.

```python
prenom = "Sam"
print(f"Bonjour {prenom} !")
```

A primeira linha associa o texto `Sam` ao nome `prenom`. A segunda mostra uma mensagem com esse nome. Os nomes e textos originais dos exemplos são mantidos entre as versões do site para facilitar a comparação.

## Executar o programa

Abra um terminal na pasta que contém `bonjour.py`. No Windows, execute `py bonjour.py`. No macOS ou Linux, execute `python3 bonjour.py`.

O resultado esperado é `Bonjour Sam !`. Depois, o terminal volta a mostrar o prompt de comando. Seu programa terminou.

Se o Python não encontrar o arquivo, confira a pasta atual e o nome. Se você não salvou a última alteração, o Python executará a versão que está no disco.

## Modifique o programa

Troque `Sam` pelo seu nome, salve e execute o mesmo comando. Depois acrescente uma segunda instrução `print` para mostrar o que você quer aprender.

Agora você sabe criar, salvar e executar um arquivo Python. Continue com [variáveis e tipos de dados](/pt-br/cours/variables-types-python/) para entender como um programa guarda valores.
