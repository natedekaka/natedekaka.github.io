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

That skill is called **computational thinking**: a way to understand a complex problem and develop solutions that a computer, a human, or both can understand.

## Why does this matter to you?

- It is the foundation of most Informatics topics: programming, data, networks, and AI.
- You can use it **without a computer** (planning a schedule, organizing tasks, solving everyday problems).
- When you understand these 4 pillars, learning to code becomes easier because you already know how to structure a problem.

BBC Bitesize names four key techniques, often called the **4 pillars**:

1. **Decomposition** — break a big problem into parts.
2. **Pattern recognition** — look for similarities.
3. **Abstraction** — focus on what matters.
4. **Algorithms** — arrange clear steps.

They are like the four legs of a table: if one is missing, the table wobbles.

![Four pillar cards: decomposition, pattern recognition, abstraction, and algorithms, each with a short example](/images/artikel/berpikir-komputasional-4-pilar/cover.svg)

## Learning goals

After reading and practicing, you should be able to:

- Explain computational thinking in your own words.
- Tell the four pillars apart with examples.
- Apply the pillars to everyday problems.
- Write a simple algorithm that is ordered, clear, and finite.
- Explain why computational thinking is not just coding.

## How to use this article

1. Read each pillar (meaning + example).
2. Do the small **Try it yourself** task in each pillar.
3. Try the exercises and mini project at the end.

## Core concepts

### 1. What is computational thinking?

It does not mean "thinking like a computer". A better description: **using computer science concepts to understand and solve problems** — breaking things down, finding patterns, choosing important information, then arranging steps.

The simple flow:

```text
complex problem
  → understand the problem
  → break it into small parts        (decomposition)
  → find patterns from similar cases  (pattern)
  → focus on important details        (abstraction)
  → design steps/rules                (algorithm)
  → a solution humans or computers can understand
```

![Four pillars with definitions and examples, including a note that abstraction is not abstract art](/images/artikel/berpikir-komputasional-4-pilar/empat-pilar.svg)

### 2. Pillar 1: Decomposition

**Meaning:** break a big problem into smaller, more manageable parts.

**Example:** "Build a portfolio website" can be split into:
- page structure,
- visual design,
- writing content,
- adding images,
- testing on a phone.

**Why it helps:** each part can be done one at a time, so the problem feels less overwhelming.

**Try it yourself (30 seconds):** split "organizing a class meeting" into 5 small parts.

### 3. Pillar 2: Pattern recognition

**Meaning:** look for similarities within a problem or across problems.

**Example:** project cards on a portfolio page share the same shape (title, description, link). You can make one card pattern and reuse it. Another example: type-A math problems often use the same formula.

**Why it helps:** you can reuse a solution that already works, which saves time.

**Be careful:** patterns must be tested. Ask: *is this similarity actually relevant?*

**Try it yourself:** look at these scores `[70, 75, 80, 85, 90]`. What pattern do you see?

### 4. Pillar 3: Abstraction

**Meaning:** focus on important information and ignore unnecessary detail.

**Example:** a subway map does not draw every building; it shows only stations and lines. That is abstraction.

**Programming example:**

```python
def rata_rata(daftar):
    return sum(daftar) / len(daftar)
```

We do not need to know how `sum()` works inside; we only need to know *what* it does.

**Why it helps:** the problem becomes simpler and easier to understand.

**Try it yourself:** for an "exam reminder" app, which details matter most: *exam name, exam date, exam room, shoe color*?

### 5. Pillar 4: Algorithms

**Meaning:** step-by-step instructions to solve a problem (clear rules).

**A good algorithm is:**
- **Ordered**: the sequence is clear.
- **Unambiguous**: no confusion.
- **Finite**: it stops.
- **Clear input/output**: what goes in, what comes out.
- **Repeatable**: the same input gives consistent results.

**Example (ordinary steps): finding a book in a library**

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

**Example (pseudocode):**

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

**Try it yourself:** write 5 algorithm steps to "decide whether a number is even or odd".

## Case study: building a study schedule

**Problem:** "Make a weekly study schedule so work does not pile up before exams."

| Pillar | How to use it |
|---|---|
| **Decomposition** | List subjects, deadlines, free time, and session length. |
| **Pattern** | Practice-heavy subjects usually need more time; a week with two exams needs more. |
| **Abstraction** | Ignore unimportant details (like pen color); focus on free study blocks and deadlines. |
| **Algorithm** | Arrange steps from "list deadlines" to "check and adjust the schedule". |

**Schedule algorithm:**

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

**Key point:** the four pillars work together, not separately.

## Quick understanding check

Answer briefly:

1. You break a big task into smaller parts. Which pillar is that?
2. You ignore unimportant details on a map. Which pillar is that?
3. You write ordered steps that have an end. Which pillar is that?
4. You notice similar problems use the same method. Which pillar is that?

<details>
<summary>Answers</summary>

1. Decomposition. 2. Abstraction. 3. Algorithm. 4. Pattern recognition.

</details>

## Common misconceptions

| Misconception | Reality |
|---|---|
| "Computational thinking = coding" | Coding is one application; the pillars work without a computer. |
| "Abstraction means abstract art" | Abstraction means simplifying by hiding unimportant detail. |
| "An algorithm must be a programming language" | An algorithm can be ordinary steps or pseudocode. |
| "Patterns are always right" | Patterns must be tested; they can mislead. |
| "Decomposition means splitting anything" | Parts must be connected and solvable. |
| "It is only for computer class" | It is used in science, language, history, math, and daily life. |

## Exercises

### Exercise 1: Waste sorting
Make a 4-pillar table for the problem "create a program that sorts waste".

### Exercise 2: Find a pattern
Scores: `[70, 75, 80, 85, 90]`. What pattern do you see? What is the next predicted score? Is it safe to conclude? (give a short reason)

### Exercise 3: Abstraction
Pick 3 important and 3 unimportant details for an "exam reminder" app:
- exam name, sleep time, exam date, shoe color, exam room, number of book pages.

### Exercise 4: Algorithm
Write a step-by-step algorithm to decide whether a number is even or odd.
**Requirements:** has input, has a decision, has output, has a "Done" step.

### Exercise 5: Find the algorithm bug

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

- Computational thinking = a way to understand a complex problem and design a solution in an organized way.
- The 4 pillars: **decomposition** (break down), **pattern** (find similarities), **abstraction** (focus on what matters), **algorithm** (clear steps).
- They work together, not separately.
- You understand the basics when you can break a problem down, spot patterns, pick important information, and write steps that are ordered and finite.

<!-- References are rendered automatically from frontmatter `sumber` (References heading).
     Do not write a manual ## References section in the body. -->
