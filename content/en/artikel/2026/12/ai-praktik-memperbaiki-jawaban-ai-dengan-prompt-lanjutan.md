---
title: "AI Practice: Refining AI Answers with Follow-up Prompts"
date: 2026-12-30
publishedAt: "2026-12-30T12:30:00Z"
lang: en
description: "A hands-on practice for fixing messy AI answers with follow-up prompts until they are concise, clear, and in the right format. Includes before-after examples, prompt templates, and a verification checklist."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "literasi-ai", "prompt-engineering"]
tags: ["ai", "ai-umum", "literasi-ai", "prompt", "belajar", "tutorial"]
sumber:
  - nama: "OpenAI Help Center - Best practices for prompt engineering with the OpenAI API"
    url: "https://help.openai.com/en/articles/6654000-best-practices-for-prompt-engineering-with-the-openai-api"
    catatan: "official source; guidance on clear/specific instructions, context, and iterative output improvement; accessed 2026-12-30. Guidance may change."
  - nama: "Google AI for Developers - Prompt design strategies"
    url: "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    catatan: "official source; prompt design strategies (clear instructions, format, examples, iteration); accessed 2026-12-30. Guidance may change."
  - nama: "OpenAI Help Center (ID) - Menggunakan Mode Belajar di ChatGPT"
    url: "https://help.openai.com/id-id/articles/11780217-using-study-mode-in-chatgpt"
    catatan: "official source; example of step-by-step learning with guiding questions and comprehension checks; accessed 2026-12-30."
  - nama: "Grow with Google (YouTube) - Discover the Art of Prompting | Google AI Essentials"
    url: "https://www.youtube.com/watch?v=jNNatjruXx8"
    catatan: "official/educational source; relevant section: Improve AI output through iteration (around 18:10); checked 2026-12-30; content may change."
image: "/images/artikel/ai-praktik-memperbaiki-jawaban-ai-dengan-prompt-lanjutan/cover.svg"
draft: false
---

The first answer from AI is often not ready to use: too long, messy, or not in the format you need. That's normal. The goal is not to get a perfect answer on the first try, but to know how to **improve it with follow-up prompts**.

In this practice, you'll learn how to turn a messy AI answer into one that is **concise, clear, and in the right format** through step-by-step revision.

