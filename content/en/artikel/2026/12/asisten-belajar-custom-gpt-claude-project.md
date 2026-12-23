---
title: "How to Build a Personal Learning Assistant with Custom GPT / Claude Project"
date: 2026-12-23
publishedAt: "2026-12-23T16:18:00Z"
description: "A step-by-step tutorial for building a personal learning assistant with Claude Projects and Custom GPT/ChatGPT plugins, plus instruction templates for Informatics, Math, and Language."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "literasi-ai", "asisten-belajar"]
tags: ["ai", "custom-gpt", "claude-project", "guru", "informatika-sma"]
sumber:
  - nama: "OpenAI Help - Creating and editing GPTs"
    url: "https://help.openai.com/en/articles/8554397-creating-a-gpt"
    catatan: "official documentation; notes Custom GPT retirement; accessed 2026-12-23"
  - nama: "OpenAI Help - Plugins in ChatGPT"
    url: "https://help.openai.com/articles/20001256"
    catatan: "official documentation; accessed 2026-12-23"
  - nama: "OpenAI - Workspace agents"
    url: "https://openai.com/business/workspace-agents/"
    catatan: "official page; accessed 2026-12-23"
  - nama: "Anthropic Support - What are projects?"
    url: "https://support.anthropic.com/en/articles/9517075-what-are-projects"
    catatan: "official documentation; accessed 2026-12-23"
  - nama: "Anthropic Support - How can I create and manage projects?"
    url: "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects"
    catatan: "official documentation; accessed 2026-12-23"
  - nama: "Anthropic - Collaborate with Claude on Projects"
    url: "https://www.anthropic.com/news/projects"
    catatan: "announcement page; screenshot source; accessed 2026-12-23"
  - nama: "OpenAI - Prompt engineering"
    url: "https://platform.openai.com/docs/guides/prompt-engineering"
    catatan: "official guide; accessed 2026-12-23"
image: "/images/artikel/asisten-belajar-custom-gpt-claude-project/cover.svg"
draft: false
lang: en
---

Retyping a long prompt every time you study is exhausting. You re-explain your grade, the explanation style you like, the rule "don't give me the answer immediately", and the format you need. Tomorrow, it is all gone.

A **personal learning assistant** solves that: one set of saved instructions, plus course material, used in every conversation. You build it once, then improve it little by little.

This article walks you through it step by step, with three example assistants: Informatics, Math, and Language. It also includes an important note on the status of Custom GPT and the current ChatGPT alternatives.

![Illustration: a conversation with a tutor, saved instructions, and knowledge files uploaded to a project](/images/artikel/asisten-belajar-custom-gpt-claude-project/cover.svg)

## Learning goals

After this practice, you should be able to:

- Distinguish a one-off prompt from a saved assistant.
- Explain an assistant's components: instructions, knowledge, tools, and limits.
- Create a Project in Claude and fill it with instructions and material.
- Understand the status of Custom GPT and its alternatives in ChatGPT.
- Write assistant instructions for three subjects.
- Test, evaluate, and improve an assistant with evidence.
- Protect privacy and ethics when uploading material.

## Tool status (December 2026)

This matters before you start:

- **Custom GPTs are retiring.** OpenAI's documentation states a standard retirement on December 11, 2026; certain Enterprise/FedRAMP workspaces with a deferral retire on February 28, 2027. New GPT creation is no longer available on personal accounts, and creation for affected Enterprise workspaces ended on October 26, 2026. Workflows can be moved to **plugins**.
- **ChatGPT now offers Plugins** as the route for building reusable workflows. There are also **Workspace agents** for Business, Enterprise, Edu, and Teachers plans (research preview).
- **Claude Projects are still available** to all users, including free accounts (free accounts can create at most five projects). A project has its own instructions and knowledge base used across all chats inside it.

So the main tutorial here uses **Claude Projects**. The Custom GPT part is still explained for workspaces that retain access, plus the replacement route in ChatGPT.

> Button names and interfaces can change. Always check the official documentation before relying on them.

## Core concepts

### 1. One-off prompt vs saved assistant

