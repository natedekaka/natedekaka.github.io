---
title: "Prompt Engineering for Students: How to Ask AI Better Questions"
date: 2026-12-22
publishedAt: "2026-12-22T10:27:33Z"
description: "A practical guide to writing AI prompts: a 4-part formula, 5 prompt levels, 8 ready-to-use templates, good vs bad examples, a quiz, and a cheat sheet."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "literasi-ai", "prompt-engineering"]
tags: ["ai", "prompt-engineering", "informatika-sma", "literasi-digital"]
sumber:
  - nama: "OpenAI - Prompt engineering"
    url: "https://platform.openai.com/docs/guides/prompt-engineering"
    catatan: "official guide; accessed 2026-12-22; the page may change"
  - nama: "Google - Gemini API: Prompt design strategies"
    url: "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    catatan: "official documentation; accessed 2026-12-22; model versions may change"
  - nama: "Anthropic - Prompt engineering overview"
    url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview"
    catatan: "official documentation; accessed 2026-12-22"
image: "/images/artikel/prompt-engineering-untuk-siswa/cover.svg"
draft: false
lang: en
---

Imagine two students get the same assignment: explain what *machine learning* is.

The first student writes: **"Explain machine learning."** They get a correct answer, but it feels like a dictionary definition: long, generic, and not addressing the part they were actually confused about.

The second student writes: **"I am in grade XI and just started learning machine learning. Explain how it differs from ordinary programming in 5 points, each at most 2 sentences, then give 1 example that is close to students' everyday life."** The answer is shorter, more precise, and immediately usable.

The difference is not talent. The second student simply gave a clear *brief*. The skill of writing that brief is called **prompt engineering**: writing instructions for AI with a clear goal, context, format, and constraints. It is not a secret trick; it is a tidy way of thinking that anyone can practice.

This article is for high school students in grades X–XII (and anyone who wants to learn how to ask AI better questions), complete with templates you can use right away.

![Illustration: a prompt card with task, context, format, and constraints, plus a structured AI answer](/images/artikel/prompt-engineering-untuk-siswa/cover.svg)

## Learning goals

After reading this article, you should be able to:

- Explain what a prompt is and why its quality affects AI answers.
- Write prompts using the **Task + Context + Format + Constraints** formula.
- Tell the difference between a beginner prompt and a more mature one.
- Use prompt templates to study, practice questions, write, and code.
- Improve a prompt that produced an unsatisfying answer.
- Check AI answers critically and protect personal data.

## Core concepts

### 1. A prompt is a task brief, not a magic spell

A language model works by predicting the most likely continuation of text based on patterns from its training data. Your prompt is the context that steers that prediction. The clearer your intent, the less room AI has to guess wrong.

A small difference in the prompt can change the result a lot:

- *"Explain computer networks."* → a broad answer, possibly too general.
- *"Explain computer networks for a grade X student in 5 points, each at most 2 sentences, with one everyday analogy."* → a much more focused answer.

### 2. AI does not know your context until you tell it

AI does not know what grade you are in, what you have already studied, what format your teacher expects, or where you are still confused. All of that has to go into the prompt.

This is also why AI answers sometimes feel "generic": not because AI is incapable, but because we have not told it what we need.

### 3. The 4-part formula

Use this order for almost any learning task:

| Part | Question it answers | Example content |
|---|---|---|
| **Task** | What should be done? | "Create 5 practice questions on subnetting." |
| **Context** | For whom, from what material, how far along am I? | "I am in grade X, I just learned IP addresses and subnet masks." |
| **Format** | What should the answer look like? | "Table: question, short answer, explanation." |
| **Constraints** | What must be avoided or respected? | "English, no unexplained jargon." |

The basic template:

```text
You are [role, optional: a patient Informatics teacher].
Task: [what should be done].
Context: I am a grade [X/XI/XII] student studying [topic];
         I understand [this], but I am still confused about [that].
Format: [points / table / numbered steps / code / at most N words].
Constraints: [English, explain foreign terms, do not
              give the final answer before I try].
```

