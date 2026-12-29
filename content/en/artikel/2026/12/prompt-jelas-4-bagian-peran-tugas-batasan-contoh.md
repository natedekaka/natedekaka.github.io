---
title: "AI Practice: A Clear Prompt in 4 Parts — Role, Task, Constraints, Example"
date: 2026-12-29
publishedAt: "2026-12-29T12:00:00Z"
description: "A practical guide to writing clear AI prompts with 4 parts: Role, Task, Constraints, and Example. Includes before-and-after examples you can copy and adapt."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "literasi-ai", "prompt-engineering"]
tags: ["ai", "literasi-digital", "prompt"]
lang: en
sumber:
  - nama: "OpenAI Help Center - Best practices for prompt engineering with the OpenAI API"
    url: "https://help.openai.com/en/articles/6654000-best-practices-for-prompt-engineering-with-the-openai-api"
    catatan: "prompt engineering practice guide (clear instructions, context, examples, constraints); accessed 2026-12-29. Practices/features may change."
  - nama: "Google AI for Developers - Prompt design strategies"
    url: "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    catatan: "prompt design strategy guide (context, instructions, examples/few-shot, format); accessed 2026-12-29. Guidance may change."
  - nama: "Anthropic Docs - Prompt engineering overview"
    url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview"
    catatan: "prompt engineering techniques overview (clear, specific, examples, structure); accessed 2026-12-29. Guidance may change."
image: "/images/artikel/prompt-jelas-4-bagian-peran-tugas-batasan-contoh/cover.svg"
draft: false
---

Have you ever asked an AI for help, but the answer was too generic, too long, or off target? Often the problem is not only the AI — it's the **prompt** (the instruction) we give.

The good news: you don't need to be technical to write a better prompt. Use a simple 4-part pattern: **Role, Task, Constraints, Example**. In this article, you'll see how to turn a vague prompt into one that produces a result you can actually use.

