---
title: "Algorithm & Flowchart: From Idea to Correct Diagram"
date: 2026-12-24
publishedAt: "2026-12-24T00:15:00Z"
description: "Master algorithms and flowcharts as the foundation of logical thinking before coding. Flowchart rules, common mistakes, and practice creating flowcharts for simple problems (queues, student grades) - complete for class XI."
kelas: "XI"
elemen: "AD"
topik: ["ai", "algorithm", "flowchart", "data-processing"]
tags: ["informatika-sma", "algorithm", "flowchart", "class-xi", "logic", "problem-solving"]
sumber:
  - nama: "SMA Class XI Informatics Curriculum - Textbook and Modules"
    url: "https://kurikulum.kemdikbud.go.id"
    catena: "Official source; verify Algorithm & Flowchart chapters in XI curriculum"
  - nama: "Google - CS First: Flowchart & Algorithm"
    url: "https://csfirst.withgoogle.com/"
    catatan: "Interactive tutorial for beginners; accessed 2026-12-24"
  - nama: "Flowgorithm - Visual Programming Language"
    url: "https://flowgorithm.org/"
    catatan: "Tool for designing executable flowcharts; accessed 2026-12-24"
  - nama: "TechCrunch - Why learning to code starts with flowcharts"
    url: "https://techcrunch.com/2023/03/15/why-learning-to-code-starts-with-flowcharts/"
    catatan: "Important insight about thinking before coding; accessed 2026-12-24"
  - nama: "W3Schools - Flowchart Maker"
    url: "https://www.w3schools.com/howto/howto_flowchart.asp"
    catatan: "Practical reference for drawing flowcharts; accessed 2026-12-24"
image: "/images/artikel/algoritma-flowchart/cover.svg"
draft: false
lang: en
---

An **algorithm** is a set of **structured, definite steps** to solve a problem or complete a task. A **flowchart** is a visual representation of an algorithm using standard symbols. Both concepts serve as the **essential foundation** before writing computer code—without a clear algorithm, code becomes a random collection of instructions that won't work.

For class XI Informatics students, understanding algorithms and flowcharts is not only required for the Informatics subject but also applicable to problem-solving across various other subjects. This article will guide you from concept to practical flowchart creation.

<picture>
  <source srcset="/images/algoritma-flowchart/cover.webp" type="image/webp">
  <img src="/images/algoritma-flowchart/cover.svg" alt="Cover: Algorithm and flowchart concepts">
</picture>

## Learning Goals

After reading and practicing this article, class XI students are expected to:

- Explain the difference between **algorithm** (text steps) and **flowchart** (visual diagram).
- Identify **standard flowchart symbols** and their meanings.
- Avoid **common mistakes** when designing flowcharts (infinite loops, incorrect connections, etc.).
- Apply the knowledge in creating flowcharts for everyday problems (queues, student grades, etc.).
- Connect algorithms to programming by designing code from flowcharts.

## 1. What is an Algorithm?

An **algorithm** is a set of **structured, definite steps** to solve a problem or complete a task. A good algorithm has these characteristics:

1. **Input**: The algorithm receives input data (can be empty, one, or more).
2. **Output**: The algorithm produces specific output.
3. **Definiteness**: Each step must be clear and unambiguous.
4. **Finiteness**: The algorithm must terminate after a finite number of steps.
5. **Effectiveness**: Each step can be executed with basic operations.

**Real-life examples:**
- **Cooking recipe**: Add ingredient A, cook for 10 minutes, add seasoning B, and so on.
- **School route**: Take the main road, turn left at the library, exit at gate X.

> **Important:** An algorithm is **not** computer code. It is a **logic description** that can be implemented in any programming language (Python, Java, C++, etc.).

## 2. Basic Flowchart: Symbols & Meanings

A **flowchart** is a graphical representation of an algorithm using standard symbols. Each symbol has a specific meaning:

| Symbol | Name | Meaning |
|--------|------|---------|
| ▯ | **Oval (Start/Stop)** | Beginning or end of a process |
| ▭ | **Process** | Calculation, assignment, or action |
| ◊ | **Input/Output** | Data entering (read) or leaving (write/display) |
| □ | **Decision** | Conditional statement (if/else)—checking true/false condition |
| ⟳ | **Loop** | Repeat certain steps until condition is met |
| → | **Flow Line** | Shows the flow from one step to the next |