The role is optional. It can help set the tone, but task, context, format, and constraints usually matter more.

### 4. Prompt anatomy: dissecting one example

Look at the following prompt:

```text
You are a patient Informatics teacher.
Task: create 5 practice questions about subnetting.
Context: I am a grade X student; I understand IP addresses,
         but I am still confused about subnet masks.
Format: a table with columns for question, key, and a short explanation.
Constraints: English; 3 easy questions and 2 medium ones;
         no trick questions.
```

It can be read line by line:

| Line | Part | Function |
|---|---|---|
| "You are a patient Informatics teacher." | Role | Sets the language style |
| "create 5 practice questions…" | Task | Defines the work |
| "I am a grade X student…" | Context | Adjusts the level |
| "a table with columns…" | Format | Defines the output shape |
| "3 easy, 2 medium…" | Constraints | Sets the difficulty |

![Diagram: the five parts of a prompt (role, task, context, format, constraints) with example sentences](/images/artikel/prompt-engineering-untuk-siswa/anatomi-prompt.svg)

Not every prompt needs five lines. For a short task, task + format is enough. For learning, context almost always helps.

### 5. One request, five prompt levels

See how one request evolves. The topic: photosynthesis.

| Level | Prompt | What is added |
|---|---|---|
| 1 | "Explain photosynthesis." | No context |
| 2 | "Explain photosynthesis for a grade X student." | Audience |
| 3 | "Explain it for grade X in 5 points, at most 2 sentences per point." | Format and length |
| 4 | "I understand chlorophyll, but I am confused about the light and dark reactions. Explain both in 5 points." | Personal context |
| 5 | "Same as before, but distinguish facts from analogies; mark simplified parts; end with 2 comprehension-check questions." | Constraints and verification |

Notice: level 5 is not a "magic prompt". It simply adds the information AI actually needs to answer the way you want.

![Diagram: five prompt levels on photosynthesis, from a basic sentence to a prompt with context, constraints, and a verification request](/images/artikel/prompt-engineering-untuk-siswa/lima-level-prompt.svg)

### 6. Ready-to-use templates

**A. Understanding a concept**

```text
Task: explain [concept] in simple language.
Context: I am a grade [X/XI/XII] student seeing it for the first time.
Format: 3 parts — short definition, everyday analogy,
        and 1 real example.
Constraints: at most 150 words; explain any foreign terms you use.
```

**B. Tiered practice questions**

```text
Task: create 5 multiple-choice questions about [topic].
Context: I have studied [material]; this is independent practice.
Format: questions only, no answers. After I reply,
        give the key + an explanation for each question.
Constraints: 3 easy, 2 medium; stay within the material.
```

**C. Writing feedback**

```text
Task: give feedback on my answer paragraph, do not rewrite it.
Context: this is my essay answer to "[question]".
Format: (1) what already works, (2) 3 main weaknesses,
        (3) one question that makes me think.
Constraints: do not replace my sentences; point to the parts that need work.
```

**D. Summarizing a long reading**

```text
Task: summarize the following text for exam preparation.
Context: [subject/topic] material; I need the main ideas, not details.
Format: 5 main points + 3 key terms with their meanings.
Constraints: use only the text I provide; if something is
             not in the text, mark it "not mentioned".
[paste text]
```

**E. Debugging code**

```text
Task: find the bug in my code and explain the cause.
Context: I am learning Python; the code should [expected behavior].
Format: (1) problematic line, (2) cause, (3) minimal fix,
        (4) how to test it.
Constraints: do not rewrite the whole program; explain the steps.
```

```python
# paste your code here
```

**F. Learning by being questioned (Socratic)**

```text
Task: help me understand [topic] by asking questions instead of answering directly.
Context: I am a grade [X/XI/XII] student.
Format: ask 1 question at a time; wait for my answer;
        give a small hint if I am wrong.
Constraints: do not give the full answer before I have tried at least twice.
```

**G. Checking understanding before an exam**

