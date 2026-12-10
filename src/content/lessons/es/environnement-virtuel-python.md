---
title: "Crear un entorno virtual Python con venv"
description: "Crea entornos venv en Windows, macOS y Linux. Comprueba el intérprete, utiliza pip y comparte dependencias sin modificar el Python del sistema."
category: tutoriels
label: "Tutorial · Entornos virtuales"
minutes: 12
order: 14
published: 2026-12-09
updated: 2026-12-09
related: ["installer-python", "python-reference-complete"]
locale: es
translationKey: environnement-virtuel-python
---
Un entorno virtual aísla los paquetes de un proyecto, permitiendo versiones distintas entre proyectos. `venv` pertenece a la biblioteca estándar y usa el intérprete que lo crea; no instala por sí mismo otra versión de Python.

## Preparar la carpeta del proyecto

Instala [Python 3](/es/cours/installer-python/), comprueba la versión y abre una terminal en la carpeta del proyecto. `.venv` es un nombre habitual. Los ejemplos de biblioteca estándar no requieren paquetes externos; el entorno es especialmente útil al añadir dependencias.

## Crear venv en Windows

En PowerShell usa estos comandos. Si no tienes `py`, utiliza tu intérprete Python 3 para ejecutar `-m venv`.

```shell
py -3 -m venv .venv
.\.venv\Scripts\python.exe --version
.\.venv\Scripts\python.exe -m pip --version
```

Las rutas explícitas ejecutan el Python del entorno sin activarlo ni depender de ajustes de scripts de PowerShell. La activación es una comodidad, no un requisito.

## Crear venv en macOS o Linux

Normalmente utiliza `python3`:

```shell
python3 -m venv .venv
.venv/bin/python --version
.venv/bin/python -m pip --version
```

Algunas distribuciones necesitan `python3-venv`. Sigue sus instrucciones si falta y conserva el Python del sistema.

## Comprobar qué intérprete se utiliza

Guarda este programa como `verifier.py` y ejecútalo con el Python del entorno.

```python
import sys

print(sys.executable)
print(f"Virtual environment: {sys.prefix != sys.base_prefix}")
```

La primera línea debe señalar el entorno y la segunda mostrar `True`. Si muestra `False`, probablemente ejecutaste otro intérprete. Selecciónalo también en el editor. En Windows:

```shell
.\.venv\Scripts\python.exe -m pip list
.\.venv\Scripts\python.exe mon_programme.py
```

En macOS o Linux:

```shell
.venv/bin/python -m pip list
.venv/bin/python mon_programme.py
```

Cambia `mon_programme.py` por el nombre de tu archivo.

## Instalar y compartir dependencias

Utiliza `-m pip` con el intérprete del entorno. Ejemplo para macOS o Linux:

```shell
.venv/bin/python -m pip install requests
.venv/bin/python -m pip freeze > requirements.txt
```

En Windows sustituye `.venv/bin/python` por `.\.venv\Scripts\python.exe`. `freeze` registra versiones instaladas para recrearlas en un entorno compatible.

```shell
.venv/bin/python -m pip install -r requirements.txt
```

Guarda código y `requirements.txt` en el repositorio, y añade `.venv/` a `.gitignore`. Recrea el entorno en vez de copiarlo entre equipos: las rutas y algunos paquetes dependen del sistema.

## Ejercicio de comprobación

Crea un proyecto vacío y su entorno. Ejecuta `verifier.py` con el Python del sistema y con el de `.venv`; compara rutas y resultado. Consulta [venv](https://docs.python.org/es/3.13/library/venv.html) y el [tutorial de entornos](https://docs.python.org/es/3.13/tutorial/venv.html).
