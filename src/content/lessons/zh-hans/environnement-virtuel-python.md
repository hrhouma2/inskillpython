---
title: "使用 venv 创建 Python 虚拟环境"
description: "在 Windows、macOS 和 Linux 创建 Python venv，检查解释器、使用 pip 并共享项目依赖。"
category: tutoriels
label: "教程 · 虚拟环境"
minutes: 12
order: 14
published: 2026-12-09
updated: 2026-12-09
related: ["installer-python", "python-reference-complete"]
locale: zh-Hans
translationKey: environnement-virtuel-python
---
venv 隔离项目的软件包，使用创建环境的解释器版本，本身不会安装另一个 Python 版本。

## 准备项目目录

安装[Python](/zh-hans/cours/installer-python/)，在项目目录打开终端。.venv 是常用名称。标准库示例不需要外部包，添加依赖后虚拟环境尤其有用。


## 在 Windows 创建 venv

使用 PowerShell。若没有 py，用已安装解释器运行 -m venv。显式路径无需激活也能使用环境解释器；激活只是便利方式。

```shell
py -3 -m venv .venv
.\.venv\Scripts\python.exe --version
.\.venv\Scripts\python.exe -m pip --version
```

## 在 macOS 或 Linux 创建 venv

一般使用 python3。有些发行版需要 python3-venv 包，遵循发行版说明并保留系统 Python。

```shell
python3 -m venv .venv
.venv/bin/python --version
.venv/bin/python -m pip --version
```

## 确认正在使用的解释器

保存 verifier.py 并用环境 Python 运行。第一行应指向 .venv，第二行应为 True；False 通常说明用了其他解释器。编辑器也选择该环境。示例依次给出 Windows 和 macOS/Linux 命令，将 mon_programme.py 换成自己的文件名。

```python
import sys

print(sys.executable)
print(f"Virtual environment: {sys.prefix != sys.base_prefix}")
```
```shell
.\.venv\Scripts\python.exe -m pip list
.\.venv\Scripts\python.exe mon_programme.py
```
```shell
.venv/bin/python -m pip list
.venv/bin/python mon_programme.py
```

## 安装并共享依赖

使用环境解释器的 -m pip。Windows 将 .venv/bin/python 换为 .\.venv\Scripts\python.exe。freeze 记录安装版本。提交源码与 requirements.txt，在 .gitignore 忽略 .venv/。不同机器应重建环境而非复制，路径及包可能依赖系统。

```shell
.venv/bin/python -m pip install requests
.venv/bin/python -m pip freeze > requirements.txt
```
```shell
.venv/bin/python -m pip install -r requirements.txt
```

## 验证练习

分别用系统 Python 和 .venv Python 运行 verifier.py，对比路径与布尔结果。阅读[venv 参考](https://docs.python.org/3.13/library/venv.html)及[教程](https://docs.python.org/3.13/tutorial/venv.html)。