```text
Task: test my understanding of [material] before an exam.
Context: I have studied [chapter list]; the exam format is [question types].
Format: 10 mixed questions (6 multiple choice, 4 short answer),
        one at a time. After I answer all of them, grade me
        and explain the ones I got wrong.
Constraints: no hints unless I ask; focus on the material I named.
```

**H. Turning notes into flashcards**

```text
Task: turn the following notes into 10 question-answer flashcards.
Context: for tomorrow's [subject] exam.
Format: table (question | short answer | source section).
Constraints: only from my notes; flag cards that seem doubtful.
[paste notes]
```

### 7. Useful prompt patterns

Once you are comfortable with the basic formula, you can add the following "patterns" as needed:

| Pattern | When to use it | Example extra sentence |
|---|---|---|
| **Give examples (few-shot)** | AI should imitate a certain style | "An answer I like: … Imitate its style." |
| **Ask for steps** | Calculation or logic problems | "Show the steps, not just the final result." |
| **Ask for a rubric** | Writing or project work | "Grade my answer with a rubric: content, structure, language." |
| **Ask it to question you** | You are not sure where to start | "Ask me 2 things you need to know before answering." |
| **Ask it to flag uncertainty** | Factual material or numbers | "Mark claims that may be wrong or need checking." |
| **Ask for level variations** | You want layered explanations | "Give 3 versions: elementary, high school, university." |
| **Set a role** | The answer's style needs steering | "Act as a patient teacher, not an examiner." |
| **Split the task** | Large, sequential work | "Do step 1 first; wait before continuing." |

Combine at most 2–3 patterns in one prompt. Too many requests at once actually makes AI skip some of them.

### 8. Good vs bad examples

**Example 1 — asking for an explanation**

Less effective:

```text
Explain computer networks.
```

Better:

```text
Explain the difference between LAN, MAN, and WAN for a grade X student.
Format: 3-column table (type, coverage, example).
Constraints: 1 sentence per cell, English.
```

Why it is better: the task is specific, the level is stated, the format is clear, and the length is limited.

**Example 2 — asking for practice questions**

Less effective:

```text
Make questions.
```

Better:

```text
Create 5 questions about converting binary numbers to decimal for grade X.
Format: the 5 questions only; key and explanations after I answer.
Constraints: no trick questions; each question has exactly 1 correct answer.
```

Why it is better: AI knows the material, the count, the level, the format, and when to reveal the key.

**Example 3 — asking for writing help**

Less effective:

```text
Write an essay about plastic waste.
```

Better:

```text
I am writing an essay about plastic waste. Give feedback on my
opening paragraph: is the thesis clear, and is the first sentence
engaging? Do not rewrite it; give 3 suggestions and 1 short
example of an improvement.
```

Why it is better: AI supports your learning process without taking over the work.

![Comparison: the prompt "Explain computer networks" with no audience or format, versus a prompt naming the audience, table format, and constraints](/images/artikel/prompt-engineering-untuk-siswa/contoh-prompt.svg)

### 9. Quick recipes by subject

| Subject | Common task | What helps |
|---|---|---|
| Mathematics | Solving problems | "Show the steps, name the formula used, and double-check the result at the end." |
| Science (Physics/Chemistry/Biology) | Understanding processes | "Order the process; distinguish facts from analogies; explain the terms." |
| Indonesian/English | Writing | "Do not rewrite; give a rubric and short examples of improvements." |
| History | Chronology and cause-effect | "Separate events, causes, and interpretation; flag what is uncertain." |
| Informatics | Code and concepts | "Explain the error, the minimal fix, and test cases." |
| Any subject | Checking answers | "Flag claims I should verify in a book." |

### 10. How to improve a prompt that is not working

- **Add context**: grade, material, goal, difficulty level.
- **Ask for a format**: table, points, numbered steps, or a specific length.
- **Give an example**: "An answer I like looks like this: …"
- **Break up a big task**: one prompt per step.
- **Ask AI to question you**: "Ask me 2 things you need to know before answering."
- **Ask for variations**: "Give 3 versions: simplest, medium, most in-depth."
- **Ask AI to flag uncertainty**: "Mark the parts that may be wrong or need verification."
- **Iterate**: after the first answer, say what is missing and what should be kept.

