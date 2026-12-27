---
title: "Liste ou tuple en Python ? Le ticket de caisse qui change"
description: "Pourquoi un ticket de 800 centimes affiche-t-il 475 après une copie ? Reproduisez le bug, figez chaque ligne du panier et testez le cas d’une promotion."
category: tutoriels
label: "Atelier · Copies et panier"
minutes: 16
order: 23
published: 2026-12-26
updated: 2026-12-26
related: [liste-ou-tuple-python, mini-projet-notes-json-python]
---
Hier, la caisse affichait **800 centimes**. Ce matin, le même ticket en indique **475**. Vous n’avez pourtant modifié que le panier du client suivant. Quel objet les deux opérations partagent-elles ?

Chaque ligne contient `[référence, quantité, prix unitaire en centimes]`. Deux articles A à 325 et un B à 150 donnent `2 × 325 + 150 = 800`. Tous les montants restent entiers. Les trois programmes sont indépendants et utilisent Python 3 sans installation supplémentaire.

## 1. Deux gestes pour repérer la copie qui fuit

Avant de lancer le programme, prédisez quelles versions verront la quantité passer de deux à un. Lesquelles verront aussi le nouvel article C ? La [comparaison entre liste et tuple](/tutoriels/liste-ou-tuple-python/) rappelle les opérations possibles sur chaque structure.

```python
def total(rows):
    return sum(qty * cents for sku, qty, cents in rows)


cart = [["A", 2, 325], ["B", 1, 150]]
alias = cart
shallow = cart.copy()
outer_tuple = tuple(cart)

assert total(cart) == 800
assert alias is cart
assert shallow is not cart
assert shallow[0] is outer_tuple[0] is cart[0]

cart[0][1] = 1
cart.append(["C", 1, 50])

print(total(alias), total(shallow), total(outer_tuple))
assert [len(x) for x in (alias, shallow, outer_tuple)] == [3, 2, 2]
```

```text
525 475 475
```

- **525** pour `alias`. C’est le même panier sous un autre nom. La quantité a changé et C est arrivé.
- **475** pour `shallow`. La liste extérieure est neuve, donc elle ne contient pas C. Sa première ligne est toujours celle du panier, avec un seul A.
- **475** pour `outer_tuple`. Le tuple garde ses deux références. La première désigne une liste dont la quantité vient de changer.

Si votre test se limite à `append`, les deux dernières solutions semblent fonctionner. La modification de `cart[0][1]` révèle le partage. `==` compare les valeurs. Ici, `is` permet de vérifier que l’on regarde précisément la même ligne.

## 2. Figer les valeurs au moment du paiement

Le panier reste une liste pendant les achats. À la validation, construisez une ligne par article avec une référence textuelle et deux entiers. Regroupez ces lignes dans un autre tuple. Vous pouvez alors réutiliser le panier et relire exactement les quantités et les prix enregistrés.

```python
def snapshot(cart):
    lines = []
    for n, row in enumerate(cart, start=1):
        if type(row) not in (list, tuple) or len(row) != 3:
            raise ValueError(f"row {n}: expected 3 fields")
        sku, qty, cents = row
        if type(sku) is not str or not sku.strip():
            raise ValueError(f"row {n}: sku")
        if type(qty) is not int or qty < 1:
            raise ValueError(f"row {n}: qty")
        if type(cents) is not int or cents < 0:
            raise ValueError(f"row {n}: cents")
        lines.append((sku.strip(), qty, cents))
    return tuple(lines)


def total(rows):
    return sum(qty * cents for sku, qty, cents in rows)


cart = [["A", 2, 325], ["B", 1, 150]]
receipt = snapshot(cart)
cart[0][1] = 1
cart.append(["C", 1, 50])

assert receipt == (("A", 2, 325), ("B", 1, 150))
print(total(receipt), total(cart))
assert total(snapshot([])) == 0
assert snapshot([[" G ", 1, 0]]) == (("G", 1, 0),)

for bad in [["A", 1], [" ", 1, 5], ["A", True, 5],
            ["A", 0, 5], ["A", 1, -1], ["A", 1, 1.5]]:
    try:
        snapshot([bad])
    except ValueError:
        continue
    raise AssertionError(bad)
```

```text
800 525
```

Le premier nombre correspond au ticket, le second au panier modifié. L’assertion sur `receipt` vérifie aussi le détail. Un total juste pourrait masquer deux lignes erronées qui se compensent.

**Pourquoi accepter un prix nul et refuser une quantité nulle ?** Cette caisse admet les cadeaux. Pour retirer un article, on enlève sa ligne. Le panier vide vaut zéro lors d’une simulation. Le contrôle exact du type écarte `True`, qui vaudrait un en arithmétique Python. Une erreur comme `row 2: cents` vous invite à contrôler le troisième champ de la deuxième ligne.

## 3. Défi — deux prix pour la même référence

Le ticket suivant comporte deux A à 325, puis un troisième A en promotion à 200 et un B à 150. Aujourd’hui, le catalogue affiche 400 pour A et 150 pour B. Calculez le montant payé, le prix actuel du même panier et l’écart. Conservez les trois lignes pour justifier le résultat.

<details><summary>Voir le calcul et diagnostiquer un total de 750</summary>

```python
def subtotals(receipt):
    amounts = {}
    for sku, qty, cents in receipt:
        amounts[sku] = amounts.get(sku, 0) + qty * cents
    return amounts


receipt = (("A", 2, 325), ("A", 1, 200), ("B", 1, 150))
catalog = {"A": 400, "B": 150}

by_sku = subtotals(receipt)
paid = sum(by_sku.values())
today = sum(qty * catalog[sku] for sku, qty, _ in receipt)

assert by_sku == {"A": 850, "B": 150}
assert subtotals(()) == {}
print(paid, today, today - paid)

catalog["A"] = 999
revised = sum(qty * catalog[sku] for sku, qty, _ in receipt)
assert (today, revised) == (1350, 3147)
assert sum(subtotals(receipt).values()) == 1000
```

```text
1000 1350 350
```

Les A ont coûté `650 + 200 = 850`. Avec B, le client a payé `1 000`. Au tarif actuel, les trois A coûtent `1 200` à eux seuls. Si vous obtenez `750`, vous avez peut-être appliqué le dernier prix de A aux trois unités. Additionnez le montant de chaque ligne avant de regrouper les articles. Le dernier test modifie le catalogue une deuxième fois pour vérifier l’indépendance du calcul.

</details>

## 4. Quelle copie garder dans votre application ?

Pour simuler une remise en modifiant librement les lignes de ce panier, `copy.deepcopy(cart)` donne une copie indépendante qui reste modifiable. Pour relire un achat, `snapshot` ne conserve que les valeurs nécessaires. Si vous ajoutez une liste de personnalisations dans une ligne, convertissez-la aussi en tuple de chaînes au moment de la vente.

Le ticket en mémoire disparaît à la fermeture du programme. Pour le conserver, exportez ses lignes avec le [projet d’écriture et de relecture JSON](/tutoriels/mini-projet-notes-json-python/). Un tableau JSON revient sous forme de liste avec `json.loads`. Passez les lignes relues à `snapshot` pour retrouver les contrôles et les tuples.

La documentation Python détaille [les copies superficielles et profondes](https://docs.python.org/3/library/copy.html) ainsi que [l’identité et la valeur des objets](https://docs.python.org/3/reference/datamodel.html#objects-values-and-types).
