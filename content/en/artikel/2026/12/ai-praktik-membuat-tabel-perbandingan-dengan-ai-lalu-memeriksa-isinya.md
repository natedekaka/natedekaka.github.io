---
title: "AI Practice: Make a Comparison Table with AI, Then Check Every Row"
date: 2026-12-31
publishedAt: "2026-12-31T04:00:00Z"
lang: en
description: "A hands-on practice for building a comparison table with AI (for example, two phones or two college majors), then verifying each row so the result is clear, useful, and not misleading."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "literasi-ai", "prompt-engineering"]
tags: ["ai", "ai-umum", "literasi-ai", "prompt", "tabel", "fact-check", "belajar"]
sumber:
  - nama: "OpenAI Help Center - Best practices for prompt engineering with the OpenAI API"
    url: "https://help.openai.com/en/articles/6654000-best-practices-for-prompt-engineering-with-the-openai-api"
    catatan: "official source; clear/specific instructions, context/format, and iterative output improvement; accessed 2026-12-31. Guidance may change."
  - nama: "Google AI for Developers - Prompt design strategies"
    url: "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    catatan: "official source; prompt design strategies (clear instructions, output format, examples, iteration); accessed 2026-12-31. Guidance may change."
  - nama: "Grow with Google (YouTube) - Discover the Art of Prompting | Google AI Essentials"
    url: "https://www.youtube.com/watch?v=jNNatjruXx8"
    catatan: "official/educational source; relevant for improving AI output through iteration and clearer formatting; checked 2026-12-31 (oEmbed title/channel available); content may change."
image: "/images/artikel/ai-praktik-membuat-tabel-perbandingan-dengan-ai-lalu-memeriksa-isinya/cover.svg"
draft: false
---

AI-generated comparison tables often look neat: columns, rows, and a "done" feeling. The problem is that a neat table is not automatically correct. AI can fill rows with outdated data, assumptions, or numbers with no source.

In this practice, you'll learn two things at once: **ask AI to make a comparison table** (for example, two phones or two college majors), then **check every row** before using it to make a decision.

