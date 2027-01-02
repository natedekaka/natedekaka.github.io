---
title: "AI Practice: Understanding Math Word Problems Step by Step"
date: 2026-12-31
publishedAt: "2026-12-31T05:00:00Z"
lang: en
description: "A hands-on practice for using AI as a guide to understand math word problems: find what is known and asked, plan the steps, and check your work without asking for the final answer right away."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "literasi-ai", "prompt-engineering"]
tags: ["ai", "ai-umum", "literasi-ai", "prompt", "matematika", "soal-cerita", "belajar"]
sumber:
  - nama: "OpenAI Help Center - Study mode in ChatGPT"
    url: "https://help.openai.com/en/articles/11780217-study-mode-in-chatgpt"
    catatan: "official source; Study mode helps with step-by-step learning through guiding questions, hints, and comprehension checks instead of giving the answer right away; accessed 2026-12-31. Features may change."
  - nama: "OpenAI - Introducing study mode in ChatGPT"
    url: "https://openai.com/index/chatgpt-study-mode/"
    catatan: "official source; announcement of a step-by-step learning experience designed to help understand the process, not just the answer; accessed 2026-12-31."
  - nama: "Google AI for Developers - Prompt design strategies"
    url: "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    catatan: "official source; clear prompts, context, and iteration for better results; accessed 2026-12-31. Guidance may change."
  - nama: "OpenAI (YouTube) - Introducing ChatGPT Study Mode"
    url: "https://www.youtube.com/watch?v=XDYilxy1dn8"
    catatan: "official source; introduction video for step-by-step learning mode; checked 2026-12-31 (oEmbed title/channel available); content may change."
image: "/images/artikel/ai-praktik-memahami-soal-cerita-matematika-langkah-demi-langkah/cover.svg"
draft: false
---

Math word problems often feel hard not because the calculation is difficult, but because the story is not clear yet: what is known, what is being asked, and which step makes sense.

In this practice, AI is used as a **learning guide**, not an answer machine. You'll ask AI to help you understand the problem step by step, but **you find the final answer yourself**.

