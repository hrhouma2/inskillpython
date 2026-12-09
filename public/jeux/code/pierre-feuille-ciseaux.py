"""Rock, paper, scissors: rules and scores are calculated in Python."""
import random


class Game:
    choices = ("rock", "paper", "scissors")
    beats = {"rock": "scissors", "paper": "rock", "scissors": "paper"}

    def __init__(self):
        self.rounds = 0
        self.player_score = 0
        self.computer_score = 0
        self.player = None
        self.computer = None
        self.status = "ready"

    def move(self, value):
        if value not in self.choices:
            return self.snapshot()
        self.player = value
        self.computer = random.choice(self.choices)
        self.rounds += 1
        if self.player == self.computer:
            self.status = "draw"
        elif self.beats[self.player] == self.computer:
            self.status = "win"
            self.player_score += 1
        else:
            self.status = "loss"
            self.computer_score += 1
        return self.snapshot()

    def snapshot(self):
        return {"status": self.status, "rounds": self.rounds,
                "player": self.player, "computer": self.computer,
                "player_score": self.player_score,
                "computer_score": self.computer_score, "done": False}


if __name__ == "__main__":
    game = Game()
    print("Type rock, paper, scissors, or quit.")
    while True:
        value = input("Your choice: ").strip().lower()
        if value == "quit":
            break
        print(game.move(value))
