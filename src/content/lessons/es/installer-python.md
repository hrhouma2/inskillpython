---
title: "Instalar Python y ejecutar tu primer programa"
description: "Instala Python en Windows, macOS o Linux, comprueba la versión y ejecuta tu primer archivo .py desde la terminal con una guía para principiantes."
category: cours
label: "Lección 01 · Instalación"
minutes: 8
order: 1
published: 2026-12-09
updated: 2026-12-09
related: [variables-types-python, indentation-python, environnement-virtuel-python]
locale: es
translationKey: installer-python
---
Python permite escribir scripts, automatizar tareas y trabajar con datos. Necesitas un intérprete, que ejecuta el programa, y un editor de texto para escribirlo.

## Instalar Python en tu sistema

En **Windows**, sigue el método de la web oficial de Python. Si el instalador tradicional ofrece añadir Python al `PATH`, activa esa opción. El administrador de instalación también puede proporcionar `python` y `py`. Cierra y vuelve a abrir la terminal después de instalar.

En **macOS**, descarga Python 3 desde python.org. El instalador proporciona un intérprete accesible mediante `python3`. Conserva los archivos que incluye el sistema.

En **Linux**, comprueba primero si Python 3 ya está disponible. Si hace falta, instala `python3` con el gestor de paquetes de tu distribución. En Ubuntu o Debian puedes usar `sudo apt install python3` tras actualizar la lista de paquetes. Consulta la [documentación de instalación](https://docs.python.org/es/3.13/using/index.html) para los detalles de cada sistema.

## Comprobar la instalación

En PowerShell de Windows, prueba:

```shell
py --version
```

En macOS o Linux, normalmente utiliza:

```shell
python3 --version
```

Debe aparecer `Python 3` y un número de versión. Si no encuentra el comando, abre otra terminal y revisa la instalación. Según la configuración, también puede funcionar `python --version`.

## Crear un archivo Python

Crea la carpeta `mes-programmes` y dentro el archivo `bonjour.py`. Usa un editor de texto sin formato, como IDLE si está incluido, o tu editor de código preferido. Comprueba que la extensión sea `.py`. Guarda este programa:

```python
prenom = "Sam"
print(f"Bonjour {prenom} !")
```

La primera línea asocia `Sam` al nombre `prenom`. La segunda muestra un saludo con ese nombre. Los nombres y mensajes originales del código se conservan entre idiomas para poder comparar los ejemplos.

## Ejecutar el programa

Abre una terminal en la carpeta de `bonjour.py`. Ejecuta `py bonjour.py` en Windows o `python3 bonjour.py` en macOS o Linux. El resultado esperado es `Bonjour Sam !`; después vuelve el indicador de la terminal porque el programa ha terminado.

Si no encuentra el archivo, comprueba la carpeta actual y el nombre. Si no guardaste los cambios, se ejecuta la versión almacenada en el disco.

## Modificar el programa

Sustituye `Sam` por tu nombre, guarda y ejecuta de nuevo. Añade otro `print` para decir qué quieres aprender. Continúa con [variables y tipos](/es/cours/variables-types-python/).