### Simple Example: Flowchart "Check Pass/Fail"

```
[Start]
    │
    ▼
[Input score]
    │
    ▼
[Is score ≥ 60?]──┐
    │            │ Yes
    │            ▼
    │    [Pass]
    │            │
    │            ▼
    └──┬ No
       │
       ▼
[Not Pass]
       │
       ▼
[End]
```

### Basic Rules for Creating a Correct Flowchart

1. **One start point (Oval)** — Only one start point exists.
2. **Decision symbols always have 2 outgoing branches** (True/False, Yes/No).
3. **Flow lines must be labeled** (e.g., "Yes", "No", "≥ 60", "< 60").
4. **No crossing lines** — flow lines shouldn't cross each other except at symbols.
5. **One end point (Oval)** — Must exist at the end.
6. **No entering into symbols** — everything flows from top to bottom or left to right.

## 3. Common Mistakes in Creating Flowcharts

Many beginners make errors when drawing flowcharts. Here are the most frequent mistakes and how to fix them:

### A. Infinite Loop (Loop Tak Berhenti)

**Problem:** The flowchart loops endlessly because there's no stopping condition.

**Wrong Example:**
```
[Start]
    │
    ▼
[Add 1 to counter]
    │
    ▼
[Is counter < 10?]──┐
    │            │ Yes
    │            ▼
    │   [Add 1]──┤
    │            │    │
    │            ▼    │
    └──┬(Go back)  │
       │              │
```

**Fix:** Ensure there's a changing variable and the ending condition will eventually be met.

### B. Illogical Connections

**Problem:** Flow lines jump to the wrong symbol or have no labels.

**Wrong Example:**
```
[Process] → (no label) → [Decision]
```

**Fix:** Add labels to every line, e.g., "Continue", "Check condition", etc.

### C. Decision with More Than 2 Branches

**Problem:** Decision symbol has 3+ outgoing branches, but the standard only allows 2 (True/False).

**Wrong Example:**
```
[Decision] → Yes → [A] │       │ No → [B]
                      │
                    → [C] ← Wrong
```

**Fix:** Split into two sequential decisions, or combine conditions into one statement.

### D. Missing Start/End Symbols

**Problem:** The flowchart starts directly into a process without an Oval Start symbol.

**Fix:** Always start with `[Start]` and end with `[End]` or `[Stop]`.

## 4. Practice: Flowchart for Queue Ticket Problem

Imagine creating a movie ticket queue management system. Here are the steps and its flowchart:

### Problem:
- **Goal:** Manage movie ticket queues with fair usage.
- **Input:** Number of people in queue, arrival time.
- **Process:** Check capacity, issue ticket number, notify when it's their turn.
- **Output:** Ticket numbers distributed fairly.

### Simple Flowchart:

```
[Start]
    │
    ▼
[Person comes to counter]
    │
    ▼
[Is counter operational?]
    │
    ├── Yes──▼──[Take ticket number]
    │           │
    │           ▼──[Display number on screen]
    │                       │
    │                       ▼──[Customer shops]
    │                                   │
    │                                   ▼──[End]
    │
    └── No──▼──[Close counter]
                │
                ▼──[End]
```

### Logic Explanation:

1. **Start** — Begin the process.
2. **Is counter operational?** — Decision (Yes/No).
3. **Yes:** Take ticket → Display number → End.
4. **No:** Close counter → End.

## 4. Practice: Student Grade Flowchart

Create a flowchart to determine if a student passes or fails based on their final grade.

### Specifications:
- **Input:** Final grade (0–100).
- **Output:** "PASS" if ≥ 70, "FAIL" if < 70.
- **Condition:** Pass if grade ≥ 70, otherwise Fail.

### Flowchart:

