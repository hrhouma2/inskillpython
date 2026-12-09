"""Guess a number. The same Game class powers the browser and the terminal."""
import random


class Game:
    def __init__(self):
        self.secret = random.randint(1, 100)
        self.attempts = 0
        self.status = "ready"
        self.history = []

    def move(self, value):
        if self.status == "win":
            return self.snapshot()
        try:
            number = int(str(value))
        except ValueError:
            self.status = "invalid"
            return self.snapshot()
        if not 1 <= number <= 100:
            self.status = "invalid"
            return self.snapshot()
        self.attempts += 1
        self.status = "higher" if number < self.secret else "lower"
        if number == self.secret:
            self.status = "win"
        self.history.append(number)
        return self.snapshot()

    def snapshot(self):
        return {"status": self.status, "attempts": self.attempts,
                "history": self.history, "done": self.status == "win"}


if __name__ == "__main__":
    game = Game()
    print("Guess the number from 1 to 100.")
    while not game.snapshot()["done"]:
        result = game.move(input("Your guess: "))
        print(result["status"], "| Attempts:", result["attempts"])
