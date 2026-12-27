"""Check the published Python rules, terminal files, and optional desktop UI."""
import argparse
import ast
import copy
import importlib.util
import itertools
from pathlib import Path
from unittest.mock import patch

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--gui', action='store_true', help='Also exercise a real Tk window on a desktop')
options = parser.parse_args()
directory = Path(__file__).resolve().parents[1] / 'public/jeux/code'


def module(name):
    filename = directory / f'{name}.py'
    ast.parse(filename.read_text(encoding='utf-8'))
    spec = importlib.util.spec_from_file_location(name.replace('-', '_'), filename)
    loaded = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(loaded)
    return loaded


number = module('plus-ou-moins')
game = number.Game()
assert 1 <= game.secret <= 100
game.secret = 42
for invalid in ('', 'no', '1.5', '-1', '0', '101', '1e2'):
    assert game.move(invalid)['status'] == 'invalid'
    assert game.attempts == 0
assert game.move('20')['status'] == 'higher'
assert game.move('80')['status'] == 'lower'
assert game.move('42')['status'] == 'win'
assert game.snapshot()['attempts'] == 3
assert game.snapshot()['history'] == [20, 80, 42]
assert game.move('41')['attempts'] == 3
assert 'secret' not in game.snapshot()
assert number.Game().snapshot()['attempts'] == 0

rps = module('pierre-feuille-ciseaux')
for player, computer in itertools.product(rps.Game.choices, repeat=2):
    game = rps.Game()
    with patch.object(rps.random, 'choice', return_value=computer):
        result = game.move(player)
    expected = 'draw' if player == computer else 'win' if game.beats[player] == computer else 'loss'
    assert result['status'] == expected
    assert result['rounds'] == 1
    assert result['player_score'] == (expected == 'win')
    assert result['computer_score'] == (expected == 'loss')
game = rps.Game()
for value in ('rock', 'paper', 'scissors') * 30:
    game.move(value)
assert game.rounds == 90
assert game.player_score + game.computer_score <= 90
assert game.move('invalid')['rounds'] == 90

ttt = module('morpion')
session = ttt.Game()
initial = session.snapshot()
session.move(0)
assert initial['board'] == [''] * 9
for reply in (7, 8):
    session = ttt.Game()
    for cell in (1, 2, 7):
        session.move(cell - 1)
    assert session.board == ['X', 'X', 'O', 'O', 'O', '', 'X', '', '']
    losing = copy.deepcopy(session)
    assert losing.move(7)['status'] == 'O'
    with patch.object(ttt.random, 'choice', return_value=reply):
        session.move(5)
    assert session.move(session.board.index(''))['status'] == 'draw'

for line in ttt.Game.lines:
    for symbol in ('X', 'O'):
        game = ttt.Game()
        for index in line:
            game.board[index] = symbol
        assert game.winner() == symbol
game = ttt.Game()
game.board = ['O', 'O', '', 'X', 'X', '', '', '', '']
assert game.computer_move() == 2
game.board = ['X', 'X', '', '', 'O', '', '', '', '']
assert game.computer_move() == 2
assert ttt.Game().computer_move() == 4
game = ttt.Game()
for value in (-1, 9, '0', None, True):
    assert game.move(value)['board'] == [''] * 9

# Walk every player choice against a reproducible legal computer strategy.
seen = set()
pending = [ttt.Game()]
while pending:
    game = pending.pop()
    key = tuple(game.board)
    if key in seen:
        continue
    seen.add(key)
    if game.status != 'ready':
        before = list(game.board)
        game.move(0)
        assert game.board == before
        continue
    for index, cell in enumerate(game.board):
        if not cell:
            child = copy.deepcopy(game)
            with patch.object(ttt.random, 'choice', side_effect=lambda choices: choices[0]):
                result = child.move(index)
            assert child.board[index] == 'X'
            assert child.board.count('X') in (child.board.count('O'), child.board.count('O') + 1)
            assert result['status'] == child.winner()
            assert result['done'] == (child.winner() != 'ready')
            pending.append(child)

# Test the Tkinter validation function without requiring a display in CI.
tk_source = (directory / 'tkinter-plus-ou-moins.py').read_text(encoding='utf-8')
tree = ast.parse(tk_source)
function = next(node for node in tree.body if isinstance(node, ast.FunctionDef) and node.name == 'compare_guess')
scope = {}
exec(compile(ast.Module(body=[function], type_ignores=[]), str(directory / 'tkinter-plus-ou-moins.py'), 'exec'), scope)
compare = scope['compare_guess']
for value, expected in [('abc', 'invalid'), ('0', 'invalid'), ('101', 'invalid'), ('5.2', 'invalid'), ('20', 'higher'), ('80', 'lower'), ('42', 'win')]:
    assert compare(42, value) == expected

if options.gui:
    desktop = module('tkinter-plus-ou-moins')
    root = desktop.tk.Tk()
    root.withdraw()
    try:
        app = desktop.NumberGame(root)
        app.secret = 42
        app.entry.insert(0, 'bad')
        app.submit.invoke()
        assert app.attempts == 0
        app.entry.delete(0, desktop.tk.END)
        app.entry.insert(0, '20')
        app.submit.invoke()
        assert app.attempts == 1 and 'Higher' in app.message.get()
        app.entry.delete(0, desktop.tk.END)
        app.entry.insert(0, '42')
        app.submit.invoke()
        root.update()
        assert app.done and app.attempts == 2
        assert app.entry.instate(['disabled']) and app.submit.instate(['disabled'])
        app.reset()
        assert not app.done and app.attempts == 0 and app.entry.instate(['!disabled'])
    finally:
        root.destroy()

print(f'3 jeux Python validés, {len(seen)} grilles explorées, validation Tkinter' + (' et fenêtre Tk réelle vérifiées.' if options.gui else ' vérifiée.'))