```
[Start]
    │
    ▼
[Input final grade]
    │
    ▼
[Is grade ≥ 70?]──┐
    │            │ Yes
    │            ▼
    │    [Output: PASS]
    │            │
    │            ▼
    └──┬ No
       │
       ▼
[Output: FAIL]
       │
       ▼
[End]
```

## 5. Tools to Help Create Flowcharts

### A. Traditional Tools
- **Paper & Pencil** — The simplest way, great for starting to learn.
- **Whiteboard** — Easy to erase and modify.

### B. Digital Tools (Recommended for Class XI)
1. **Flowgorithm** — Free software that creates flowcharts and generates executable code (Python, C#, Java).
2. **Lucidchart** — Online drag-and-drop flowchart editor.
3. **draw.io** — Free, open-source, works directly in the browser.
4. **Microsoft Visio** — For enterprise users with complete features.

### C. Integration with Programming
After creating a flowchart, students can:
- Copy the logic into actual code.
- Verify if the code flow matches the designed flowchart.
- Find differences between the initial design (flowchart) and the final implementation (code).

## 6. Class Activity: "Create Your Problem's Flowchart"

**Goal:** Train independent flowchart design skills.

**Materials:** Print this worksheet or use a whiteboard/tablet.

**Step 1: Choose a Problem**
Pick one of these problems:
1. Dividing household chores.
2. Check if age is sufficient to drive a motorcycle.
3. Determine grade (A, B, C, D, E) based on score.
4. Determine if it's a weekday or weekend.

**Step 2: Fill in the Worksheet**

| No | Step | Symbol | Description |
|---|---|---|---|
| 1 | | [Start] | |
| 2 | | | |
| 3 | | | |
| 4 | | [Decision] | |
| 5 | | | |
| 6 | | [Process] | |
| 7 | | [Output] | |
| 8 | | [Stop] | |

**Step 2: Replace Symbols with Your Explanations**

**Step 3: Replace Connection Lines with Labels**

**Step 4: Ask a Classmate**
- "Does your flowchart stop at the right point?"
- "Does every decision have 2 branches (Yes/No)?"
- "Is there any step that could be interpreted two ways?"

**Step 5: Share and Discuss**
- Share your flowchart with the class and receive feedback.

## 7. References & Additional Sources

- [SMA Class XI Informatics Curriculum](https://kurikulum.kemdikbud.go.id) (accessed 2026-12-24).
- [Google CS First - Flowchart & Algorithm](https://csfirst.withgoogle.com/) (accessed 2026-12-24).
- [Flowgorithm Official Documentation](https://flowgorithm.org/docs/) (accessed 2026-12-24).
- [W3Schools Flowchart Maker](https://www.w3schools.com/howto/howto_flowchart.asp) (accessed 2026-12-24).

## Class Exercises & Discussion

1. **Identify symbols:** Show 5 flowchart symbols above and ask students to write the meaning in their notebooks.
2. **Remedial errors:** Show 3 flowchart examples with errors (infinite loop, wrong connections, etc.) and ask students to fix them.
3. **Independent practice:** Each student creates a flowchart for "Calculate factorial of number n" or "Check if a number is prime."
4. **Class discussion:** Share the resulting flowcharts and provide feedback.


## Supporting video

[Algoritma & Pemrograman: Flowchart](https://www.youtube.com/watch?v=BVzBSWkmEDk)

*Access note: A flowchart explanation video that supports this algorithm topic. The video is in Indonesian but the concepts match. Video checked 2026-12-29, playable via the YouTube player (`youtube-nocookie` privacy domain). Title/channel may change.*

## Check your result

- [ ] My algorithm has clear, ordered steps and an end.
- [ ] I used flowchart symbols correctly.
- [ ] I tested the flowchart with at least 2 cases (normal and a different case).

## Summary

Algorithms and flowcharts are **two sides of the same coin** in computational thinking: algorithms are **written steps**, while flowcharts are **visual representations**. The ability to create correct flowcharts is a fundamental skill that must be mastered before learning programming. Through standard symbols, structural rules, and everyday problem practice, class XI students can develop logical thinking skills that will help not only in Informatics lessons but also in general problem-solving.

---

*Prepared for Catatan AI dan Informatika Nate · natedekaka.github.io · 2026-12-24*
