"""Tic-tac-toe: X is the player, O is a simple Python opponent."""
import random


class Game:
    lines = ((0, 1, 2), (3, 4, 5), (6, 7, 8),
             (0, 3, 6), (1, 4, 7), (2, 5, 8),
             (0, 4, 8), (2, 4, 6))

    def __init__(self):
        self.board = [""] * 9
        self.status = "ready"

    def winner(self):
        for a, b, c in self.lines:
            if self.board[a] and self.board[a] == self.board[b] == self.board[c]:
                return self.board[a]
        return "draw" if all(self.board) else "ready"

    def computer_move(self):
        free = [i for i, cell in enumerate(self.board) if not cell]
        # First win, then block X, then prefer the center.
        for symbol in ("O", "X"):
            for index in free:
                self.board[index] = symbol
                wins = self.winner() == symbol
                self.board[index] = ""
                if wins:
                    return index
        return 4 if 4 in free else random.choice(free)

    def move(self, value):
        if self.status != "ready" or type(value) is not int:
            return self.snapshot()
        if not 0 <= value < 9 or self.board[value]:
            return self.snapshot()
        self.board[value] = "X"
        self.status = self.winner()
        if self.status == "ready":
            self.board[self.computer_move()] = "O"
            self.status = self.winner()
        return self.snapshot()

    def snapshot(self):
        return {"board": self.board.copy(), "status": self.status,
                "done": self.status != "ready"}


if __name__ == "__main__":
    game = Game()
    while not game.snapshot()["done"]:
        for row in range(0, 9, 3):
            print(" | ".join(game.board[i] or str(i + 1) for i in range(row, row + 3)))
        try:
            index = int(input("Choose a cell (1-9): ")) - 1
        except EOFError:
            break
        except ValueError:
            print("Enter an integer from 1 to 9.")
            continue
        if not 0 <= index < 9 or game.board[index]:
            print("Choose an empty cell from 1 to 9.")
            continue
        game.move(index)
    print(game.snapshot())
