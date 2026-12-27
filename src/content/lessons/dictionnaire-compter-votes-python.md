---
title: "Dictionnaire Python — compter des votes et gérer les égalités"
description: "Six bulletins, deux couleurs et trois voix perdues. Suivez le compteur ligne par ligne avec dict.get, puis testez une égalité et un vote entièrement blanc."
category: tutoriels
label: "Tutoriel · Dépouillement"
minutes: 14
order: 25
published: 2026-12-26
updated: 2026-12-26
related: [dictionnaires-python, parcourir-dictionnaire-python]
---
Le club choisit la couleur de ses maillots. Six réponses arrivent et le premier programme annonce un match nul, une voix partout. Pourtant, vous avez lu « Blue » dès le début et à la fin. Où sont passées les autres voix ?

## Définir ce qui compte comme un vote

Chaque élément de la liste est une chaîne de caractères et représente une réponse distincte. Deux personnes peuvent choisir la même couleur. Gardez donc les répétitions. Ignorez les réponses vides, y compris celles qui ne contiennent que des espaces.

Dans le [dictionnaire Python](/cours/dictionnaires-python/), la clé désigne la couleur et la valeur donne son nombre de voix. `strip()` retire les espaces aux extrémités. `casefold()` permet de comparer sans tenir compte de la casse. Ainsi, `" blue "` rejoint `"Blue"` sous la clé `"blue"`. Le club accepte les réponses libres. Aucune traduction automatique ne regroupe `"Blue"` et `"Bleu"`.

Les trois fichiers du ZIP se lancent séparément. Avant d’exécuter le premier, comptez les bulletins valides à la main.

## Retrouver les trois voix perdues

```python
votes = ["Blue", "Red", " blue ", "", "RED", "Blue"]
scores = {}

for vote in votes:
    cle = vote.strip().casefold()
    if not cle:
        continue
    scores[cle] = 1

print(scores)
print(sum(scores.values()))
```

```text
{'blue': 1, 'red': 1}
2
```

Ce programme tourne sans erreur. Mais à la troisième ligne de données, `scores[cle] = 1` remplace le 1 de `blue` par un autre 1. Les cinquième et sixième réponses subissent le même sort. On peut lire les couleurs présentes, mais leur fréquence a disparu.

Un contrôle rapide distingue les deux mesures. `len(scores)` donne le nombre de couleurs. `sum(scores.values())` devrait donner le nombre de bulletins acceptés, soit cinq ici. Si tous les participants avaient choisi des couleurs différentes, le défaut serait passé inaperçu.

## Lire le compteur avant de l’augmenter

```python
votes = ["Blue", "Red", " blue ", "", "RED", "Blue"]
scores = {}

for ligne, vote in enumerate(votes, start=1):
    cle = vote.strip().casefold()
    if not cle:
        continue
    avant = scores.get(cle, 0)
    scores[cle] = scores.get(cle, 0) + 1
    print(ligne, cle, avant, "->", scores[cle])

print(scores)
assert scores == {"blue": 3, "red": 2}
assert sum(scores.values()) == 5
```

```text
1 blue 0 -> 1
2 red 0 -> 1
3 blue 1 -> 2
5 red 1 -> 2
6 blue 2 -> 3
{'blue': 3, 'red': 2}
```

Lisez `3 blue 1 -> 2` comme une ligne du registre. Le troisième bulletin va au bleu, qui passe de une à deux voix. Le numéro 4 manque parce que `continue` saute la réponse vide. `enumerate` conserve le numéro du bulletin d’origine.

À la première rencontre, `scores.get(cle, 0)` fournit zéro sans ajouter la clé. Python évalue la partie droite, ajoute un et range le résultat dans le dictionnaire. La variable `avant` sert à montrer l’évolution. Puisqu’elle contient déjà la valeur lue, vous pouvez aussi écrire `scores[cle] = avant + 1`. Avec `scores[cle] += 1` sur une clé absente, vous obtiendriez une `KeyError`.

## Défi — que doit annoncer le club ?

Deux réponses supplémentaires arrivent, `" red "` et `"  "`. Combien de voix sont valides maintenant ? Le club veut afficher toutes les couleurs en tête, dans le même ordre même si on dépouille le rouge en premier. Prévoyez aussi le résultat si tout le monde vote blanc.

<details><summary>Voir le dépouillement, le programme complet et ses tests</summary>

Le rouge gagne une voix. Les blancs ne changent aucun total. Il reste six votes valides, trois pour chaque couleur. Sur un vote entièrement blanc, aucune couleur ne peut gagner.

```python
def compter(votes):
    scores = {}
    for vote in votes:
        cle = vote.strip().casefold()
        if cle:
            scores[cle] = scores.get(cle, 0) + 1
    return scores


def gagnants(scores):
    if not scores:
        return []
    maximum = max(scores.values())
    return sorted(cle for cle, n in scores.items() if n == maximum)


votes = ["Blue", "Red", " blue ", "", "RED", "Blue"]
scores = compter(votes)
egalite = compter(votes + [" red ", "  "])
vide = compter(["", "   "])

for resultat in (scores, egalite, vide):
    print(resultat, gagnants(resultat))

assert gagnants(scores) == ["blue"]
assert egalite == {"blue": 3, "red": 3}
assert gagnants(egalite) == ["blue", "red"]
assert gagnants(compter(["Red"] + votes)) == ["blue", "red"]
assert gagnants(vide) == []
assert compter([]) == {}
assert compter(["Blue", "Blue", "BLUE"]) == {"blue": 3}
assert compter(["Blue", "Bleu"]) == {"blue": 1, "bleu": 1}
```

```text
{'blue': 3, 'red': 2} ['blue']
{'blue': 3, 'red': 3} ['blue', 'red']
{} []
```

`compter` construit un nouveau dictionnaire à chaque appel. `gagnants` s’arrête avant `max` lorsque ce dictionnaire est vide. Sinon, on cherche le meilleur score puis on garde chaque paire de `items()` qui atteint ce score. `sorted` fixe l’ordre d’affichage sans donner de priorité à une couleur.

Essayez `max(scores, key=scores.get)` sur les deux dépouillements à égalité. Vous obtiendrez une seule clé, la première rencontrée parmi les meilleures. Le test qui commence par `["Red"]` révèle pourquoi ce raccourci serait injuste.

</details>

## Adapter la règle à votre club

Si le formulaire autorise uniquement le bleu et le rouge, une faute comme `"Bleu"` mérite un signalement. Essayez d’ajouter un compteur de réponses inconnues après le contrôle des blancs. Pour `["Blue", "Bleu", " ", "RED"]`, vérifiez deux votes acceptés, une réponse inconnue et un blanc. La somme de ces trois catégories doit retrouver les quatre réponses reçues.

Pour approfondir, apprenez à [parcourir les paires avec items()](/tutoriels/parcourir-dictionnaire-python/) et consultez la documentation Python sur [casefold](https://docs.python.org/3.13/library/stdtypes.html#str.casefold), [dict.get](https://docs.python.org/3.13/library/stdtypes.html#dict.get) et [max](https://docs.python.org/3.13/library/functions.html#max).