Prompt engineering is iterative. The first answer is the start of a conversation, not the final result.

### 11. Signs an AI answer needs checking

Be careful with answers that:

- Contain numbers, statistics, or quotes without clear sources.
- Mention books, journals, people, or links you cannot find anywhere else.
- Sound very fluent and complete for a question that is actually hard.
- Claim the latest version, price, or policy even though model knowledge has a cutoff.
- Change completely when you ask again in different words.

For anything important, the step is always the same: **check a book, an official site, or your teacher**.

### 12. Common mistakes

| Mistake | Consequence | Fix |
|---|---|---|
| Prompt is too vague | Generic answer | Add context and format |
| Too many tasks at once | Some tasks get skipped | Split into several prompts |
| No level stated | Explanation too hard/easy | State grade and prior knowledge |
| No format requested | Long-winded answer | Set shape and length |
| Trusting immediately | Facts/numbers/sources may be wrong | Check books or primary sources |
| Copying without understanding | You do not actually learn | Ask for an explanation and redo it yourself |

### 13. Ethics, safety, and academic honesty

- **Never send personal data**: ID numbers, home address, phone number, other people's photos, or internal school documents.
- **Verify**: AI can be wrong with great confidence. Check numbers, names, quotes, and sources against books or official sites.
- **Do not assume AI knows the latest**: model knowledge has a cutoff; for current matters, check the original source.
- **Follow your teacher's/school's rules**: some assignments allow AI help, some do not. If unsure, ask.
- **Acknowledge AI use** when required, and make sure the work you submit reflects your own understanding.
- **Respect copyright**: do not claim AI-generated images or text as someone else's work without considering the terms.

## Short practice

**10-minute mission.** Pick one topic you are currently studying, then:

1. Write a level 1 prompt (one sentence).
2. Improve it to level 3 (add format and length).
3. Improve it to level 4 (add context: what you already understand and what still confuses you).
4. Compare the three answers. Note the one difference that stands out most.

More practice:

1. Take the prompt *"Explain AI"* and improve it using the 4-part formula.
2. Ask AI for 3 questions, answer them yourself, then ask for explanations. Note which question was hardest.
3. Ask AI to review your paragraph, then rewrite it in your own words.
4. Challenge AI: "Name one thing in your previous answer that might be wrong." Check it.

**Quick quiz**

1. What are the 4 parts of the prompt formula discussed in this article?
2. Which is better: "Make questions" or "Create 5 multiple-choice questions about [topic] for grade X, without the key first"? Why?
3. Name one thing you must never send to AI.

<details>
<summary>Answer key</summary>

1. Task, Context, Format, Constraints.
2. The second one, because it states the number, question type, material, level, and output format.
3. Personal data (for example ID numbers, home address, phone number, other people's photos, internal school documents).

</details>

## Summary

- A good prompt is a clear brief: task, context, format, constraints.
- Tell AI who you are and what you already understand.
- Examples, format, and iteration improve results far more than "magic" wording.
- Use AI to learn how to think, not to replace thinking.
- Always verify and protect personal data.

**1-minute cheat sheet**

```text
GOOD PROMPT = Task + Context + Format + Constraints

Before sending, check:
[ ] What is the task?     → a clear verb
[ ] Who is it for?        → grade, material, level
[ ] What shape?           → table / points / steps / code
[ ] What are the limits?  → language, length, restrictions

After getting an answer:
[ ] Does it answer my question?
[ ] Which parts need checking?
[ ] What should I ask next?
```

## References

- OpenAI. *Prompt engineering*. https://platform.openai.com/docs/guides/prompt-engineering (accessed 2026-12-22; the page may change).
- Google. *Gemini API: Prompt design strategies*. https://ai.google.dev/gemini-api/docs/prompting-strategies (accessed 2026-12-22; model versions may change).
- Anthropic. *Prompt engineering overview*. https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview (accessed 2026-12-22).
