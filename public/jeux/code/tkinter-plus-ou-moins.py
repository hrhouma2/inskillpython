"""A desktop Tkinter game. Run with: python tkinter-plus-ou-moins.py"""
import random
import tkinter as tk
from tkinter import ttk


def compare_guess(secret, text):
    try:
        number = int(text)
    except ValueError:
        return "invalid"
    if not 1 <= number <= 100:
        return "invalid"
    if number == secret:
        return "win"
    return "higher" if number < secret else "lower"


class NumberGame:
    def __init__(self, root):
        self.root = root
        root.title("Python - Guess the number")
        root.resizable(False, False)
        frame = ttk.Frame(root, padding=24)
        frame.grid()
        ttk.Label(frame, text="Guess a number from 1 to 100").grid(row=0, column=0, columnspan=2, pady=8)
        self.entry = ttk.Entry(frame, width=18)
        self.entry.grid(row=1, column=0, padx=6, pady=8)
        self.submit = ttk.Button(frame, text="Check", command=self.guess)
        self.submit.grid(row=1, column=1, padx=6, pady=8)
        self.message = tk.StringVar()
        ttk.Label(frame, textvariable=self.message).grid(row=2, column=0, columnspan=2, pady=8)
        ttk.Button(frame, text="New game", command=self.reset).grid(row=3, column=0, columnspan=2, pady=8)
        root.bind("<Return>", lambda event: self.guess())
        self.reset()

    def reset(self):
        self.secret = random.randint(1, 100)
        self.attempts = 0
        self.done = False
        self.entry.configure(state="normal")
        self.submit.configure(state="normal")
        self.entry.delete(0, tk.END)
        self.message.set("Your turn!")
        self.entry.focus_set()

    def guess(self):
        if self.done:
            return
        status = compare_guess(self.secret, self.entry.get())
        if status == "invalid":
            self.message.set("Enter an integer from 1 to 100.")
            return
        self.attempts += 1
        messages = {"higher": "Higher!", "lower": "Lower!", "win": "You found it!"}
        self.message.set(f"{messages[status]}  Attempts: {self.attempts}")
        if status == "win":
            self.done = True
            self.entry.configure(state="disabled")
            self.submit.configure(state="disabled")
        else:
            self.entry.select_range(0, tk.END)
            self.entry.focus_set()


if __name__ == "__main__":
    root = tk.Tk()
    NumberGame(root)
    root.mainloop()
