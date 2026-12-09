---
title: Installer Python et lancer son premier programme
description: Installez Python sur Windows, macOS ou Linux, vérifiez la version et lancez votre premier fichier .py depuis le terminal.
category: cours
label: Leçon 01 · Installation
minutes: 8
order: 1
published: 2026-12-09
updated: 2026-12-09
related: [variables-types-python, indentation-python, environnement-virtuel-python]
---
Python est un langage de programmation qui permet d’écrire des scripts, d’automatiser des tâches et de travailler avec des données. Pour commencer, vous avez besoin de l’interpréteur Python et d’un éditeur de texte. L’interpréteur exécute votre programme.

## Installer Python sur votre système

Sur **Windows**, suivez la méthode proposée sur le site officiel de Python. Si vous utilisez l’installateur classique, activez l’option d’ajout au `PATH` lorsqu’elle est proposée. Le gestionnaire d’installation Python peut aussi fournir les commandes `python` et `py`. Fermez puis rouvrez le terminal après l’installation.

Sur **macOS**, téléchargez la version Python 3 proposée par python.org. L’installateur place un interpréteur utilisable avec la commande `python3`. Gardez les fichiers fournis par le système en place.

Sur **Linux**, Python 3 est souvent présent. Vérifiez d’abord sa disponibilité. Si nécessaire, installez le paquet `python3` avec le gestionnaire de votre distribution. Sur Ubuntu ou Debian, vous pouvez utiliser `sudo apt install python3` après avoir actualisé la liste des paquets.

Les instructions détaillées et les installateurs se trouvent dans la [documentation officielle d’installation de Python](https://docs.python.org/fr/3/using/index.html).

## Vérifier l’installation

Dans PowerShell sous Windows, essayez la commande suivante.

```shell
py --version
```

Sous macOS et Linux, utilisez généralement celle-ci.

```shell
python3 --version
```

Le terminal doit afficher `Python 3` suivi d’un numéro de version. Si la commande est introuvable, rouvrez le terminal et vérifiez la méthode d’installation. Selon votre configuration, `python --version` peut également fonctionner.

## Créer un fichier Python

Créez un dossier `mes-programmes`, puis un fichier `bonjour.py` dans ce dossier. Utilisez un éditeur de texte brut comme IDLE, fourni avec certaines installations de Python, ou un éditeur de code de votre choix. Vérifiez que le fichier porte bien l’extension `.py`.

Écrivez ce programme et enregistrez le fichier.

```python
prenom = "Sam"
print(f"Bonjour {prenom} !")
```

La première ligne associe le texte `Sam` au nom `prenom`. La deuxième affiche un message qui contient ce prénom.

## Exécuter le programme

Ouvrez un terminal dans le dossier qui contient `bonjour.py`. Sous Windows, lancez `py bonjour.py`. Sous macOS ou Linux, lancez `python3 bonjour.py`.

Le résultat attendu est `Bonjour Sam !`. Le terminal revient ensuite à son invite de commande. Votre programme s’est terminé.

Si Python annonce qu’il ne trouve pas le fichier, vérifiez votre dossier courant et le nom du fichier. Si votre éditeur n’a pas enregistré les dernières modifications, Python exécutera la version enregistrée sur le disque.

## À vous de modifier le programme

Remplacez `Sam` par votre prénom, enregistrez puis relancez la même commande. Ajoutez ensuite une deuxième instruction `print` pour afficher ce que vous souhaitez apprendre.

Vous savez maintenant créer, enregistrer et exécuter un fichier Python. Continuez avec les [variables et les types de données](/cours/variables-types-python/) pour comprendre comment votre programme mémorise des valeurs.
