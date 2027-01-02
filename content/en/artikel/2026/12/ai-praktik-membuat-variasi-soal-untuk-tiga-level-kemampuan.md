---
title: "AI Practice: Create Question Variations for Three Ability Levels"
date: 2026-12-31
publishedAt: "2026-12-31T08:00:00Z"
lang: en
description: "A hands-on practice for creating question variations with AI: turn one basic question into easy, medium, and challenge versions, complete with answer keys and level rationale."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "literasi-ai", "prompt-engineering"]
tags: ["ai", "ai-umum", "literasi-ai", "prompt", "asesmen", "soal", "diferensiasi", "guru"]
sumber:
  - nama: "OpenAI Help Center - Best practices for prompt engineering with the OpenAI API"
    url: "https://help.openai.com/en/articles/6654000-best-practices-for-prompt-engineering-with-the-openai-api"
    catatan: "official source; clear instructions, context, output format, and iteration; accessed 2026-12-31. Guidance may change."
  - nama: "Google AI for Developers - Prompt design strategies"
    url: "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    catatan: "official source; prompt strategies (clear instructions, output structure/format, iteration); accessed 2026-12-31. Guidance may change."
  - nama: "Education Week (YouTube) - Differentiating Instruction: It's Not as Hard as You Think"
    url: "https://www.youtube.com/watch?v=h7-D3gi2lL8"
    catatan: "credible educational source; practical explanation of differentiated instruction for different student needs; checked 2026-12-31 (oEmbed title/channel available); content may change."
image: "/images/artikel/ai-praktik-membuat-variasi-soal-untuk-tiga-level-kemampuan/cover.svg"
draft: false
---

In the same class, student ability can vary. Some need questions with clearer steps, some are ready for standard questions, and some need a challenge. The problem is that making question variations takes time.

In this practice, you'll use AI to turn **one basic question** into three versions: **easy, medium, and challenge**. The result is not just the questions, but also answer keys and reasons why each version belongs to its level.

