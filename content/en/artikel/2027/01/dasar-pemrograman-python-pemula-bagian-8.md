---
title: "Python Programming Basics for Beginners (Part 8: Mini Project Simple Score Quiz)"
date: 2027-01-02
publishedAt: "2027-01-02T03:00:00Z"
description: "A beginner Python mini project: build a simple score quiz with a list of dicts, loops, conditionals, and functions. Runs in Google Colab."
kelas: "XI"
elemen: "AP"
topik: ["python", "pemrograman", "proyek", "kuis"]
tags: ["informatika-sma", "kelas-xi", "python", "project", "quiz"]
seri:
  id: python-dasar-pemula
  judul: "Python Programming Basics for Beginners"
  bagian: 8
  total: 8
sumber:
  - nama: "Python Documentation - The Python Tutorial"
    url: "https://docs.python.org/3/tutorial/index.html"
    catatan: "official documentation; accessed 2027-01-02"
  - nama: "Python Documentation - Data Structures"
    url: "https://docs.python.org/3/tutorial/datastructures.html"
    catatan: "list and dictionary reference; accessed 2027-01-02"
  - nama: "Python Documentation - random.shuffle"
    url: "https://docs.python.org/3/library/random.html#random.shuffle"
    catatan: "official reference for shuffling a list (optional); accessed 2027-01-02"
  - nama: "Google Colab"
    url: "https://colab.research.google.com/"
    catatan: "interactive practice platform; accessed 2027-01-02"
image: "/images/artikel/dasar-pemrograman-python-pemula-bagian-8/cover.svg"
draft: false
lang: en
---

After [Part 7: Grade App Mini Project](/en/artikel/2026/12/dasar-pemrograman-python-pemula-bagian-7/), you can already combine many concepts into one program. In Part 8 we'll build another small project with a different feel: a **simple score quiz**.

This project is great practice because it uses the core ingredients from the [Python Basics path in Start Here](/en/mulai/): lists, dictionaries, loops, conditionals, functions, and input.

![Illustration of a Python score quiz mini project](/images/artikel/dasar-pemrograman-python-pemula-bagian-8/cover.svg)

*Image: original illustration by Catatan AI dan Informatika Nate.*

## Learning goals

After this practice, you should be able to:

- Store question data in a `list` of `dict`s.
- Show questions one by one with a loop.
- Check user answers with conditionals.
- Calculate a score and show the final result.
- Split a program into simple functions.

## Prerequisites

- You've followed Parts 1–7 (at least variables, if/else, for, list/dict, functions).
- A Google account to open Google Colab (free).

## Tools & materials

- Browser + [Google Colab](https://colab.research.google.com/).
- No Python installation needed on your computer.

## Estimated time

- 30–45 minutes.

## Steps

### Step 1 — Prepare question data

**Do:** create a new Colab cell and type this code.

```python
questions = [
    {
        "question": "What is the capital of Indonesia?",
        "answer": "jakarta"
    },
    {
        "question": "2 + 5 = ?",
        "answer": "7"
    },
    {
        "question": "What is the data type for text in Python called?",
        "answer": "string"
    }
]
```

**Expected result:** no output, but the question data is stored in the `questions` variable.

### Step 2 — Create a function to ask one question

```python
def ask(question, correct_answer):
    user_answer = input(question + " ")
    if user_answer.strip().lower() == correct_answer.lower():
        print("Correct! +10")
        return 10
    else:
        print("Not quite. Answer:", correct_answer)
        return 0
```

**Expected result:** the function is ready; `strip()` removes extra spaces and `lower()` normalizes capitalization.

### Step 3 — Run the quiz with a loop

```python
def run_quiz(question_list):
    score = 0
    for item in question_list:
        score += ask(item["question"], item["answer"])
        print()  # blank line for readability
    return score
```

**Expected result:** the program handles all questions without repeated code.

### Step 4 — Show the final result

```python
def show_result(score, total_questions):
    maximum = total_questions * 10
    print("Final score:", score, "/", maximum)
    if score == maximum:
        print("Great! All correct.")
    elif score >= maximum // 2:
        print("Nice work, keep practicing.")
    else:
        print("Try again, you've got this.")
```

**Expected result:** clear feedback based on the score.

### Step 5 — Put it together and run

```python
final_score = run_quiz(questions)
show_result(final_score, len(questions))
```

**Expected result:** the quiz runs from start to finish, then shows the score.

## Example run

```text
What is the capital of Indonesia? Jakarta
Correct! +10

2 + 5 = ? 7
Correct! +10

What is the data type for text in Python called? string
Correct! +10

Final score: 30 / 30
Great! All correct.
```

## Check your result

- [ ] All questions appear one by one.
- [ ] Correct answers add 10 points.
- [ ] Wrong answers show the correct answer.
- [ ] The final score matches the number of correct answers.
- [ ] The program runs without errors in Colab.

## Troubleshooting

- **`NameError: name 'questions' is not defined`:** run the Step 1 cell first.
- **Correct answer marked wrong:** make sure `lower()`/`strip()` are used (e.g., "Jakarta" vs "jakarta").
- **Quiz ends immediately:** check that `questions` has data and the loop uses `question_list`.
- **Score doesn't increase:** make sure you use `score += ask(...)` and the function returns a number.

## Extension challenge

1. Add 2 new questions to the `questions` list.
2. Shuffle question order with `random.shuffle(questions)` before starting (see the `random` docs).
3. Save the score to a text file (revisit the file lesson in Part 7).
4. Add categories: Math / Informatics / General.

## Context photo

![Laptop screen showing programming code](/images/artikel/dasar-pemrograman-python-pemula-bagian-8/foto-programming-code.jpg)

*Photo: programming code on a screen (HTML/JavaScript). Martin Vorel (own work), via Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), https://commons.wikimedia.org/wiki/File:Programming_code.jpg (accessed 2027-01-02; resized).*

## Supporting video

The following video shows an example of building a Python quiz game (English):

https://www.youtube.com/watch?v=zehwgTB0vV8

*Access note: YouTube video, requires internet. If blocked on your network, open it directly on YouTube with an appropriate account.*

## Summary

- A quiz mini project combines core Python concepts: data, loops, if/else, functions, and input.
- A `list of dict`s structure makes questions easy to add without changing the main logic.
- A small, tidy program is easier to test and extend.
