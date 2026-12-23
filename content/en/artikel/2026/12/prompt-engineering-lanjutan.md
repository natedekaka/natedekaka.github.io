---
title: "Advanced Prompt Engineering: From Ordinary Prompts to Chain-of-Thought & Role Prompting"
date: 2026-12-23
publishedAt: "2026-12-23T12:47:43Z"
description: "A prompt engineering sequel: role prompting, few-shot, decomposition, chain-of-thought, self-check, ready-to-use templates, good vs bad examples, and school-task exercises."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "prompt-engineering", "literasi-ai"]
tags: ["ai", "prompt-engineering", "literasi-digital", "informatika-sma"]
sumber:
  - nama: "OpenAI - Prompt engineering"
    url: "https://platform.openai.com/docs/guides/prompt-engineering"
    catatan: "official guide; accessed 2026-12-23"
  - nama: "Google - Gemini API: Prompt design strategies"
    url: "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    catatan: "official documentation; accessed 2026-12-23"
  - nama: "Anthropic - Prompt engineering overview"
    url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview"
    catatan: "official documentation; accessed 2026-12-23"
  - nama: "Wei et al. - Chain-of-Thought Prompting Elicits Reasoning in Large Language Models"
    url: "https://arxiv.org/abs/2201.11903"
    catatan: "CoT paper; accessed 2026-12-23"
  - nama: "Kojima et al. - Large Language Models are Zero-Shot Reasoners"
    url: "https://arxiv.org/abs/2205.11916"
    catatan: "zero-shot CoT paper; accessed 2026-12-23"
  - nama: "Kong et al. - Better Zero-Shot Reasoning with Role-Play Prompting"
    url: "https://arxiv.org/abs/2308.07702"
    catatan: "role-play prompting paper; accessed 2026-12-23"
image: "/images/artikel/prompt-engineering-lanjutan/cover.svg"
draft: false
lang: en
---

In the first article, we learned the basics of writing a prompt: task, context, format, and constraints. That is enough for many things. But sometimes AI answers are still shallow, rambling, or confident yet wrong.

"Advanced" does not mean secret incantations. What changes is that you:

- set a **role** and an **audience**,
- provide **examples**,
- break the task down,
- ask for **reasoning** before a conclusion,
- and ask AI to **check itself** before handing in an answer.

This article continues that foundation with techniques students can still use easily: role prompting, few-shot, decomposition, chain-of-thought, self-check, and meta-prompting. It includes good vs bad examples, ready-to-use templates, and exercises for school tasks.

![Illustration: a structured prompt with role, task, context, steps, format, and check, plus an answer that plans, works, and checks](/images/artikel/prompt-engineering-lanjutan/cover.svg)

## Learning goals

After reading this article, you should be able to:

- Tell basic prompts from more structured advanced prompts.
- Use role prompting usefully, not just as flattery.
- Provide examples (few-shot) with a consistent format.
- Break a large task into small steps.
- Request chain-of-thought in a safe and checkable way.
- Ask AI to review its own answer against a rubric.
- Compose and improve prompts for school assignments.
- Recognize traps: plausible but wrong reasoning, and roles that add no expertise.

## Core concepts

### 1. What changes at the advanced level?

| Basic level | Advanced level |
|---|---|
| "Explain X" | "You are an X teacher. Explain to grade Y students, in order Z." |
| One instruction | The task is split into steps |
| No examples | 1–3 input-output examples |
| Answer directly | Ask for brief reasoning, then the answer |
| Trust the result | Ask for a self-check against a rubric |
| Free format | Format and constraints are specified |

The point is not a longer prompt but **more precise information** and **clearer checking**.

### 2. Anatomy of an advanced prompt

```text
You are [a relevant, specific role].

Task: [what should be done].
Context: [audience, material, level of understanding, sources].
Reasoning: [ask for key steps or considerations, not guesses].
Format: [table / points / numbered steps / at most N words].
Constraints: [language, prohibitions, do not add new facts].
Check: [before finalizing, verify against...].
```

Not every part is needed every time. For a simple task, task + format is enough. For calculation problems, "reasoning" and "check" help most.

![Anatomy of an advanced prompt: role, task, context, reasoning, format, constraints, and check](/images/artikel/prompt-engineering-lanjutan/anatomi-prompt.svg)

### 3. Role prompting: giving a useful role