![Diagram of one basic question turned into three levels with AI](/images/artikel/ai-praktik-membuat-variasi-soal-untuk-tiga-level-kemampuan/cover.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

## Goals

After this practice, you can:

- Create question variations from the same competency.
- Clearly distinguish easy, medium, and challenge levels.
- Ask AI to include answer keys and level rationale.
- Check question quality before using it.

## Core concept: what changes?

Making three-level questions does not mean changing the topic. What changes is the **level of support and complexity**.

| Level | Common traits | Example support/complexity |
|---|---|---|
| Easy | More guided steps, simple numbers/context | 1-2 steps, clear hints |
| Medium | Matches the standard competency target | Normal concept application |
| Challenge | Needs analysis, strategy, or reverse steps | Multi-step, new context, reasoning |

Key principle: all levels still assess the **same competency**.

## Steps

### Step 1 — Pick a basic question and goal

First define the basic question and what it measures.

**Example:**

```text
Subject: Math
Topic: average
Goal: students can calculate an average and interpret the result
Basic question: Ani's test scores are 72, 85, 79, 84. What is her average?
```

You can also use other topics: Informatics (logic/branching), language, science, or social studies.

### Step 2 — Ask AI for 3 level versions

Use an explicit prompt.

**Prompt:**

```text
Create question variations from this basic question.

Basic question:
Ani's test scores are 72, 85, 79, 84. What is her average?

Make 3 versions:
1. Easy
2. Medium
3. Challenge

Rules:
- Keep the same competency (average).
- Vary support/complexity, not the topic.
- Use clear language.
- Include an answer key and short explanation for each version.
- Include a reason why each question is easy/medium/challenge.
```

**Expected result:** AI produces 3 questions + keys + level rationale.

### Step 3 — Review the result (and check)

Example of a good variation:

![Example of easy, medium, and challenge question variations for averages](/images/artikel/ai-praktik-membuat-variasi-soal-untuk-tiga-level-kemampuan/diagram-tiga-level-soal.svg)
*Image: original diagram by Catatan AI dan Informatika Nate (example).*

Example table:

| Level | Question | Answer key |
|---|---|---|
| Easy | Ani's test scores are 70, 80, 90. Find the average. | (70+80+90)/3 = 80 |
| Medium | Ani's test scores are 72, 85, 79, 84. Find the average. | (72+85+79+84)/4 = 320/4 = 80 |
| Challenge | The average of Ani's 4 tests is 80. Three scores are 72, 85, 79. What is the 4th score? | Total = 4x80 = 320. 72+85+79 = 236. 4th score = 320-236 = 84 |

**Quick check:**

- Is it correct? (yes, the calculations above are correct)
- Does the level really increase? (easy: direct calculation; medium: more data; challenge: reverse the concept)
- Is the language clear for students?

### Step 4 — Ask AI to clean up the format

If the result is messy, ask for a table format.

**Follow-up prompt:**

```text
Format the result as a table with columns:
Level | Question | Answer key | Level reason | Needs verification (Yes/No).
```

The "Needs verification" column helps you mark uncertain items.

### Step 5 — Adjust to class context

Ask AI to adapt to a real class.

**Follow-up prompt:**

```text
Adjust the easy version for students who still need step-by-step support.
Adjust the challenge version for fast learners, but keep it within the average topic.
```

You can also ask for different contexts (test scores, running distance, project data) to make questions more relevant.

## Example outside math (Informatics)

**Basic question:** "Write an algorithm to determine whether a number is odd or even."

- **Easy:** fill in the missing parts of the algorithm.
- **Medium:** write the full algorithm from scratch.
- **Challenge:** create an algorithm that also handles invalid input (not a number) or explain the reasoning.

The principle is the same: same competency, different complexity.

## Ready-to-use prompt template

```text
I want to create question variations for differentiation.

Context:
- Subject/topic: [ ... ]
- Class/level: [ ... ]
- Competency measured: [ ... ]
- Basic question: [ ... ]

Create 3 versions: Easy, Medium, Challenge.
Rules:
- Keep the same competency.
- Vary support/complexity.
- Use clear language for the student level.
- Include a short answer key.
- Include a reason for each level.
- Mark "Needs verification" if anything is uncertain.

Format: table.
```

## Common mistakes

- **Level differs only by bigger numbers.** Bigger numbers are not always harder; sometimes just more tedious.
- **Topic changes.** The challenge question drifts into another topic.
- **AI answer is wrong.** Always check answer keys, especially math/logic.
- **Language too complex.** The easy version must truly be easier to understand.
- **No level rationale.** Without rationale, it's hard to judge whether differentiation is right.

## Quick exercise

1. Pick 1 basic question from a subject you teach/learn.
2. Ask AI for easy, medium, and challenge versions.
3. Check the answer keys and mark items that need verification.
4. Test 1 question with a peer/student and see if the level feels right.

## Real photo example

![A student writing during an exam in a classroom](/images/artikel/ai-praktik-membuat-variasi-soal-untuk-tiga-level-kemampuan/foto-siswa-menulis-ujian-kelas.jpg)
*Photo: Alison wood (own work) via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Hand-writing-exam-classroom.jpg) · license: [CC BY 3.0](https://creativecommons.org/licenses/by/3.0) · accessed 2026-12-31. (changed: resized to 1280px width, JPG compression). Real-world context of students working on exam questions in class.*

## Learning video

[Differentiating Instruction: It's Not as Hard as You Think (Education Week)](https://www.youtube.com/watch?v=h7-D3gi2lL8)

> Access note: video embedded from YouTube (`youtube-nocookie` privacy domain), checked 2026-12-31. Title/channel: "Differentiating Instruction: It's Not as Hard as You Think" - Education Week (verified via oEmbed). Relevant for understanding differentiated instruction (adjusting support/level for student needs). Title/provider/availability may change.

## Check your result

- [ ] There are 3 levels (easy/medium/challenge) on the same topic.
- [ ] Answer keys and level reasons were checked.
- [ ] Questions were adjusted to the actual class/material.

## Summary

- One basic question can be developed into 3 levels: easy, medium, challenge.
- Levels differ by support and complexity, not by changing the topic.
- Ask AI to include answer keys, level rationale, and verification flags.
- Teachers/tutors still must check correctness and fit before use.
