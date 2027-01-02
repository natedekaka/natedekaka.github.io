---
title: "AI Practice: Create a Project Assessment Rubric in 10 Minutes"
date: 2026-12-31
publishedAt: "2026-12-31T07:00:00Z"
lang: en
description: "A quick practice for creating a project assessment rubric with AI: define context, generate criteria-level-descriptor drafts, then review so it's fair, clear, and ready to use."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "literasi-ai", "prompt-engineering"]
tags: ["ai", "ai-umum", "literasi-ai", "prompt", "asesmen", "rubrik", "guru", "belajar"]
sumber:
  - nama: "OpenAI Help Center - Best practices for prompt engineering with the OpenAI API"
    url: "https://help.openai.com/en/articles/6654000-best-practices-for-prompt-engineering-with-the-openai-api"
    catatan: "official source; clear instructions, context, output format, and iteration; accessed 2026-12-31. Guidance may change."
  - nama: "Google AI for Developers - Prompt design strategies"
    url: "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    catatan: "official source; prompt strategies (clear instructions, output structure/format, iteration); accessed 2026-12-31. Guidance may change."
  - nama: "CTL at UofA (YouTube) - Creating Effective Rubrics"
    url: "https://www.youtube.com/watch?v=z2VkENHqSGg"
    catatan: "credible educational source (Centre for Teaching and Learning, University of Alberta); effective rubric concepts, types, and design considerations; checked 2026-12-31 (oEmbed title/channel available); content may change."
image: "/images/artikel/ai-praktik-membuat-rubrik-penilaian-proyek-dalam-10-menit/cover.svg"
draft: false
---

Creating a project assessment rubric often takes time. Teachers know what they want to assess, but turning that into clear criteria, performance levels, and descriptors takes energy. As a result, grading can feel subjective: "good", "not neat", or "good enough".

In this practice, you'll use AI to create a **project rubric draft in 10 minutes**. AI helps build the initial structure; you still review it so it fits your class context.