![Diagram of 4 prompt parts: Role, Task, Constraints, Example producing a clearer prompt](/images/artikel/prompt-jelas-4-bagian-peran-tugas-batasan-contoh/cover.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

## Learning goals

After reading this article, you will be able to:

- Explain why overly vague prompts often produce poor answers.
- Write a prompt using 4 parts: Role, Task, Constraints, and Example.
- Turn a vague prompt into a clearer, ready-to-use prompt.
- Check AI output critically before using it.

## Core concept

### Why do "vague" prompts fail?

AI cannot read your mind. If the instruction is just "make AI material", the AI has to guess: what topic, for whom, how long, what tone, and what format. Those guesses are what often make the result miss the mark.

Compare:

| Vague prompt | Problem |
|---|---|
| "Explain AI." | Too broad: what angle, for whom, how long? |
| "Make some questions." | No subject, grade level, number, or question type. |
| "Fix this writing." | Unclear what to fix and what style is wanted. |

### The 4 parts of a clear prompt

Use these 4 parts as a framework. It doesn't have to be perfect, but the clearer it is, the better the result usually gets.

| Part | Guiding question | Example content |
|---|---|---|
| **Role** | Who should the AI act as? | "You are a high school Informatics teacher." |
| **Task** | What needs to be done? | "Create a summary about AI ethics." |
| **Constraints** | What are the rules/format? | "For Grade 10 students, 150 words, simple language, use bullet points." |
| **Example** | What should the result look like? | "Example format: Title, 3 key points, 1 everyday example." |

### Ready-to-use template

```text
Role: [who the AI should act as]
Task: [what to create/do]
Constraints:
- [audience/who it's for]
- [length/quantity]
- [language/tone]
- [output format]
Example of the result I want:
[short example of format/style]
```

> **Note:** The "Example" can be a format example, a tone example, or a short sample answer. Giving an example helps the AI follow the pattern you want.

![A person working on a laptop, a context for using digital tools to craft prompts](/images/artikel/prompt-jelas-4-bagian-peran-tugas-batasan-contoh/foto-coding-laptop-wikimedia.jpg)
*Photo: Matthew (WMF), "Coding Shots Annual Plan high res-5" (Wikimedia Commons, 2011) · https://commons.wikimedia.org/wiki/File:Coding_Shots_Annual_Plan_high_res-5.jpg · CC BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0) · accessed 2026-12-29. Edited: resized to 1280px width.*

## Practice: turn a vague prompt into a clear one

The core practice is simple: take an overly general prompt, then add the 4 parts.

### Example 1 — Ask for a topic summary

**Vague prompt:**

```text
Explain AI.
```

**Clear prompt (4 parts):**

```text
Role: You are a high school Informatics teacher who explains in simple language.
Task: Explain what artificial intelligence (AI) is.
Constraints:
- For Grade 10 students who are new to the topic.
- Maximum 120 words.
- Use simple, easy-to-understand language.
- Include 1 example of AI in everyday life.
Example format:
Definition: ...
Everyday example: ...
Remember: ...
```

**Why it's better:** the AI knows the audience, topic, length, and answer shape.

### Example 2 — Ask for practice questions

**Vague prompt:**

```text
Make questions about computer networks.
```

**Clear prompt (4 parts):**

```text
Role: You are a high school Informatics teacher.
Task: Create practice questions about basic computer networks (LAN and internet).
Constraints:
- For Grade 10 students.
- Make 5 multiple-choice questions.
- Each question has 4 options (A-D) and 1 correct answer.
- Include an answer key at the end.
Example format:
1. Question...
A. ...
B. ...
C. ...
D. ...
Answer key: 1-B, 2-C, ...
```

**Why it's better:** the number, type, and answer-key format are all clear.

### Example 3 — Ask for class activity ideas

**Vague prompt:**

```text
Give me class activity ideas.
```

**Clear prompt (4 parts):**

```text
Role: You are a creative school counselor/Informatics teacher.
Task: Give digital literacy activity ideas for high school students.
Constraints:
- For 30 Grade 11 students.
- 45-minute duration.
- Can be done in a classroom with no special equipment.
- Give 3 ideas, each no more than 60 words.
Example format:
Idea 1: [Activity name]
Goal: ...
Quick steps: ...
```

**Why it's better:** the class context, duration, and equipment limits are stated.

### Example 4 — Polish a message

**Vague prompt:**

```text
Write a message for parents.
```

**Clear prompt (4 parts):**

```text
Role: You are a high school homeroom teacher.
Task: Write a WhatsApp message to parents reminding them about a parent meeting.
Constraints:
- Polite and clear language.
- Maximum 80 words.
- Include day, date, time, and place.
- End with a friendly invitation to attend.
Example tone: warm, polite, not too long.
```

**Why it's better:** the message goal, tone, and required details are defined.

## Quick steps when you're stuck

If you don't know where to start, answer these 4 questions first:

1. **Role:** "Who should the AI be?"
2. **Task:** "What do I want it to do?"
3. **Constraints:** "What should the result look like?"
4. **Example:** "What form should the answer resemble?"

Even filling in just 2–3 parts usually gives a much better result than a one-line prompt.

## Quick exercise

Try improving these vague prompts using the 4-part pattern:

1. "Make a poster."
2. "Explain coding."
3. "Give me an Instagram caption."

Sample answer for number 2:

```text
Role: You are an Informatics teacher.
Task: Explain what coding is.
Constraints:
- For beginner high school students.
- Maximum 100 words.
- Simple language.
- Include 1 example of a coding activity in school.
Example format: short definition + example + why it matters.
```

## Common mistakes

- **Too vague:** "Make material" without topic/audience.
- **Too many requests at once:** asking for 10 things in one prompt with no priority.
- **No format constraint:** the result becomes long and hard to use.
- **Trusting blindly:** AI answers can be wrong, biased, or made up (hallucination). Always check facts, numbers, names, and quotes.
- **Including sensitive data:** don't paste personal/secret data into a prompt.

## Mini glossary

- **Prompt:** the instruction/command you give to an AI.
- **Role:** the position/perspective you ask the AI to take.
- **Constraint:** an output rule such as length, format, language, or audience.
- **Example:** a sample result/style to give the AI a pattern.
- **Hallucination:** when AI produces an answer that sounds convincing but is wrong or unfounded.

## Learning video

[#DevCoach 196: Prompt Engineering | Keterampilan Krusial Developer di Era AI (Dicoding Indonesia)](https://www.youtube.com/watch?v=smvR5QdHqHQ)

*Access note: video checked 2026-12-29 (Indonesian language, Dicoding Indonesia education channel). The video discusses prompt engineering in a general/developer context, but the clear-prompt concepts remain relevant for beginners. The video is played via the `youtube-nocookie` privacy domain by the site; content may change or become unavailable over time.*

## Summary

- Clear prompts help AI produce more relevant results.
- Use 4 parts: **Role, Task, Constraints, Example**.
- The fastest practice: turn a vague prompt into a better one by adding context, rules, and a format example.
- AI output still needs to be checked before use, especially for facts and important data.
