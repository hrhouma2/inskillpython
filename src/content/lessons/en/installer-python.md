---
title: "Install Python and run your first program"
description: "Install Python on Windows, macOS or Linux, check its version and run your first .py file from a terminal. A practical beginner guide with a tested example."
category: cours
label: "Lesson 01 · Installation"
minutes: 8
order: 1
published: 2026-12-09
updated: 2026-12-09
related: [variables-types-python, indentation-python, environnement-virtuel-python]
locale: en
translationKey: installer-python
---
Python is a programming language for writing scripts, automating tasks and working with data. You need the Python interpreter, which runs your program, and a text editor for writing it.

## Install Python on your system

On **Windows**, follow the installation method on the official Python website. If the traditional installer offers an option to add Python to `PATH`, enable it. The Python install manager may also provide the `python` and `py` commands. Close and reopen the terminal afterwards.

On **macOS**, download Python 3 from python.org. The installer provides an interpreter available as `python3`. Keep the system's own files in place.

On **Linux**, first check whether Python 3 is already available. If necessary, install `python3` through your distribution's package manager. On Ubuntu or Debian, `sudo apt install python3` can be used after updating the package list. See the [official installation documentation](https://docs.python.org/3.13/using/index.html) for system-specific details.

## Check the installation

In PowerShell on Windows, try:

```shell
py --version
```

On macOS and Linux, generally use:

```shell
python3 --version
```

You should see `Python 3` followed by a version number. If the command is not found, reopen the terminal and check how Python was installed. Depending on your configuration, `python --version` may also work.

## Create a Python file

Create a folder called `mes-programmes` and a file called `bonjour.py` inside it. Use a plain-text editor, such as IDLE if supplied with your installation, or your preferred code editor. Check that the extension really is `.py`. Save this program:

```python
prenom = "Sam"
print(f"Bonjour {prenom} !")
```

The first line associates the text `Sam` with the name `prenom`. The second prints a greeting containing that name. The original names and messages in lesson code are preserved across languages so you can compare the examples.

## Run the program

Open a terminal in the folder containing `bonjour.py`. On Windows run `py bonjour.py`; on macOS or Linux run `python3 bonjour.py`. The expected output is `Bonjour Sam !`, then the terminal prompt returns: the program has finished.

If Python cannot find the file, check the current folder and filename. If you did not save your latest changes, Python runs the version currently stored on disk.

## Change the program yourself

Replace `Sam` with your name, save and run the same command again. Add another `print` to say what you want to learn. Next, study [variables and data types](/en/cours/variables-types-python/) to understand how your program stores values.
