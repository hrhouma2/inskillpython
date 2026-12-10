---
title: "安装 Python 并运行第一个程序"
description: "学习在 Windows、macOS 和 Linux 上安装 Python、检查版本、创建 .py 文件，并从终端运行第一个程序。"
category: cours
label: "第 01 课 · 安装"
minutes: 8
order: 1
published: 2026-12-09
updated: 2026-12-09
related: [variables-types-python, indentation-python, environnement-virtuel-python]
locale: zh-Hans
translationKey: installer-python
---
Python 可用于脚本、自动化和数据处理。解释器负责执行指令，文本编辑器负责编写程序。各语言版本保留示例中的原始名称和消息，方便对照结果。

## 在系统中安装 Python

Windows 请遵循 python.org 的安装说明；安装器提供 PATH 选项时可勾选，安装管理器也可能提供 py 命令。macOS 从 python.org 安装 Python 3。Linux 先检查现有版本，需要时使用发行版包管理器；Ubuntu/Debian 更新软件包列表后可用 sudo apt install python3。保留系统自带 Python。参阅[官方安装文档](https://docs.python.org/3.13/using/index.html)。


## 检查安装结果

Windows PowerShell 通常使用 py --version，macOS/Linux 使用 python3 --version。应显示 Python 3 及版本号。找不到命令时重新打开终端并检查安装方式；某些环境也支持 python --version。

```shell
py --version
```
```shell
python3 --version
```

## 创建 Python 文件

在 mes-programmes 文件夹中新建纯文本文件 bonjour.py，确认扩展名确实为 .py。示例将文本 Sam 绑定到 prenom，再输出包含该名字的问候。

```python
prenom = "Sam"
print(f"Bonjour {prenom} !")
```

## 运行程序

在文件所在目录打开终端。Windows 执行 py bonjour.py，macOS/Linux 执行 python3 bonjour.py。结果为 Bonjour Sam !。找不到文件时检查当前目录和文件名；修改后应先保存再运行。


## 亲自修改程序

将 Sam 换成自己的名字，再添加一个 print。保存并重新运行，然后学习[变量与数据类型](/zh-hans/cours/variables-types-python/)。