![Diagram for understanding math word problems with AI step by step](/images/artikel/ai-praktik-memahami-soal-cerita-matematika-langkah-demi-langkah/cover.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

## Goals

After this practice, you can:

- Use AI to break a word problem into understandable parts.
- Find "what is known" and "what is asked" with guiding questions.
- Ask for strategy hints without asking for the final answer.
- Check your own calculation steps more carefully.

## Why do word problems feel hard?

Word problems combine two things: **understanding language** and **choosing the right math operation**. Many people jump straight to a formula, but the first step is understanding the story.

You usually need:

1. What information is given? (**known**)
2. What is being asked? (**asked**)
3. Which operation/strategy fits? (**plan**)
4. Does the result make sense? (**check**)

AI can help with all four steps, as long as you give the right prompt.

## Key principle: AI guides, not answers

If you ask "what's the answer?", AI may give a quick result. You get an answer, but not always the understanding.

A better prompt:

```text
Don't give the final answer.
Help me understand this word problem step by step.
```

This way, AI acts like a tutor: asking guiding questions, giving small hints, and checking understanding.

## Example word problem

We'll use a simple example:

> Ani bought 3 boxes of pencils. Each box contains 12 pencils. Ani gave 8 pencils to her younger sibling. How many pencils does Ani have left?

This can be solved quickly, but we use it to practice the thinking process.

![Diagram of 4 steps for understanding a word problem: known, asked, plan, calculate and check](/images/artikel/ai-praktik-memahami-soal-cerita-matematika-langkah-demi-langkah/diagram-langkah-soal-cerita.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

## Practice steps

### Step 1 — Paste the problem and set AI's role

Start with a clear prompt.

**Prompt:**

```text
I want to learn how to understand a math word problem.
Don't give the final answer.
Guide me step by step with questions.

Problem:
Ani bought 3 boxes of pencils. Each box contains 12 pencils.
Ani gave 8 pencils to her younger sibling.
How many pencils does Ani have left?
```

**Expected result:** AI asks guiding questions instead of immediately writing "28".

### Step 2 — Ask AI to find "known" and "asked"

If AI moves too fast, narrow the request.

**Follow-up prompt:**

```text
Help me fill in only these two parts first:
1. Known
2. Asked
Don't continue to the calculation.
```

**The answer you're looking for (example):**

- Known: 3 boxes of pencils, 12 pencils per box, 8 pencils given away.
- Asked: how many pencils Ani has left.

**Self-check:** is any important information missing?

### Step 3 — Ask for a plan hint, not the answer

Now ask AI to help choose a strategy.

**Follow-up prompt:**

```text
Based on what's known and asked, which operation should I do first?
Give a short hint only, don't calculate to the final answer.
```

**Expected hint:** find the total first (3 boxes x 12), then subtract 8.

If you're confused, ask again:

```text
Why multiply first? Explain in simple language.
```

### Step 4 — Calculate yourself, then ask AI to check

This is the important part: you do the calculation.

**Prompt:**

```text
I'll try calculating myself.
Total pencils = 3 x 12 = 36.
Remaining = 36 - 8 = 28.
Check my steps. Don't just say right/wrong; explain why.
```

**Expected result:** AI checks the steps and explains why they make sense.

### Step 5 — Ask for a similar practice problem

To really understand, ask for a new exercise.

**Prompt:**

```text
Make 1 similar word problem with different numbers.
Don't give the answer.
After I answer, check my steps.
```

This helps you practice the pattern, not memorize one answer.

## Bad prompt vs tutor prompt

| Prompt | What often happens | Better for learning? |
|---|---|---|
| "Solve this problem: ..." | AI gives the final answer right away. | Not great for learning |
| "Explain the answer." | AI may explain, but you stay passive. | Okay |
| "Don't give the final answer. Help me find what's known, what's asked, then give step hints." | You think along. | Better |

## Ready-to-use prompt template

```text
I want to understand this math word problem.
Don't give the final answer.

Guide me in this order:
1. Ask what I already understand from the problem.
2. Help me write "known".
3. Help me write "asked".
4. Give a hint for the strategy/operation (without calculating to the end).
5. After I answer, check my steps and show what needs fixing.

Problem:
[PASTE THE PROBLEM HERE]
```

## Common mistakes

- **Asking for the final answer right away.** Fast, but your thinking process doesn't grow.
- **Not reading the problem yourself.** AI replaces understanding instead of supporting it.
- **Accepting AI's steps without checking.** AI can miscalculate or misunderstand the problem.
- **Not checking if the result makes sense.** Example: the remaining pencils should be less than the total.
- **Prompt is too vague.** Without "don't give the final answer", AI tends to solve it immediately.

## Quick exercise

Try this problem with AI:

> Budi has 24 marbles. He shares them equally among 4 friends. Then each friend gives 1 marble back to Budi. How many marbles does Budi have now?

Use these rules:

1. Don't ask for the final answer.
2. Ask AI to help find known and asked first.
3. Calculate it yourself.
4. Ask AI to check your steps.

## Images (SVG diagrams)

> Needs verification: a real photo has not been added yet. This topic is a learning/practice process for word problems (abstract, not a physical object/device/lab). There is no real photo that directly serves as primary evidence for the material. This article uses original SVG diagrams. If a relevant own/permissioned photo becomes available later (e.g., an authorized learning activity), it can be added before publishing.

## Learning video

[Introducing ChatGPT Study Mode (OpenAI)](https://www.youtube.com/watch?v=XDYilxy1dn8)

> Access note: video embedded from YouTube (`youtube-nocookie` privacy domain), checked 2026-12-31. Title/channel: "Introducing ChatGPT Study Mode" - OpenAI (verified via oEmbed). The video is relevant to step-by-step learning (guiding the process, not just giving an answer). Title/provider/availability may change.

## Check your result

- [ ] I understand what's given and what's asked.
- [ ] I can explain the steps, not just the final answer.
- [ ] The final result makes sense (units/numbers).

## Summary

- Word problems are easier when broken into: known, asked, plan, check.
- AI is most useful as a guide, not a final-answer giver.
- A good prompt sets a clear boundary: "don't give the final answer, guide me step by step".
- Still calculate and check yourself so you understand the process, not just the result.
