---
title: "Create a Python virtual environment with venv"
description: "Create Python venv environments on Windows, macOS and Linux. Check the interpreter, use pip and share project dependencies while keeping system Python intact."
category: tutoriels
label: "Tutorial · Virtual environments"
minutes: 12
order: 14
published: 2026-12-09
updated: 2026-12-09
related: ["installer-python", "python-reference-complete"]
locale: en
translationKey: environnement-virtuel-python
---
A virtual environment isolates a project's packages, allowing different projects to use different library versions. `venv` belongs to the standard library. It uses the interpreter version that creates it; it does not install a different Python version by itself.

## Prepare the project folder

Install [Python 3](/en/cours/installer-python/), check the version and open a terminal in your project folder. `.venv` is a useful naming convention. Standard-library lessons need no external packages, but an environment becomes particularly useful when the project adds dependencies.

## Create venv on Windows

In PowerShell, use these commands. If `py` is unavailable, use your installed Python 3 interpreter to run `-m venv`.

```shell
py -3 -m venv .venv
.\.venv\Scripts\python.exe --version
.\.venv\Scripts\python.exe -m pip --version
```

Explicit paths use the environment's interpreter without activation and without depending on PowerShell script settings. Activation is a convenience, not a requirement.

## Create venv on macOS or Linux

Generally use `python3`:

```shell
python3 -m venv .venv
.venv/bin/python --version
.venv/bin/python -m pip --version
```

Some Linux distributions need a separate package such as `python3-venv`. Follow the distribution's instructions if it is missing and retain system Python.

## Check which interpreter is actually running

Save this as `verifier.py` and run it using the environment's Python.

```python
import sys

print(sys.executable)
print(f"Virtual environment: {sys.prefix != sys.base_prefix}")
```

The first line should point to your environment; the second is `True` for a normal virtual environment. `False` usually means a different interpreter was used. Select the environment in your editor too. On Windows, list packages and run a program using:

```shell
.\.venv\Scripts\python.exe -m pip list
.\.venv\Scripts\python.exe mon_programme.py
```

On macOS and Linux:

```shell
.venv/bin/python -m pip list
.venv/bin/python mon_programme.py
```

Replace `mon_programme.py` with your script's name.

## Install and share dependencies

Use `-m pip` with the environment's interpreter. Example for macOS or Linux:

```shell
.venv/bin/python -m pip install requests
.venv/bin/python -m pip freeze > requirements.txt
```

On Windows replace `.venv/bin/python` with `.\.venv\Scripts\python.exe`. `freeze` records installed package versions for recreating that state in a compatible environment.

```shell
.venv/bin/python -m pip install -r requirements.txt
```

Keep source and `requirements.txt` in your repository, and add `.venv/` to `.gitignore`. Recreate environments rather than copying them between machines: paths and some packages depend on the system.

## Verification exercise

Create an empty project and environment. Run `verifier.py` with system Python and then `.venv` Python; compare the paths and Boolean result. Read the [venv reference](https://docs.python.org/3.13/library/venv.html) and [virtual-environment tutorial](https://docs.python.org/3.13/tutorial/venv.html) for further options.
