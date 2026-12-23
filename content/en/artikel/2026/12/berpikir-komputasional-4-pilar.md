---
title: "Computational Thinking: The 4 Pillars of Informatics"
date: 2026-12-24
publishedAt: "2026-12-23T22:09:58Z"
description: "A complete guide to the 4 pillars of computational thinking: decomposition, pattern recognition, abstraction, and algorithms, with examples, exercises, and a small project for grade X."
kelas: "X"
elemen: "BK"
topik: ["berpikir-komputasional", "algoritma", "dekomposisi"]
tags: ["informatika-sma", "kelas-x", "berpikir-komputasional"]
sumber:
  - nama: "BBC Bitesize - Introduction to computational thinking"
    url: "https://www.bbc.co.uk/bitesize/guides/zp92mp3/revision/1"
    catatan: "explanation of the four cornerstones; accessed 2026-12-24"
  - nama: "Barefoot Computing"
    url: "https://www.barefootcomputing.org/"
    catatan: "computing pedagogy resource; accessed 2026-12-24"
  - nama: "CSTA - PK–12 Computer Science Standards"
    url: "https://csteachers.org/standards/"
    catatan: "computer science standards; accessed 2026-12-24"
image: "/images/artikel/berpikir-komputasional-4-pilar/cover.svg"
draft: false
lang: en
---

Computers calculate very fast, but they do not automatically know how to solve a hard problem. Before writing a program, we need to understand the problem, break it down, and arrange the steps.

That skill is called **computational thinking**: a way to take a complex problem, understand it, and develop solutions that a computer, a human, or both can understand.

BBC Bitesize names four key techniques, often called the **4 pillars**:

1. **Decomposition**
2. **Pattern recognition**
3. **Abstraction**
4. **Algorithms**

They are like the four legs of a table: if one is missing, the table wobbles.

![Four pillar cards: decomposition, pattern recognition, abstraction, and algorithms, each with a short example](/images/artikel/berpikir-komputasional-4-pilar/cover.svg)

## Learning goals

After reading and practicing, you should be able to:

- Explain what computational thinking means.
- Tell the four pillars apart with examples.
- Apply them to everyday problems.
- Write a simple algorithm that is orderly and clear.
- Explain why computational thinking is not just coding.
- Complete a small project using all four pillars.

## Core concepts

### 1. What is computational thinking?

It does not mean "thinking like a computer". A better description: **using computer science concepts to understand and solve problems** — breaking things down, finding patterns, choosing important information, then arranging steps.

The process, according to Bitesize:

```text
complex problem
  → understand the problem
  → break it into small parts
  → find patterns from similar problems
  → focus on important details
  → design steps/rules
  → a solution humans or computers can understand
```

![Four pillars with definitions and examples, including a note that abstraction is not abstract art](/images/artikel/berpikir-komputasional-4-pilar/empat-pilar.svg)

### 2. Pillar 1: decomposition

**Breaking a big problem into smaller, more manageable parts.**

Example: "build a portfolio website".

Split into:

- page structure,
- visual design,
- writing content,
- adding images,
- testing on a phone.

Each part can be done one at a time.

Practice: split "organizing a class meeting" into 5 parts.

### 3. Pillar 2: pattern recognition

**Looking for similarities within and across problems.**

Example: when building a portfolio page, the first, second, and third project cards share a shape: title, description, link. You can design one card pattern and repeat it.

Another example: noticing that type-A math problems always use the same formula.

Patterns save time, but they must be tested: is the similarity actually relevant?

### 4. Pillar 3: abstraction

**Focusing on important information and ignoring unnecessary detail.**

Example: a subway map does not draw every building; it shows only stations and lines. That is abstraction.

In programming:

```python
def rata_rata(daftar):
    return sum(daftar) / len(daftar)
```

We do not need to know how `sum()` works inside; we only need to know *what* it does.

Abstraction also means hiding irrelevant detail and giving things clear names.

### 5. Pillar 4: algorithms

**A step-by-step solution to a problem, or the rules to follow.**

Qualities of a good algorithm:

- **Ordered**: the sequence is clear.
- **Unambiguous**: no confusion.
- **Finite**: it stops.
- **Defined input/output**.
- **Repeatable**: the same input gives consistent results.

Example: an algorithm for finding a book in a library:

```text
1. Decide the book title or author.
2. Open the catalog (online or card).
3. Search the title.
4. Note the shelf number.
5. Go to that shelf.
6. Check the title on the shelf.
7. If it is not there, ask the librarian.
8. Done.
```

As pseudocode:

```text
START
read target_book
for each book on shelf:
    if title(book) == target_book:
        print "found"
        stop
print "not found"
END
```

![Four algorithm requirements (ordered, clear, finite, input/output) and a book-search algorithm example with three test cases](/images/artikel/berpikir-komputasional-4-pilar/algoritma-syarat.svg)