![Diagram for refining AI answers: problem, follow-up prompt, clean result](/images/artikel/ai-praktik-memperbaiki-jawaban-ai-dengan-prompt-lanjutan/cover.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

## Goals

After this practice, you can:

- Identify why an AI answer feels messy (missing context, goal, or format).
- Write follow-up prompts to improve an answer without starting over.
- Ask for output in a clear format (bullets, table, steps, or a short summary).
- Check the revised result so it stays accurate and useful.

## Prerequisites

- Knowledge: basic chatbot use (typing a prompt and reading the response).
- Mindset: willing to try 2–3 rounds of revision, not stopping at the first answer.

## Tools & materials

- Device: laptop/PC/phone with a browser.
- Account/access: an AI chatbot (ChatGPT, Gemini, Claude, or similar). Features and UI may vary.
- Material: one real task, such as summarizing a lesson, making a step list, or cleaning up an explanation.

## Estimated time & difficulty

- Estimated time: 15–25 minutes.
- Level: beginner.

## Quick concept

A follow-up prompt is an **extra instruction after the first answer** to improve the result. Instead of starting over, you give correction direction.

An effective pattern:

1. **Name the problem** — what is missing or wrong in the first answer.
2. **Set clear constraints** — length, tone, audience, or what to avoid.
3. **Specify the output format** — bullets, table, numbered steps, or a short paragraph.
4. **Ask for a revision, not a new answer** — for example, “revise your previous answer...”.

This aligns with official prompting guidance: clear and specific instructions, enough context, and iteration until the result fits.

## Companion video (optional)

[Discover the Art of Prompting | Google AI Essentials (Grow with Google)](https://www.youtube.com/watch?v=jNNatjruXx8)

*Access note: official video source (Grow with Google/Google). Relevant section: "Improve AI output through iteration" (around 18:10 in the video). Checked 2026-12-30 (link opened normally; playback depends on network/device). The player uses the privacy-enhanced `youtube-nocookie` domain. Content may change.*

## Steps

### Step 1 — Ask for an initial answer (let it be rough)

Start with a simple prompt for a real task.

**Example initial prompt:**

```text
Explain what phishing is.
```

**Expected result:** The AI gives an explanation, but it may be too general, too long, or not in a useful format.

### Step 2 — Identify what's wrong

Before fixing it, decide what the problem is. Common issues:

- Too long / too short.
- Too technical.
- No examples.
- Hard to read.
- Doesn't answer the core question.

**Quick note:** focus on 1–2 main problems so the revision stays clear.

### Step 3 — Send a follow-up prompt with constraints

Use a specific follow-up prompt.

**Example follow-up prompt:**

```text
Revise your previous answer.
Goal: for beginner high school students.
Constraints: maximum 120 words, simple language.
Format: 1 short paragraph + 3 bullet points for phishing warning signs.
Do not use technical terms without a brief explanation.
```

**Expected result:** The answer is shorter, better matched to the audience, and clearly formatted.

### Step 4 — Ask for a format fix

If the content is already right but the layout is messy, ask only for a format fix.

**Example:**

```text
The content is good. Now reformat it as:
- Definition (1 sentence)
- 3 warning signs (bullets)
- 3 prevention steps (bullets)
Use simple language.
```

**Expected result:** The structure becomes cleaner without changing the core content.

### Step 5 — Verify and ask for a final correction

AI can still be wrong or overconfident. Do a quick check:

- Does the definition make sense?
- Are the prevention steps realistic?
- Are there claims that should be checked against sources?

If something is doubtful, ask the AI to flag it.

**Example verification prompt:**

```text
Check your answer again. Mark parts that need verification from trusted sources, and revise sentences that sound too certain.
```

## Before-after example (brief)

**Before (problem):** long answer, big paragraphs, mixed terms, no practical steps.

**After follow-up prompt (better):**

- Clear definition (1 sentence).
- Phishing warning signs (3 bullets).
- Prevention steps (3 bullets).
- Language matched to the audience (beginner high school students).

The point: you don't need a “magic” first prompt; you need clear **iteration**.

## Follow-up prompt template

Use this template and adapt it:

```text
Revise your previous answer.

Problems in the previous answer:
- [too long / missing examples / messy format / etc.]

Goal/audience:
- [e.g., grade 10 students / general readers / teachers]

Constraints:
- [maximum ... words]
- [simple / formal language]
- [avoid ...]

Output format I want:
- [table / bullets / numbered steps / 1 paragraph + bullets]

If any information is uncertain, write "Needs verification".
```

## Troubleshooting

- **Still too long:** set a word/sentence limit, e.g., “maximum 100 words”.
- **Still messy format:** specify the format explicitly (bullets/table/numbers) and show the structure.
- **Too technical:** define the audience and ask for brief explanations of terms.
- **AI changes content that was already correct:** say “keep points A, B, C; only fix the format”.
- **AI sounds confident but doubtful:** ask for sources/“Needs verification” labels and check trusted sources.

## Check your result

- [ ] I can name what's wrong with the first answer (too long/wrong format/wrong tone/etc.).
- [ ] My follow-up prompt states the problem + constraints + output format.
- [ ] I checked important parts (facts/numbers/terms) before using the answer.

## Summary

- The first AI answer often needs improvement, and that's normal.
- A good follow-up prompt states the problem, constraints, and output format.
- Small iterations (2–3 rounds) are usually more effective than one huge prompt.
- Always verify important parts before using them for learning or assignments.
- You did it well if the revised answer fits the goal without changing facts that were already correct.