![Diagram for creating a project assessment rubric with AI](/images/artikel/ai-praktik-membuat-rubrik-penilaian-proyek-dalam-10-menit/cover.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

## Goals

After this practice, you can:

- Explain rubric components: criteria, performance levels, and descriptors.
- Write a prompt that produces a clear project rubric draft.
- Improve descriptors so they are specific and observable.
- Review a rubric before using it with students.

## What is a rubric?

A rubric is an assessment tool that explains **what is assessed** and **how good the performance is**.

Its main components:

- **Criteria** — aspects being assessed (e.g., content, design, collaboration).
- **Performance levels** — levels (e.g., 4 Excellent to 1 Needs support).
- **Descriptors** — concrete explanations for each level.

![Diagram of project rubric components](/images/artikel/ai-praktik-membuat-rubrik-penilaian-proyek-dalam-10-menit/diagram-komponen-rubrik.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

A good rubric helps teachers grade more consistently and helps students understand the quality target from the start.

## When do you need a project rubric?

Examples:

- A digital campaign poster project.
- An explainer video.
- A group presentation.
- An Informatics artifact (simple program, website, infographic).
- A project report or portfolio.

## Steps (10 minutes)

### Step 1 (2 minutes) — Write the project context

Before asking AI, prepare a short context. This is the most important part.

**Context to include:**

```text
Subject/topic: Informatics - digital account safety campaign
Project task: create a digital poster about account security
Class/age: Grade 10 high school
Work time: 1 week
Submission: poster (image) + short explanation
Assessment goal: assess content, design, and work responsibility
```

### Step 2 (2 minutes) — Ask for a rubric draft

Use a prompt that asks for a table format.

**Prompt:**

```text
Create a project assessment rubric draft as a table.

Context:
- Subject: Informatics
- Project: digital poster about account security
- Class: Grade 10 high school
- Submission: poster + short explanation

Table format:
Criteria | 4 (Excellent) | 3 (Good) | 2 (Fair) | 1 (Needs support)

Create 4-5 relevant criteria.
Descriptors must be specific, observable, and easy for students to understand.
Do not use vague words like "good" without indicators.
```

**Expected result:** an initial structured rubric table.

### Step 3 (3 minutes) — Improve descriptors

AI drafts are often still general. Ask for improvement.

**Follow-up prompt:**

```text
Improve the rubric above.
Make each descriptor more concrete and observable.
Example: instead of "good design", use "text is readable, layout is neat, colors have contrast".
Keep 4 levels, but make each level clearly different.
```

This step makes the rubric truly usable.

### Step 4 (2 minutes) — Adjust weight and class context

Ask AI to adjust, then make the final decision yourself.

**Follow-up prompt:**

```text
Add a "Weight" column (percentage) with a total of 100%.
Adjust it for a Grade 10 high school project.
Give a concise final version.
```

You can change weights based on learning priorities (e.g., content 40%, design 25%, creativity 20%, process 15%).

### Step 5 (1 minute) — Quick check before use

Before sharing with students, check:

- Can students understand each descriptor?
- Are levels 4, 3, 2, 1 clearly different?
- Were all criteria actually taught/assigned?
- Could two teachers use this rubric with fairly consistent results?

If something doesn't fit, ask AI to revise only that part.

## Example rubric draft (short)

| Criteria | 4 (Excellent) | 3 (Good) | 2 (Fair) | 1 (Needs support) |
|---|---|---:|---:|---|
| Content | Account safety message is accurate, complete, and relevant. | Accurate, with 1 part missing. | Some parts are inaccurate/incomplete. | Message does not match the goal. |
| Design clarity | Layout is neat, text readable, visuals support the message. | Fairly neat and readable. | Less neat or partly hard to read. | Hard to read/disorganized. |
| Creativity | Visual idea is original and engaging without reducing clarity. | Some engaging ideas, can be stronger. | Idea is still generic. | No clear effort to develop ideas. |
| Process/responsibility | Submitted on time and followed all instructions. | On time, 1 instruction missed. | Late or several instructions missed. | Did not follow key instructions. |

*Note: this is a draft example. Adjust criteria and weights to your learning goals, curriculum, and class agreement.*

## Ready-to-use prompt template

```text
Create a project assessment rubric as a table.

Context:
- Subject/topic: [ ... ]
- Project/task: [ ... ]
- Class/level: [ ... ]
- Submission/product: [ ... ]
- Assessment goal: [ ... ]

Format:
Criteria | 4 (Excellent) | 3 (Good) | 2 (Fair) | 1 (Needs support) | Weight

Rules:
- Only 4-6 criteria.
- Descriptors must be specific, observable, simple language.
- Make each level clearly different.
- No vague words without indicators.
- Total weight 100%.
```

## Common mistakes

- **Vague descriptors.** "Very creative" without indicators is hard to grade consistently.
- **Too many criteria.** The rubric becomes tiring to use. Start with 4-6 criteria.
- **Levels are not clearly different.** Level 3 and 4 feel the same.
- **Not aligned with the task.** Criteria assess things that were never taught.
- **Trusting the AI draft as-is.** AI helps structure; teachers still need to adapt to class context.

## Real photo example

![Students working on a project together in class](/images/artikel/ai-praktik-membuat-rubrik-penilaian-proyek-dalam-10-menit/foto-siswa-mengerjakan-proyek-bersama.jpg)
*Photo: Aaron Truth (own work) via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Students_doing_project_work_together.jpg) · license: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) · accessed 2026-12-31. (changed: resized to 1280px width, JPG compression). Real-world context of students doing project work that can be assessed with a rubric.*

## Learning video

[Creating Effective Rubrics (CTL at UofA)](https://www.youtube.com/watch?v=z2VkENHqSGg)

> Access note: video embedded from YouTube (`youtube-nocookie` privacy domain), checked 2026-12-31. Title/channel: "Creating Effective Rubrics" - CTL at UofA (Centre for Teaching and Learning, University of Alberta), verified via oEmbed. Relevant for understanding effective rubric concepts and design considerations. Title/provider/availability may change.

## Check your result

- [ ] Rubric criteria match the assignment goal.
- [ ] Descriptors for each level are clear and distinguishable.
- [ ] The rubric was reviewed and adjusted before grading students.

## Summary

- A rubric makes project assessment clearer, fairer, and easier to understand.
- AI can help draft a rubric quickly: criteria, levels, and descriptors.
- Rubric quality depends on task context and specific descriptors.
- Teachers still need to review and adapt the rubric before using it in class.