Role prompting means telling AI **who** it is ostensibly answering as, for **whom**, and in what **style**.

Useful roles:

- "You are a high school Informatics teacher who explains step by step and defines foreign terms."
- "You are a strict but polite editor focused on sentence clarity."
- "You are a study partner who asks back before giving an answer."

Less useful roles:

- "You are the smartest AI in the world." (adds no information)
- "You are a doctor, diagnose my illness." (dangerous; AI is not a doctor)

Role-play prompting research shows that giving a role can trigger better reasoning on some tasks compared with an ordinary zero-shot prompt. But results depend on the task and the model. A role does **not** give AI expertise it does not have.

Role template:

```text
You are [role] with [relevant trait].
Explain to [audience] who [level of understanding].
Focus on [what matters], avoid [what misleads].
```

### 4. Few-shot: giving examples

If AI must imitate a specific style or format, show 1–3 examples.

```text
Task: turn news sentences into short headlines.

Example:
Input: "The government added scholarship quota for high school students."
Output: "High School Scholarship Quota Increased"

Input: "The school held waste sorting training on Friday."
Output: "Waste Sorting Training at School"

Now:
Input: "[your sentence]"
Output:
```

Rules:

- Keep example formatting consistent.
- Include one slightly hard example, not only easy ones.
- Do not give contradictory examples.
- For Indonesian-language tasks, use Indonesian examples.

### 5. Decomposition: break up a big task

A task like "make a complete presentation" is too large. Split it:

```text
Do one step first, then stop and wait.
Step 1: create a 5-slide outline from this text.
```

After the outline is approved:

```text
Step 2: write slides 1–2 from the approved outline.
```

The benefit: you can check each step, and an error does not spread through the entire output.

### 6. Chain-of-thought: asking for reasoning

**Chain-of-thought (CoT)** is a technique that asks the model to show intermediate steps before the final answer.

Zero-shot CoT is simple:

```text
Solve this problem. Think step by step, then give the final answer.
```

Few-shot CoT gives an example that includes steps:

```text
Example:
Problem: 12 apples are split into 3 boxes. How many per box?
Steps: 12 / 3 = 4.
Answer: 4 apples.

Now:
Problem: [your problem]
```

CoT research shows improvements on reasoning tasks such as arithmetic, logic, and symbolic problems, especially with large models. But:

- CoT is **not proof** that the answer is right. A model can produce plausible but wrong steps.
- For simple tasks (recall, definitions, creativity), CoT can make answers wordy.
- Some "reasoning" models have internal reasoning that is not always displayed. You can ask for a **summary of key steps** instead of forcing the entire process.

A safe way:

```text
Write the key steps (at most 5), then the final answer.
After that, double-check the calculation a different way.
```

### 7. Easy self-consistency: two ways, then compare

Full self-consistency samples several answers and picks the most consistent one. The classroom version is simpler:

```text
Solve this problem in two different ways.
Then compare both results.
If they differ, explain which is more trustworthy and why.
```

This trains students to see that one answer is not automatically correct.

### 8. Self-check with a rubric

Before accepting an answer, ask AI to grade itself against criteria **you** choose:

```text
Before finalizing, grade your answer with this rubric:
- Factual accuracy: 1–5
- Clarity: 1–5
- Completeness: 1–5
If any score is below 4, improve it first, then show the final version.
```

Careful: self-checks can also be wrong. A rubric guides the model; it does not guarantee correctness.

### 9. Format, constraints, and meta-prompting

**Format**: table, points, numbered steps, JSON, or a word limit.

```text
Format: 3-column table (claim | evidence | source).
```

**Constraints**: what is not allowed.

```text
Constraints: do not add facts not in the text. If unsure, write "not mentioned".
```

**Meta-prompting**: ask AI to improve your prompt.

```text
My prompt: "[original prompt]"
Task: improve this prompt so it is clearer.
Do not answer the question itself.
Add missing context, format, and checking criteria.
Show the new prompt in one text block.
```

### 10. Technique summary

| Technique | When it helps | Example addition | Risk |
|---|---|---|---|
| Role prompting | Style and audience need steering | "You are a patient teacher" | Feels smart without being smarter |
| Few-shot | Format/style must be imitated | 2 input-output examples | Bad examples get copied |
| Decomposition | Large, sequential tasks | "Do step 1 only" | More back-and-forth |
| Chain-of-thought | Math, logic, analysis | "Write the key steps" | Reasoning can be wrong |
| Self-consistency | Answers may vary | "Solve it two ways" | Longer output |
| Self-check | Final quality matters | "Grade with the rubric" | Can overrate itself |
| Format/constraints | Output must be usable | "Table, at most 100 words" | Too rigid |
| Meta-prompting | The prompt is not effective yet | "Improve this prompt" | Prompt becomes too long |