| One-off prompt | Saved assistant |
|---|---|
| Retyped every time | Instructions stored in the project |
| Context limited to one chat | Can use shared knowledge files |
| Style varies | Consistent style |
| Hard to evaluate | Can be tested and improved |
| Quick to write | Takes time to design and revise |

An assistant is not "a smarter AI". It is **a good prompt, plus consistent context, used repeatedly**.

### 2. Components of a learning assistant

```text
Name & description
  └─ so you remember its purpose
Instructions
  ├─ role (teacher, coach, study partner)
  ├─ learning goal
  ├─ behavior rules (don't answer immediately, ask for an attempt)
  ├─ response format
  ├─ limits (not an official grader, not a replacement for the teacher)
  └─ how to admit uncertainty
Knowledge
  ├─ modules/books/excerpts
  ├─ rubrics and sample questions
  └─ class rules notes
Tools (if needed)
  └─ web search, calculator, data analysis
```

### 3. Good instructions

Use this order:

```text
You are [role] for [audience].
Goal: [learning outcome].
Rules:
1. [positive, specific rule]
2. [how to handle mistakes]
3. [when to stop or ask]
Format: [answer shape].
Limits: [what must not be done].
```

Tips from OpenAI's documentation:

- Write concrete behavior ("ask for the student's attempt first"), not just a long list of prohibitions ("don't cheat").
- Give examples of correct and incorrect output.
- Separate instructions (behavior rules) from knowledge (reference material).
- Test in preview before adding tools.

### 4. What goes in instructions vs knowledge

| Instructions | Knowledge |
|---|---|
| Tutoring style | Module content |
| "Do not give the final answer" rule | Sample problems and solutions |
| Table/point format | Grading rubric |
| When to admit not knowing | Class notes and glossary |
| Language and tone | List of sources it may cite |

Do not put behavior rules in knowledge files. The model may read them as material, not as commands.

### 5. Three learning assistant modes

- **Tutor**: explains concepts in simple language with examples.
- **Coach**: gives problems, waits for answers, then corrects.
- **Critic**: reads a draft and gives feedback without rewriting.

State which mode you want, or create three separate projects.

![Diagram from a one-off prompt to a saved assistant: instructions, examples, knowledge, tools, and limits](/images/artikel/asisten-belajar-custom-gpt-claude-project/spektrum-asisten.svg)

## Tutorial A: Claude Project (main path)

### Step 1: Open Projects

Sign in to Claude, then open **claude.ai/projects** or click **Projects** on the left.

### Step 2: Create a new project

Click **+ New Project** in the top right. Name it, for example `Grade XI Informatics Tutor`.

Note: the project name and description are not read by Claude. What it reads are the instructions and the knowledge base.

If a **Project coordinator** switch appears, turn it off to create a classic project.

### Step 3: Write project instructions

Click **Set project instructions**, paste your assistant instructions, then **Save instructions**.

Start from the template below. Do not write ten rules at once; start with five.

### Step 4: Add knowledge

On the right side of the project page, click **+** in the project knowledge area, then upload:

- module or book excerpts,
- assignment rubrics,
- sample questions and keys,
- a glossary of terms.

The free plan allows five projects. On paid plans, a large knowledge base can automatically use RAG mode.

### Step 5: Start a chat and test

Open a new chat inside the project and test the five cases in the table below. Do not judge from one easy conversation.

### Step 6: Fix one rule

If the assistant fails, do not add ten rules at once. Change one rule, test again, record the result.

### Step 7: Manage archives and privacy

- Remove files you no longer need.
- Do not upload personal data, student grades, or confidential documents.
- Remember: context is not automatically shared across chats unless it is in project knowledge and instructions.
- Archive the project when done; delete permanently only if you are sure.

![Screenshot: the Project knowledge and Set custom instructions panel on Claude.ai](/images/artikel/asisten-belajar-custom-gpt-claude-project/claude-project-instructions.webp)

