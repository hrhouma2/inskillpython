---
title: Boucle for Python — trois exercices corrigés
description: Pratiquez la boucle for en Python avec trois exercices progressifs. Affichez une liste, calculez un total et parcourez un CSV avec indices et corrigés.
category: exercices
label: Exercices · Boucle for
minutes: 20
order: 9
published: 2026-12-09
updated: 2026-12-26
related: [boucles-python, lire-csv-point-virgule-python]
---
Ces exercices utilisent la bibliothèque standard de Python 3. Créez un fichier `.py` et essayez chaque défi avant d’ouvrir le corrigé. Si la syntaxe vous échappe, revoyez la [leçon sur les boucles](/cours/boucles-python/).

## Exercice 1 — afficher chaque prénom

À l’entrée d’un atelier, quatre inscriptions arrivent dans cet ordre. Imprimez un badge numéroté par prénom renseigné. Ignorez les blancs et gardez les homonymes. Quel numéro portera Jo ?

`[" Ana ", "  ", "Jo", "Ana"]`

<details><summary>Un indice</summary>

Nettoyez le prénom avec `strip()` avant de décider si le compteur doit avancer.

</details>

<details><summary>Voir le corrigé expliqué</summary>

```python
prenoms = [" Ana ", "  ", "Jo", "Ana"]
numero = 0
for brut in prenoms:
    prenom = brut.strip()
    if prenom:
        numero += 1
        print(numero, prenom)
```

```text
1 Ana
2 Jo
3 Ana
```

Jo reçoit le badge 2. Le deuxième champ ne contient que des espaces. Si Jo reçoit le 3, votre compteur mesure les lignes lues. Avancez-le uniquement quand un badge est émis. Deux personnes peuvent s’appeler Ana. Ajoutez une entrée contenant seulement des espaces avant Jo. Si son numéro change, vérifiez que le compteur et l’affichage sont tous deux dans la condition.

</details>

## Exercice 2 — calculer un total

Une caisse enregistre les quatre ventes de l’accueil. Un client se fait ensuite rembourser 8. Calculez le solde avant et après le retour. Que doit afficher la caisse un jour sans opération ?

`[12, 8, 15, 5]`

<details><summary>Un indice</summary>

Écrivez une [fonction](/cours/fonctions-python/) qui repart de zéro à chaque appel. Un remboursement est un mouvement négatif. Conservez la liste de départ pour vérifier les deux situations.

</details>

<details><summary>Voir le corrigé expliqué</summary>

```python
def solde(mouvements):
    total = 0
    for montant in mouvements:
        total += montant
    return total


ventes = [12, 8, 15, 5]
print(solde(ventes))
print(solde(ventes + [-8]))
assert solde(ventes) == 40
assert solde(ventes + [-8]) == 32
assert solde([]) == 0
assert solde([-8]) == -8
```

```text
40
32
```

Le solde passe par `12 → 20 → 35 → 40 → 32`. Si vous obtenez −8 à la fin, vérifiez où le total est remis à zéro. Si vous obtenez 48, vérifiez le signe du retour. La liste vide et le remboursement seul ont chacun leur propre test.

</details>

## Exercice 3 — compter les unités d’un CSV

La caisse indique deux lignes de vente. L’équipe doit-elle préparer deux articles ou cinq ? Décompressez le ZIP de cette leçon avant de commencer. Gardez [ventes.csv](/exemples/ventes.csv) à côté de `exemple-03.py`. Calculez le nombre d’unités, sans tenir compte du prix.

<details><summary>Un indice</summary>

Le [tutoriel CSV](/tutoriels/lire-csv-point-virgule-python/) explique le séparateur. Additionnez les valeurs de `quantite` après conversion en entiers.

</details>

<details><summary>Voir le corrigé expliqué</summary>

```python
import csv
from pathlib import Path


def compter(lignes):
    unites = 0
    for ligne in csv.DictReader(lignes, delimiter=";"):
        unites += int(ligne["quantite"])
    return unites


test = ["produit;quantite", "A;2", "B;3"]
assert compter(test) == 5
assert compter(test + ["C;4"]) == 9
assert compter(test + ["C;0"]) == 5

chemin = Path(__file__).with_name("ventes.csv")
with chemin.open(encoding="utf-8-sig", newline="") as fichier:
    print(compter(fichier))
```

```text
5
```

Deux carnets et trois stylos donnent cinq articles. Les assertions vérifient de petites données indépendantes. Le dernier appel lit le vrai fichier. Vous pouvez donc modifier votre copie sans rendre les tests de référence faux.

</details>

## Vérifier votre compréhension

Ajoutez la ligne ci-dessous à la fin du CSV, sauvegardez et relancez le script. Vous devez obtenir 9. Remplacez ensuite le 4 par 0. Le résultat revient à 5, même si le fichier contient toujours trois lignes de vente.

`gomme;4;0.80`

Si le résultat reste à 5 dès le premier essai, ajoutez `print(chemin)` après la définition de `chemin` pour vérifier quel fichier vous modifiez. Une erreur `KeyError` sur `quantite` invite à comparer l’en-tête et le séparateur du fichier avec le code.