### 11. Good vs bad examples

**Example 1 — explaining history**

Less effective:

```text
Explain the Diponegoro War.
```

Better:

```text
You are a high school history teacher who explains cause and effect,
not memorized dates.

Task: explain the Diponegoro War in 3 parts:
(1) main causes, (2) brief course, (3) impact.
Context: grade XI students; the textbook mentions land conflict and
Dutch intervention.
Format: 5 points, at most 2 sentences each.
Steps: before answering, write a 3-part outline on the first line.
Constraints: mention years only if you are sure; flag parts that
need checking in the textbook.
```

**Example 2 — a math problem**

Less effective:

```text
What is 3/4 + 2/5?
```

Better:

```text
Solve 3/4 + 2/5.
Write the key steps: common denominator, add, simplify.
Then the final answer.
After that, check again a second way (convert to decimals).
If the results differ, explain the mistake.
```

**Example 3 — writing an essay**

Less effective:

```text
Write an essay about plastic waste.
```

Better:

```text
You are a strict but polite editor.
I am writing an essay about plastic waste.
Your task: (1) ask 3 questions that sharpen my thesis,
(2) wait for my answers,
(3) give feedback on my opening paragraph with a rubric:
    clear thesis, enough evidence, smooth sentences,
(4) do not rewrite my paragraph.
```

Notice: a better prompt is not always longer. What matters is **clear purpose, context, and checking**.

![Comparison of a short ordinary prompt with an advanced prompt containing a role, context, steps, format, and check](/images/artikel/prompt-engineering-lanjutan/contoh-bagus-jelek.svg)

### 12. The technique ladder

Not every task needs every technique. Use the simplest one that is enough.

![Technique ladder from basic prompt, role prompting, few-shot, decomposition, chain-of-thought, to self-check](/images/artikel/prompt-engineering-lanjutan/tangga-teknik.svg)

## Ready-to-use templates

### A. Tutor with steps

```text
You are a patient high school [subject] teacher.
Task: help me understand [concept], not just give the answer.
Context: I am in grade [X/XI/XII]; I understand [this], I am confused about [that].
Steps: (1) explain the core, (2) give an example, (3) ask 1 comprehension question.
Format: at most 200 words.
Constraints: flag any part that is simplified.
```

### B. Tiered practice questions

```text
Create 5 questions about [topic] for grade [X/XI/XII].
Rules: 3 easy, 2 medium. Show the questions first; wait for my answers.
After I answer, give the key + key steps + likely mistakes.
Constraints: stay within [material scope].
```

### C. Essay feedback

```text
You are a strict but polite editor.
This is my paragraph: "[paste]".
Give feedback with a rubric: thesis, evidence, structure, style.
Format: 2 strengths, 3 concrete fixes, 1 question for me.
Constraints: do not rewrite my paragraph.
```

### D. Layered summary

```text
Summarize the following text at 3 levels:
(1) 1 sentence, (2) 3 points, (3) 1 paragraph.
Use only this text. Flag anything not mentioned.
[paste text]
```

### E. Code debugging

```text
You are a programming mentor.
Code: [paste].
Expected behavior: [explain].
Task: (1) find the problematic line, (2) explain the cause,
(3) give a minimal fix, (4) give 2 test cases.
Constraints: do not rewrite the whole program.
```

### F. Meta-prompt

```text
My prompt: "[original prompt]".
Task: improve it, do not answer its question.
Add: audience, context, format, constraints, and how to check the result.
Show the new prompt in one block.
```

[Download these templates (Markdown)](/files/prompt-lanjutan/template-prompt-lanjutan-en.md)

## Case study: one assignment, four prompt levels

Assignment: "Explain the impact of social media on teenagers."