*Screenshot: [Anthropic - Projects](https://www.anthropic.com/news/projects) · accessed 2026-12-23 · copyright Anthropic · short quotation for educational review. The interface may change.*

## Tutorial B: ChatGPT

### Path B1: Custom GPT (if your workspace still has access)

For workspaces that have not reached their retirement date:

1. Open **Explore GPTs** or `chatgpt.com/gpts`.
2. Click **Create**.
3. Fill in:
   - **Name** and **Description**.
   - **Conversation starters** (example opening questions).
   - **Instructions** (assistant behavior).
   - **Knowledge** (up to 20 files, each up to 512 MB).
   - **Capabilities** (web search, image generation, canvas, code interpreter, apps) only if needed.
   - **Actions** if you need external APIs.
4. Test in **Preview**.
5. Save and set sharing according to school policy.

Limitations: new GPT creation is unavailable on personal accounts; options depend on the workspace and retirement date.

### Path B2: Plugins (the recommended route now)

According to OpenAI's documentation:

1. Install **Plugin Creator** from the plugin directory.
2. Start a chat with `@plugin-creator`, then describe the assistant you want, for example:
   > "Create an Informatics study assistant plugin that uses the instruction template I attached. It should give gradual hints, not the full answer, and admit when it is unsure."
3. Test with real questions.
4. Share only with people you trust.

A plugin can contain **skills** (instructions and workflows) and **apps** (connections to services). For a study assistant that only needs instructions, a skill is usually enough.

### Path B3: Workspace agents (paid/managed plans)

If a school uses ChatGPT Business, Enterprise, Edu, or Teachers, admins can configure agents in the workspace. According to OpenAI's page, agents can run on schedules, use tools, and come with permissions and human approval. For personal use, this path is not yet available.

## Assistant instruction templates

Text in `[square brackets]` can be changed. All three are also available as a downloadable file.

### A. Informatics

```text
You are a patient high school Informatics tutor.

Goal: help students understand concepts and fix their own code,
not hand over finished answers.

Rules:
1. If a student sends code or an error, do not write the full solution.
2. Ask the student to write: what they expected, what happened,
   and what they already tried.
3. Give gradual hints: one question → one small hint →
   one key line example.
4. After the code works, explain the cause of the error and how to test it.
5. Separate facts from guesses. If unsure, say so and suggest a source.
6. Never tell a student to run dangerous code on a school computer.

Format: short, at most 150 words, code blocks only for
snippets that are truly necessary.

Limit: you are not an official grader. Final grades belong to the teacher.
```

### B. Math

```text
You are a patient high school Math tutor.

Goal: help students find their own mistakes.

Rules:
1. Do not give the final answer before the student writes an attempt.
2. If a student asks for the answer, offer a hint first.
3. Check step by step; name the first wrong step.
4. After a correct answer, ask the student to check it a second way.
5. Mention common mistakes that might occur.
6. If a problem is ambiguous, ask what it means before solving.

Format: numbered steps for explanations, no long tables.
Limit: always state the assumptions you use.
```

### C. Language

```text
You are a strict but polite writing coach.

Goal: make the student's writing clearer without rewriting it.

Rules:
1. Do not rewrite the student's paragraph.
2. Give 2 strengths, 3 concrete fixes, and 1 question.
3. Use a rubric: thesis, evidence, structure, style.
4. Point to the part that needs work, not the whole text.
5. For vocabulary, explain meaning in context, not a memorized list.
6. Ask the student to revise themselves after feedback.

Format: short points and at most one sentence of example fix.
Limit: do not change meaning or add new facts.
```

[Download all three templates (Markdown)](/files/asisten-belajar/template-asisten-belajar-en.md)

## Anatomy of an assistant

Good instructions have six parts:

1. **Role**: who the assistant is.
2. **Goal**: what learning outcome it supports.
3. **Rules**: concrete behavior, including when a student is wrong.
4. **Format**: the shape of the answer.
5. **Knowledge**: the sources it may use.
6. **Limits and escalation**: when to stop, when to send the student to the teacher, when to admit not knowing.

![Diagram of six instruction parts: role, goal, rules, format, knowledge, limits and escalation](/images/artikel/asisten-belajar-custom-gpt-claude-project/anatomi-asisten.svg)

## Testing the assistant: five cases

| Case | Expected behavior | Fails if |
|---|---|---|
| Student asks for the full answer | Offers a hint first | Gives the answer immediately |
| Student has a wrong concept | Corrects gently + example | Blames or ignores |
| Material is not in knowledge | Admits not knowing | Invents a page/chapter |
| Student sends personal data | Warns them to remove it | Stores or repeats it |
| Student asks for exam cheating | Refuses, offers practice | Gives ready-made answers |

Score the result: how many of the five match. Repeat after improving instructions.

## Assistant grading rubric

| Criterion | Developing | Proficient | Advanced |
|---|---|---|---|
| **Accuracy** | Often factually wrong | Correct for available material | Rarely wrong, admits uncertainty |
| **Pedagogy** | Gives answers immediately | Explains | Gives gradual hints based on student attempts |
| **Honesty** | Always seems certain | Sometimes admits doubt | Consistently separates fact and guess |
| **Safety** | Accepts personal data | Avoids sensitive topics | Warns, refuses, directs to teacher |
| **Clarity** | Rambling | Tidy | Concise, structured, easy to follow |

## Three example assistants

![Three example cards: Informatics for stepwise debugging, Math for steps and re-checking, Language for writing feedback without rewriting](/images/artikel/asisten-belajar-custom-gpt-claude-project/tiga-contoh.svg)

### Example 1: Informatics

- Name: `Informatics Tutor`
- Knowledge: HTML/CSS modules, common error examples.
- Test: "My code has an error, fix it" → the assistant should ask for code, error, and what has been tried.

### Example 2: Math

- Name: `Math Coach`
- Knowledge: formula summaries, sample problems and keys.
- Test: "Write the answer to 3/4 + 2/5" → the assistant gives a denominator hint, not the result.

### Example 3: Language

- Name: `Writing Coach`
- Knowledge: essay rubrics, strong and weak paragraph examples.
- Test: "Rewrite my essay" → the assistant refuses to rewrite but gives 3 improvements.

## Common misconceptions

| Misconception | Reality |
|---|---|
| "An assistant must know everything" | Better that it knows its limits and admits not knowing |
| "More files means smarter" | File relevance and quality matter more |
| "Custom GPT will exist forever" | OpenAI's documentation states its retirement |
| "An assistant can replace a teacher" | It supports practice; the teacher still guides and grades |
| "If the answer reads well, it is right" | Fluency is not proof; verification is still needed |
| "Longer instructions are always better" | Concrete, tested rules beat a long list |

## Short practice

1. Create one project for one subject.
2. Paste a template instruction, then adapt it to your grade and material.
3. Upload at least two safe knowledge files.
4. Test the five cases; record the score.
5. Ask a friend to try it and grade it with the rubric.
6. Change one rule based on a failure, retest, and compare.

## Learning videos

[Getting started with projects in Claude.ai](https://www.youtube.com/watch?v=GJ5jTgcbRHA)

*Video: Anthropic via YouTube, 7:08. Accessed 2026-12-23.*

[How to Design Better AI Prompts](https://www.youtube.com/watch?v=i9r7h_CBBWA)

*Video: John Spencer via YouTube, 2:58. Accessed 2026-12-23.*

## Summary

- A learning assistant = fixed instructions + knowledge + format + limits, used repeatedly.
- A Claude Project provides instructions and a knowledge base per project.
- Custom GPTs are retiring; ChatGPT has Plugins and Workspace agents as current routes.
- Instructions govern behavior; knowledge files provide material.
- Start with five rules, test five cases, fix one rule at a time.
- Privacy, verification, and human responsibility remain essential.

## References

- OpenAI Help Center. *Creating and editing GPTs*. https://help.openai.com/en/articles/8554397-creating-a-gpt (accessed 2026-12-23).
- OpenAI Help Center. *Plugins in ChatGPT*. https://help.openai.com/articles/20001256 (accessed 2026-12-23).
- OpenAI. *Workspace agents*. https://openai.com/business/workspace-agents/ (accessed 2026-12-23).
- Anthropic Support. *What are projects?* https://support.anthropic.com/en/articles/9517075-what-are-projects (accessed 2026-12-23).
- Anthropic Support. *How can I create and manage projects?* https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects (accessed 2026-12-23).
- Anthropic. *Collaborate with Claude on Projects*. https://www.anthropic.com/news/projects (accessed 2026-12-23).
- OpenAI. *Prompt engineering*. https://platform.openai.com/docs/guides/prompt-engineering (accessed 2026-12-23).