### 6. Case study: building a study schedule

**Problem**: "Make a weekly study schedule so work does not pile up before exams."

- **Decomposition**: subject list, deadlines, free time, session length.
- **Pattern**: practice-heavy subjects need more time than reading-only ones; a week with two exams needs more.
- **Abstraction**: ignore wake-up time and meal times; focus on free study blocks and deadlines.
- **Algorithm**:

```text
1. List all deadlines this week.
2. Sort by nearest deadline.
3. Mark free blocks (e.g., 90 minutes per day).
4. Fill blocks with the most urgent topics.
5. Keep one block for rest/exercise.
6. Each evening, check what is done.
7. Adjust tomorrow's plan for the remaining work.
```

![Four pillar columns for a study schedule: data decomposition, priority patterns, abstraction of important detail, and a scheduling algorithm](/images/artikel/berpikir-komputasional-4-pilar/contoh-terpadu.svg)

Notice: the four pillars work together, not separately.

### 7. Why this is the foundation of Informatics

Later you will study:

- programming (algorithms turned into code),
- data (patterns and abstraction),
- networks (decomposing systems),
- AI (patterns from data, model abstraction),
- security (breaking down risk, telling important details apart).

Computational thinking is the basic language for all of them.

### 8. Common misconceptions

| Misconception | Reality |
|---|---|
| "Computational thinking = coding" | Coding is one application; the pillars work without a computer |
| "Abstraction means abstract art" | Abstraction means simplifying by hiding unimportant detail |
| "An algorithm must be written in a programming language" | An algorithm can be ordinary steps or pseudocode |
| "Patterns are always right" | Patterns must be tested; they can mislead |
| "Decomposition means splitting anything" | Parts must be connected and solvable |
| "It is only for computer class" | It is used in science, language, history, math, and life |

## Exercises

### Exercise 1: waste sorting

Break down "make a program that sorts waste" using the 4 pillars in a table.

### Exercise 2: find a pattern

Scores: `[70, 75, 80, 85, 90]`. What pattern do you see? What could you predict next? Is it safe to conclude?

### Exercise 3: abstraction

Decide 3 important pieces of information and 3 unimportant details for an "exam reminder" app:

- exam name, sleep time, exam date, shoe color, exam room, number of book pages.

### Exercise 4: algorithm

Write a step-by-step algorithm to:

- decide whether a number is even/odd, or
- sort three numbers from smallest.

### Exercise 5: find the algorithm bug

```text
1. Start
2. Read number
3. If number > 0: print "positive"
4. Done
```

What is missing for 0 or negative numbers? Fix it.

<details>
<summary>Brief answer key</summary>

- Exercise 2: the pattern increases by 5; predict 95 **if** it continues, but with only 5 data points it is not certain.
- Exercise 3: important = name, date, room; unimportant = sleep time, shoe color, page count.
- Exercise 5: add cases for 0 and negative (`elif number < 0`, `else`).

</details>

[Download the exercise sheet (Markdown)](/files/berpikir-komputasional/latihan-bk-4-pilar-en.md)

## Mini project: library algorithm

Create an algorithm for finding a book, then:

1. Write the ordinary-step version.
2. Write the pseudocode version.
3. Test with 3 cases: book exists, book missing, similar title.
4. Ask a friend to judge: are the steps clear and finite?

Simple rubric:

| Criterion | Enough | Good | Excellent |
|---|---|---|---|
| Order | Has a sequence | Logical sequence | Handles edge cases |
| Clarity | Readable | Unambiguous | Every step can be executed |
| Termination | Has an end | Every path ends | No endless loops |
| Testing | 1 case | 3 cases | Edge cases + explanation |

## Learning videos

[What is Computational Thinking?](https://www.youtube.com/watch?v=NEBRe_EULiY)

*Video: The Tech Interactive via YouTube, 3:37. Accessed 2026-12-24.*

[Decomposition, Abstraction & Algorithmic Thinking](https://www.youtube.com/watch?v=qkIVheIgtWw)

*Video: MrBrownCS via YouTube, 6:03. Accessed 2026-12-24.*

## Summary

- Computational thinking = understanding complex problems and designing solutions humans/computers can understand.
- The four pillars: decomposition, pattern recognition, abstraction, algorithms.
- They work together, like four table legs.
- Abstraction = focusing on what matters, not abstract art.
- Algorithm = ordered, clear, finite steps.
- It is not only for coding: it helps in every subject and in daily life.

## References

- BBC Bitesize. *Introduction to computational thinking*. https://www.bbc.co.uk/bitesize/guides/zp92mp3/revision/1 (accessed 2026-12-24).
- Barefoot Computing. https://www.barefootcomputing.org/ (accessed 2026-12-24).
- Computer Science Teachers Association. *PK–12 Computer Science Standards*. https://csteachers.org/standards/ (accessed 2026-12-24).