| Version | Prompt | What is added | What usually changes |
|---|---|---|---|
| 1 | "Explain the impact of social media." | — | A generic answer |
| 2 | "Explain the impact of social media for grade X students." | Audience | Better fit to the level |
| 3 | "You are a balanced teacher. Explain 3 positive and 3 negative impacts for grade X students in a table, at most 2 sentences per cell." | Role + format + limit | Tidier and more measurable |
| 4 | Version 3 + "For each claim give one piece of evidence or mark 'needs evidence'. Before finalizing, check for exaggerated claims." | Evidence + self-check | More honest, but still needs verification |

The conclusion: level 4 is not "magic", but it gives AI clearer structure and criteria. You still have to check the content.

## School-task exercises

### Exercise 1: Raise the prompt's level

Take this simple prompt and improve it with: role, audience, format, and one checking step.

```text
Explain photosynthesis.
```

Write your new version here:

```text
You are ______________________________________________
Task: ________________________________________________
Context: _____________________________________________
Steps: _______________________________________________
Format: ______________________________________________
Constraints/check: ___________________________________
```

### Exercise 2: Compare two roles

Send the same prompt twice:

- "You are a teacher explaining slowly."
- "You are a classmate explaining casually."

Note: which was easier to understand, which was more accurate, and which was faster.

### Exercise 3: Two ways

Ask AI to solve one problem in two different ways. Check whether the answers agree. If they differ, do not just pick one: check the textbook.

### Exercise 4: Test the reasoning

Take a CoT answer from AI. Pick one step, then:

1. Rewrite that step in your own words.
2. Calculate or check it yourself.
3. Mark whether it is correct.

If one step is wrong, the whole answer needs checking.

### Exercise 5: Swap prompts

Swap prompts with a friend. Ask them to judge:

- Is the task clear?
- Is the audience clear?
- Is the format executable?
- Is there a way to check the result?

## Checklist before sending a prompt

- [ ] The task is single and clear.
- [ ] Audience and level of understanding are stated.
- [ ] Context or sources are provided.
- [ ] Output format is specified.
- [ ] Constraints are set (length, language, no adding facts).
- [ ] There is a checking method (key steps, rubric, or two ways).
- [ ] No personal data or confidential documents.
- [ ] I know which parts I must verify myself.

## Traps and ethics

- **CoT is not proof.** Fluent reasoning can still be wrong. Verify the key steps.
- **A role is not expertise.** "You are a doctor" does not make AI able to diagnose. For health issues, consult a professional.
- **Never send personal data.** Full names, ID numbers, addresses, grades, or other people's photos do not belong in a prompt.
- **Academic integrity.** AI may support practice and feedback, not submit work as yours without understanding.
- **Do not judge people with AI.** Models can be biased and wrong.
- **Watch dependency.** If you always ask for the answer before trying, your own skill never trains.

## Learning videos

[Prompt Engineering Tutorial – Master ChatGPT and LLM Responses](https://www.youtube.com/watch?v=_ZvnD73m40o)

*Video: freeCodeCamp.org via YouTube, 41:36. Accessed 2026-12-23.*

[Advanced Prompt Engineering: OpenAI Hackathon](https://www.youtube.com/watch?v=kr5X3QvPzvM)

*Video: Microsoft DevRadio via YouTube, 1:24:05. Accessed 2026-12-23.*

## Summary

- Advanced prompting = role, examples, decomposition, reasoning, format, and checking.
- Role prompting helps with style and audience; it does not add expertise.
- Few-shot imitates format; consistent examples matter more than many examples.
- Decomposition stops errors from spreading.
- Chain-of-thought helps reasoning, but the reasoning can be wrong.
- Self-check and two-way solving help catch errors; they do not eliminate them.
- Templates are starting points; verification is still a human job.

## References

- OpenAI. *Prompt engineering*. https://platform.openai.com/docs/guides/prompt-engineering (accessed 2026-12-23).
- Google. *Gemini API: Prompt design strategies*. https://ai.google.dev/gemini-api/docs/prompting-strategies (accessed 2026-12-23).
- Anthropic. *Prompt engineering overview*. https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview (accessed 2026-12-23).
- Wei, J. et al. *Chain-of-Thought Prompting Elicits Reasoning in Large Language Models*. https://arxiv.org/abs/2201.11903 (accessed 2026-12-23).
- Kojima, T. et al. *Large Language Models are Zero-Shot Reasoners*. https://arxiv.org/abs/2205.11916 (accessed 2026-12-23).
- Kong, A. et al. *Better Zero-Shot Reasoning with Role-Play Prompting*. https://arxiv.org/abs/2308.07702 (accessed 2026-12-23).
