---
title: Créer un environnement virtuel Python avec venv sur Windows et Linux
description: Créez un environnement Python venv sur Windows, macOS ou Linux. Vérifiez le bon interpréteur, utilisez pip et partagez les dépendances sans modifier le Python système.
category: tutoriels
label: Tutoriel · Environnements virtuels
minutes: 12
order: 14
published: 2026-12-09
updated: 2026-12-09
related: ["installer-python", "python-reference-complete"]
---
Un environnement virtuel isole les paquets d’un projet Python. Deux projets peuvent ainsi utiliser des versions différentes d’une bibliothèque. `venv` appartient à la bibliothèque standard. Il utilise la version de l’interpréteur avec lequel vous le créez et ne fournit pas une autre version de Python à lui seul.

## Préparer le dossier du projet

Installez d’abord [Python 3](/cours/installer-python/) et vérifiez sa version. Créez un dossier pour votre projet et ouvrez-y un terminal. Le nom `.venv` est une convention pratique pour identifier l’environnement local.

Vous pouvez commencer les leçons qui utilisent seulement la bibliothèque standard sans installer de paquet externe. Un environnement devient particulièrement utile lorsque votre projet ajoute des dépendances.

## Créer venv sur Windows

Dans PowerShell, utilisez les commandes suivantes. Si `py` n’existe pas sur votre installation, utilisez l’interpréteur Python 3 installé pour lancer `-m venv`.

```shell
py -3 -m venv .venv
.\.venv\Scripts\python.exe --version
.\.venv\Scripts\python.exe -m pip --version
```

Les chemins explicites lancent le Python de l’environnement sans nécessiter son activation. Cela évite de dépendre de la configuration des scripts PowerShell. L’activation reste une commodité qui simplifie les commandes, pas une condition pour utiliser l’environnement.

## Créer venv sur macOS ou Linux

Utilisez généralement `python3` pour créer l’environnement.

```shell
python3 -m venv .venv
.venv/bin/python --version
.venv/bin/python -m pip --version
```

Sur certaines distributions Linux, un paquet supplémentaire comme `python3-venv` peut être nécessaire. Suivez les instructions de votre distribution si le module manque. Gardez l’installation Python du système en place.

## Vérifier l’interpréteur réellement utilisé

Enregistrez le programme suivant dans `verifier.py`, puis exécutez-le avec le Python de `.venv`.

```python
import sys

print(sys.executable)
print(f"Virtual environment: {sys.prefix != sys.base_prefix}")
```

Le premier résultat doit pointer vers votre environnement. Le second affiche `True` avec un environnement virtuel standard. Si vous obtenez `False`, vous avez probablement lancé un autre interpréteur. Dans l’éditeur, sélectionnez aussi celui de `.venv` pour que l’exécution et les installations concernent le même projet.

Sous Windows, vous pouvez lister les paquets et lancer un script de cette façon.

```shell
.\.venv\Scripts\python.exe -m pip list
.\.venv\Scripts\python.exe mon_programme.py
```

Sur macOS et Linux, utilisez les chemins correspondants.

```shell
.venv/bin/python -m pip list
.venv/bin/python mon_programme.py
```

Remplacez `mon_programme.py` par le nom du fichier que vous avez créé.

## Installer et partager les dépendances

Lorsque votre projet a besoin d’un paquet, utilisez `-m pip` avec l’interpréteur de l’environnement. Voici un exemple sur macOS ou Linux.

```shell
.venv/bin/python -m pip install requests
.venv/bin/python -m pip freeze > requirements.txt
```

Sur Windows, remplacez `.venv/bin/python` par `.\.venv\Scripts\python.exe`. `freeze` enregistre l’état des paquets installés. Le fichier peut ensuite servir à réinstaller cet état dans un environnement compatible.

```shell
.venv/bin/python -m pip install -r requirements.txt
```

Conservez vos fichiers de code et `requirements.txt` dans le dépôt. Ajoutez `.venv/` au fichier `.gitignore` de votre projet. Un environnement n’est pas destiné à être copié entre machines, car ses chemins et certains paquets dépendent du système. Recréez-le à partir du code et des dépendances nécessaires.

## Exercice de vérification

Créez un projet vide et son environnement. Exécutez `verifier.py` avec le Python système puis avec celui de `.venv`. Comparez les chemins affichés et la valeur du test. La [documentation de venv](https://docs.python.org/3.13/library/venv.html) et le [guide des environnements virtuels](https://docs.python.org/3.13/tutorial/venv.html) précisent les options disponibles.
