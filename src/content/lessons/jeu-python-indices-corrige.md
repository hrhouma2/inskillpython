---
title: "Un jeu Python à 14 jetons avec indices et corrigés"
description: "Simulez une partie en Python, trouvez le coup gagnant et testez votre stratégie contre un robot gourmand. Quatre exercices avec code et résultats vérifiables."
category: exercices
label: "Atelier · Jeu de logique"
minutes: 25
order: 24
published: 2026-12-26
updated: 2026-12-26
related: ["boucle-for-python", "exercices-python-debutant"]
---
Avec six jetons devant vous, en prendre trois semble une bonne idée. Essayez avec six morceaux de papier et un ami. Chacun enlève un, deux ou trois jetons à son tour. Qui prend le dernier gagne. Si vous commencez par trois, que peut faire votre adversaire ?

A commence chaque partie. Les quatre programmes Python 3 sont indépendants. Exécutez-les dans des fichiers séparés, sans saisie ni installation de bibliothèque. Au besoin, révisez les [boucles](/cours/boucles-python/) et les [fonctions](/cours/fonctions-python/).

## 1. Rejouer une partie sur papier

Cette fois, partez de 14. Les joueurs retirent successivement `2, 3, 1, 1, 3, 2, 2` jetons. Notez le joueur, le retrait et le stock restant à chaque tour. Qui termine ? Que se passe-t-il si le dernier retrait passe à 3 ?

<details><summary>Voir la trace et repérer le coup interdit</summary>

```python
left = 14
moves = (2, 3, 1, 1, 3, 2, 2)
for turn, take in enumerate(moves):
    player = "AB"[turn % 2]
    if not 1 <= take <= min(3, left):
        raise ValueError((player, left, take))
    left -= take
    print(player, take, left)

assert left == 0
```

```text
A 2 12
B 3 9
A 1 8
B 1 7
A 3 4
B 2 2
A 2 0
```

`enumerate` numérote les tours à partir de zéro. Le reste de la division par 2 vaut tour à tour 0 et 1, ce qui sélectionne A puis B. À la dernière ligne, A prend les deux jetons restants. Si vous remplacez le dernier 2 par 3, la vérification déclenche `ValueError` avant la soustraction. Le stock ne devient jamais négatif.

</details>

## 2. Trouver la règle cachée

Avec 1, 2 ou 3 jetons, vous pouvez tout prendre. Avec 4, chacun de vos choix donne la victoire à l’autre au tour suivant. Combien faut-il prendre sur 14 pour lui laisser un tel piège ?

<details><summary>Indice</summary>

Si votre adversaire prend une quantité `k`, cherchez une réponse qui porte à quatre le total de son retrait et du vôtre.

</details>

<details><summary>Vérifier la règle sur les huit premiers stocks</summary>

```python
def choose(left):
    if left < 1:
        raise ValueError(left)
    rest = left % 4
    return rest if rest else 1


for left in range(1, 9):
    take = choose(left)
    assert 1 <= take <= min(3, left)
    print(left, take, left - take)
```

```text
1 1 0
2 2 0
3 3 0
4 1 3
5 1 4
6 2 4
7 3 4
8 1 7
```

Les colonnes indiquent le stock initial, le retrait et le stock transmis. Sur 14, prenez 2 pour laisser 12. Répondez ensuite par `4 - k` à chaque retrait adverse. Les stocks transmis passent de 12 à 8, à 4 puis à 0.

`%` donne le reste de la division. Sur un multiple de 4, ce reste vaut zéro. Retirer zéro bloquerait la partie. La fonction choisit donc 1, un coup légal sans garantie de victoire face à un adversaire parfait.

</details>

## 3. Battre le robot qui prend le maximum

B prend toujours autant de jetons que possible. Testez deux versions de A sur un stock de 6. La première imite B. La seconde applique votre règle. Prédisez ensuite les résultats avec 12 et 14.

<details><summary>Comparer les parties complètes</summary>

```python
def play(start, smart):
    if start < 1:
        raise ValueError(start)
    left = start
    player = "A"
    moves = []
    while left:
        if player == "A" and smart:
            take = left % 4 or 1
        else:
            take = min(3, left)
        moves.append(take)
        left -= take
        if left == 0:
            return player, moves
        player = "B" if player == "A" else "A"


for start, smart, expected in [(6, False, "B"), (6, True, "A"),
                               (12, True, "B"), (14, True, "A")]:
    winner, moves = play(start, smart)
    assert winner == expected
    print(start, winner, moves)
```

```text
6 B [3, 3]
6 A [2, 3, 1]
12 B [1, 3, 1, 3, 1, 3]
14 A [2, 3, 1, 3, 1, 3, 1]
```

Lisez chaque ligne dans cet ordre — stock, vainqueur, suite des retraits. Sur 6, prendre seulement 2 permet de récupérer le dernier jeton. Sur 12, A commence déjà dans un piège et B le maintient. Le test de fin intervient avant le changement de joueur. Inversez ces deux opérations et le perdant sera annoncé vainqueur.

</details>

## 4. Vérifier la stratégie sans utiliser la formule

Autorisez maintenant les retraits de 1 à 4 jetons. Recherchez les départs perdants jusqu’à 20. Construisez la réponse à partir de zéro, sans employer `%`. Une position est gagnante si au moins un coup transmet une position perdante.

<details><summary>Voir le contrôle indépendant</summary>

```python
def find_traps(limit):
    winning = [False]
    for left in range(1, 21):
        can_win = False
        for take in range(1, min(limit, left) + 1):
            if not winning[left - take]:
                can_win = True
                break
        winning.append(can_win)
    return [n for n in range(1, 21) if not winning[n]]


assert find_traps(3) == [4, 8, 12, 16, 20]
assert find_traps(4) == [5, 10, 15, 20]
print(find_traps(3))
print(find_traps(4))
```

```text
[4, 8, 12, 16, 20]
[5, 10, 15, 20]
```

`winning[0]` vaut `False` car le joueur précédent a pris le dernier jeton. Pour un stock de 5 avec la nouvelle règle, chaque coup laisse 1, 2, 3 ou 4 à l’adversaire. Il gagne immédiatement. Le bon cycle passe donc à 5.

Retirez le `+ 1` de la boucle intérieure et relancez le test. La borne supérieure de `range` est exclue. Avec un seul jeton, la boucle ne teste alors aucun retrait. Remettez la borne, puis essayez une limite de 2. Vous devez retrouver `[3, 6, 9, 12, 15, 18]`.

</details>

Pour continuer, consultez la [documentation de range](https://docs.python.org/3/tutorial/controlflow.html#the-range-function) et les [opérateurs arithmétiques Python](https://docs.python.org/3/reference/expressions.html#binary-arithmetic-operations), puis explorez les [autres jeux Python](/jeux/).
