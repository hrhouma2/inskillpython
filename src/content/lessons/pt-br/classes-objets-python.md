---
title: "Classes e objetos em Python com um exemplo prático"
description: "Crie uma classe Python com class, __init__ e self. Entenda atributos, métodos e dados de cada instância ao construir um acompanhamento de progresso."
category: tutoriels
label: "Tutorial · Orientação a objetos"
minutes: 10
order: 10
published: 2026-12-09
updated: 2026-12-09
related: [fonctions-python, listes-python]
locale: pt-BR
translationKey: classes-objets-python
---
Uma classe descreve um tipo de objeto que você define. Ela agrupa dados, chamados atributos, e operações, chamadas métodos. Uma instância é um objeto criado a partir dessa classe.

Vamos criar a classe `Progression` para acompanhar o progresso de uma pessoa. Cada instância guardará seu nome e sua lista de aulas concluídas. Você já deve conhecer [funções](/pt-br/cours/fonctions-python/) e [listas](/pt-br/cours/listes-python/).

## Criar uma classe e uma instância

```python
class Progression:
    def __init__(self, prenom):
        self.prenom = prenom
        self.lecons_terminees = []

progression = Progression("Lina")
print(progression.prenom)
print(progression.lecons_terminees)
```

O resultado contém `Lina` e depois `[]`. `class` define a classe. `Progression("Lina")` cria uma instância. O Python chama `__init__` para inicializar seus dados.

O parâmetro `self` representa a instância atual. Você informa o nome ao chamar a classe, e o Python fornece a instância a `__init__`. `self.prenom` associa o nome àquela instância.

## Adicionar um método

Um método é uma função definida dentro da classe. Ele recebe a instância e pode modificar seu estado.

```python
class Progression:
    def __init__(self, prenom):
        self.prenom = prenom
        self.lecons_terminees = []

    def terminer(self, lecon):
        if lecon not in self.lecons_terminees:
            self.lecons_terminees.append(lecon)

    def nombre_lecons(self):
        return len(self.lecons_terminees)

progression = Progression("Lina")
progression.terminer("Variables")
progression.terminer("Boucles")
progression.terminer("Variables")

print(progression.nombre_lecons())
assert progression.nombre_lecons() == 2
```

O programa mostra `2`. O método `terminer` evita registrar o mesmo título duas vezes. `nombre_lecons` retorna a quantidade de títulos registrados.

Na chamada `progression.terminer("Variables")`, você passa somente o título. O Python fornece automaticamente a instância como primeiro argumento do método.

## Manter os dados de cada instância separados

Nos exemplos, `self.lecons_terminees = []` fica em `__init__`. Assim, cada pessoa recebe sua própria lista.

Se uma lista fosse colocada diretamente no corpo da classe, ela poderia ser compartilhada pelas instâncias. Isso serviria para um dado comum, mas prejudicaria o acompanhamento individual.

Crie duas instâncias para conferir. Conclua uma aula na primeira e veja se a lista da segunda continua vazia.

## Escolher entre uma função e uma classe

Uma função atende a um processamento para o qual você fornece as entradas. Uma classe faz sentido quando várias operações usam e fazem evoluir os mesmos dados. Aqui, registrar e contar aulas diz respeito ao progresso da mesma pessoa.

Comece com um modelo simples. Depois explore encapsulamento, composição e herança quando houver uma necessidade concreta no programa.

## Amplie o exercício

Adicione o método `recommencer` para esvaziar a lista de aulas concluídas. Teste uma progressão vazia, outra com duas aulas e a inclusão repetida do mesmo título.

O [curso de classes de Vincent Archambault-Bouffard, em francês](https://archambaultv.github.io/programmation-python/docs/category/classes), avança para encapsulamento, métodos especiais, herança e composição. A [documentação de classes do Python](https://docs.python.org/pt-br/3.13/tutorial/classes.html) detalha os mecanismos.