![Diagram of making an AI comparison table and verifying its contents](/images/artikel/ai-praktik-membuat-tabel-perbandingan-dengan-ai-lalu-memeriksa-isinya/cover.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

## Goals

After this practice, you can:

- Write a prompt that produces a clear, useful comparison table.
- Choose fair comparison criteria (not random comparisons).
- Verify each row in an AI table with reasonable evidence/sources.
- Mark rows as correct, needs verification, or incorrect before using the table.

## When is this useful?

An AI comparison table is useful when you need to organize choices, for example:

- **Two phones**: comparing screen, battery, camera, storage, price, or update support.
- **Two college majors**: comparing focus, courses, skills, career paths, or which campus offers the program.
- **Other choices**: two study apps, two laptops, two study methods, or two internet plans.

The principle is the same: AI helps organize; you verify.

## Core concept

AI is strong at **formatting**. It can produce a clean table with columns in seconds. But AI is not automatically a source of truth for specific facts like current prices, product specs, program curricula, or campus requirements.

So treat an AI table as a **first draft**:

1. Ask AI to make a table based on criteria you define.
2. Check each row against trusted sources.
3. Fix rows that are wrong or uncertain.
4. Use the final table with verification status.

## Steps

### Step 1 — Define the goal and criteria

Before writing a prompt, answer: "What decision is this comparison for?"

Example goals:

- "I want to pick a phone for schoolwork and assignment photos on a limited budget."
- "I want to understand the difference between Informatics and Information Systems before applying."

Then choose 5-8 criteria. Good criteria are specific and checkable.

**Phone criteria examples:** price range, RAM/storage, battery, main camera, screen size, software update support (needs verification on the official site).

**Major criteria examples:** field focus, sample courses, core skills, career examples, admission/campus (needs verification on the official program/campus site).

### Step 2 — Ask AI for the first table

Use a clear prompt: state the two things, goal, audience, and columns.

**Template prompt (general):**

```text
Create a comparison table between [A] and [B] for [goal/audience].
Use columns: Criteria | [A] | [B] | Verification note.
Include 6-8 of the most relevant criteria.
If any information may change or is uncertain, write "Needs verification".
Do not make up numbers/specs. Use simple language.
```

**Example prompt (phones):**

```text
Create a comparison table between Phone A and Phone B for a high school student who needs a phone for studying and taking assignment photos.
Use columns: Criteria | Phone A | Phone B | Verification note.
Criteria: price range, RAM/storage, battery, camera, screen, software support.
If data is uncertain, write "Needs verification" and mention the source to check (e.g., official brand site).
```

**Example prompt (college majors):**

```text
Create a comparison table between Informatics and Information Systems for a high school student choosing a major.
Use columns: Criteria | Informatics | Information Systems | Verification note.
Focus on general differences, not claims about one specific campus.
For things that can differ by campus (courses, accreditation, tuition), write "Needs verification on the official program/campus site".
```

**Expected result:** a neat first-draft table.

### Step 3 — Add evidence and status columns

If the first table has no verification column, ask AI to revise it.

**Follow-up prompt:**

```text
Revise the previous table. Add columns: "Source to check" and "Status".
Fill Status only with: Verified / Needs verification / Incorrect.
Do not mark "Verified" unless there is source evidence.
```

This turns the table from "looks confident" into "ready to check".

### Step 4 — Verify each row

This is the most important part. Don't check the whole table at once; check **one row at a time**.

![Diagram showing how to verify each AI table row with status labels](/images/artikel/ai-praktik-membuat-tabel-perbandingan-dengan-ai-lalu-memeriksa-isinya/diagram-cek-baris.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

Practical checks:

- **Phones:** check the official brand site, product spec page, or official store. Pay attention to the exact model (similar names can have different specs).
- **College majors:** check the official program/campus site, official curriculum, or graduate profile. The same major name can have different focus across campuses.
- **Price/tuition:** always assume it can change. Record the check date.
- **General claims:** still check whether they are oversimplified.

Example check result (illustrative):

| Criteria | Phone A | Phone B | Source checked | Status |
|---|---|---|---|---|
| Price range | "around 3 million" | "around 4 million" | Official product/store page for the exact model (check date) | Needs verification |
| RAM/storage | 8/128 GB | 8/256 GB | Official model spec page | Verified / Needs verification |
| Update support | "3 years of updates" | "2 years of updates" | Official brand update policy | Needs verification |

*Note: the table above is a format example. Real numbers, prices, and specs must be checked against the official source for the intended model/campus because they can differ and change.*

### Step 5 — Ask for an honest final table

After checking, send your results back to AI for cleanup.

**Follow-up prompt:**

```text
Clean up this table based on my verification results.
Keep only data I marked as Verified.
For rows marked Needs verification, do not guess; write "Needs verification" and the source to check.
For rows marked Incorrect, fix them based on my notes.
Keep the table format simple.
```

**Expected result:** a final table that is neat and honest about what is and isn't certain.

## Ready-to-use prompt template

```text
I want to compare [A] and [B] for [goal].

Create a table with columns:
Criteria | A | B | Source to check | Status (Verified/Needs verification/Incorrect)

Rules:
- Use 6-8 relevant criteria.
- Do not make up numbers, prices, specs, or campus claims.
- If information can differ by model/campus/time, write "Needs verification".
- Use simple language.
```

## Common mistakes

- **Trusting it because the table looks neat.** Neat formatting is not proof.
- **Criteria are too vague.** "Which one is better?" produces a fuzzy table. Use specific criteria.
- **Comparing things that are not equivalent.** Example: phones in different price classes, or same major name but different campuses without noting it.
- **Not checking model/variant.** Similar phone names can have different specs.
- **Assuming campus info is uniform.** Curriculum, tuition, and focus can differ across campuses.
- **Not recording the check date.** Prices and policies can change.

## Quick exercise

1. Pick one case: two phones **or** two college majors.
2. Write your goal in 1 sentence.
3. Ask AI for a 6-row table with verification columns.
4. Check at least 3 rows against official sources, then mark their status.
5. Write one decision sentence: "I choose/consider ... because ..., but I still need to verify ..."

## Real photo example

![Two smartphones, a Galaxy Nexus and a Galaxy S III, placed side by side on a table](/images/artikel/ai-praktik-membuat-tabel-perbandingan-dengan-ai-lalu-memeriksa-isinya/foto-dua-smartphone-berdampingan-galaxy-nexus-galaxy-s-iii.jpg)
*Photo: Illythr (own work) via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Galaxy_Nexus_and_Galaxy_S_III_side_by_side.PNG) · license: [CC BY 3.0](https://creativecommons.org/licenses/by/3.0) · accessed 2026-12-31. (changed: converted from PNG to JPG, no resize; original width 960px). A real photo of two different phones — context for practicing objective device comparison.*

## Learning video

[Discover the Art of Prompting | Google AI Essentials (Grow with Google)](https://www.youtube.com/watch?v=jNNatjruXx8)

> Access note: video embedded from YouTube (`youtube-nocookie` privacy domain), checked 2026-12-31. Title/channel: "Discover the Art of Prompting | Google AI Essentials" - Grow with Google (verified via oEmbed). The video is relevant for learning how to clarify prompts and improve AI output iteratively (including requesting more useful formats). Title/provider/availability may change. The video does not replace fact-checking table rows.

## Check your result

- [ ] The table answers my question (not just neat).
- [ ] Status/source columns exist, and important claims were checked row by row.
- [ ] Rows are marked "Needs verification" when evidence is not enough.

## Summary

- AI is good at making neat comparison tables, but the contents still need checking.
- Start with a clear goal and criteria, then ask for an explicit table format.
- Verify **row by row**, not the whole table at once.
- Use statuses like "Verified", "Needs verification", and "Incorrect" to make decisions safer.
- You did it well if the table helps you decide without trusting unchecked cells.
