---
title: "AI and Agents in Omarchy: From Chatbots to Assistants That Do the Work"
date: 2026-12-20
publishedAt: "2026-12-20T08:46:50Z"
description: "A plain-language look at the difference between AI models and agents, what Omarchy's omarchy agent commands provide, and how to use them safely."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "literasi-ai"]
tags: ["ai", "literasi-digital"]
sumber:
  - nama: "Omarchy - official site"
    url: "https://omarchy.org/"
    catatan: "accessed 2026-12-20"
  - nama: "Omarchy - official repository"
    url: "https://github.com/omacom/omarchy"
    catatan: "accessed 2026-12-20"
  - nama: "OpenCode - coding agent CLI"
    url: "https://opencode.ai/"
    catatan: "accessed 2026-12-20"
  - nama: "Local verification: output of omarchy agent --help"
    url: "https://omarchy.org/"
    catatan: "run on an Omarchy machine, accessed 2026-12-20"
draft: false
lang: en
---

Most people meet AI through chatbots: we ask, AI answers. But there is another form of AI that is increasingly common on computers: **agents** - AI that does not just answer but *does work*: opening files, running commands, reading web pages, and assembling the result.

On Omarchy, the Linux system used on many developers' machines, AI and agents have become part of daily commands. This article explains the concepts and what `omarchy agent` actually provides, based on official documentation and direct verification on Omarchy.

![Illustration: an AI agent in Omarchy orchestrating the terminal, a browser, and files](/images/artikel/ai-dan-agent-di-omarchy/cover.svg)

## Learning goals

After reading this article, you should be able to:

- Distinguish an **AI model** from an **AI agent**.
- Explain the key parts of an agent: model, tools, context, permissions, and the task loop.
- Describe what the `omarchy agent` command can do (run agents, choose agents/models, manage accounts, desktop tools).
- Use agents safely: verify results, protect privacy, and know their limits.

## Core concepts

### 1. AI, models, and chatbots

AI (artificial intelligence) is a system that performs tasks that normally require human intelligence. Most modern chatbots are built on **large language models (LLMs)**: programs that learn patterns from enormous amounts of text, then predict the next piece of text to compose an answer.

It is important to understand from the start: the model predicts the answer that *looks most likely*, not the answer that *has already been checked for truth*. That is why AI can be wrong very convincingly - a phenomenon known as **hallucination**.

### 2. From model to agent

An **agent** is an AI model with additions:

- **Tools**: e.g., the ability to run terminal commands, read/write files, open a browser, click buttons.
- **Context**: information available during the task (conversation, file contents, results of earlier commands).
- **Permissions**: limits on what may be done (e.g., may read files, may run commands, may write).
- **Task loop**: the model plans → uses a tool → sees the result → revises the plan → repeats until done.

An analogy: an LLM is like a very fast writer, while an agent is that writer plus hands, a desk, and a to-do list that can be worked through step by step.

![Diagram: an AI model answers, while an agent loops through plan, tools, observe results, repeat](/images/artikel/ai-dan-agent-di-omarchy/agent-loop.svg)

### 3. AI and agents in Omarchy

Omarchy provides the whole `omarchy agent` command family. According to the command help in Omarchy (checked directly on 2026-12-20):

- The `agent` group is described as *"AI coding agents, their accounts, usage, and desktop tools"*.
- `omarchy agent` launches the **default coding agent** in a terminal.
- Options include choosing an agent (`--agent <id>`), choosing a model provider (`--provider`), using a local model (`--local-model`), continuing a session (`--continue`), and resuming a specific session (`--session`).
- The selectable agents include, among others, Claude, Codex, OpenCode, Copilot, Cursor, Grok, and more (see `omarchy agent --help` for the current list).
- The listed model providers include Fireworks, OpenRouter, DeepSeek, MiniMax, Synthetic, and Z.ai.
- There are commands to manage agent accounts/subscriptions: `omarchy agent account add`, `list`, `use`, `threshold`, `rename`, `remove`.
- There are also desktop tools used by agents, such as `omarchy agent browser` (open pages, list controls, fill forms) and `omarchy agent computer` (see and operate app windows).

So on Omarchy, an agent is not just "chat": it is a tool that can work in the terminal, the browser, and desktop apps. Because commands and features can change between versions, always check `omarchy agent --help` on your machine.

### 4. Why this matters for teachers and students

- **Teachers**: speed up initial work such as drafting questions, summarizing materials, or structuring a module - then a human reviews it.
- **Students**: use agents as tutors that re-explain, not as machines that do the assignment in place of the learning process.
- **Developers / general users**: automate boring terminal and browser tasks.

### 5. Risks to be aware of

- **Hallucination**: results must be verified against original sources.
- **Privacy**: never send students' personal data, confidential documents, or passwords to agents.
- **Permissions**: an agent that can run commands or write files has real power; read what it is about to do before approving.
- **Dependence**: your own thinking skills still need practice.
- **Bias**: output can carry bias from its training data.

## Examples

### Example 1: A teacher preparing questions

A teacher opens an agent in the terminal and asks: *"Write 5 multiple-choice questions about computer networks for grade 11, with answer keys and explanations."* The agent drafts them. The teacher then reviews each one, removes questions with wrong concepts, and adjusts difficulty.

### Example 2: A student checking understanding

A student asks the agent to re-explain a topic with a simple analogy, then compares it with the textbook. Any differences are brought to the teacher as questions.

### Example 3: An agent with browser tools

The agent is asked to find the official documentation page, open the browser, read a table, and summarize it. The summary must still link back to the original page so it can be checked.

## Quick exercise

1. Run `omarchy agent --help` and write down 3 commands you find.
2. In your own words: what is the difference between an AI model and an agent?
3. Ask an agent to explain one lesson concept. Mark which parts you verified in the textbook and which you have not.
4. Write a list of data you must **never** give to an agent (at least 4 examples).


## Supporting video

[Apa itu AI Agent dalam 10 Menit!](https://www.youtube.com/watch?v=MACAV4SSzxU)

*Access note: A general introductory video about AI agents. This article applies the concept in the Omarchy context. The video is in Indonesian but the concept matches. Video checked 2026-12-29, playable via the YouTube player (`youtube-nocookie` privacy domain). Title/channel may change.*

## Summary

- An AI model answers; an AI agent performs tasks using tools, context, permissions, and a loop.
- Omarchy provides the `omarchy agent` command group: running coding agents, choosing agents/providers, managing accounts, and desktop tools (browser, computer).
- Agents speed up work, but a human must still verify the results.
- Privacy and access permissions are two things that must always be protected.

## Mini glossary

- **AI**: artificial intelligence; systems performing tasks that normally require human intelligence.
- **LLM**: a large language model trained on lots of text.
- **Agent**: AI that can use tools and carry out multi-step tasks.
- **Tool**: an extra capability of an agent (terminal, browser, files, etc.).
- **Prompt**: the instruction or input text given to AI.
- **Context**: information available to the model during a session.
- **Hallucination**: AI output that sounds convincing but is wrong or unsupported.
- **Provider**: a company serving AI models (e.g., Fireworks, OpenRouter, DeepSeek).

> Note: Omarchy and agent commands can change. Check `omarchy agent --help` and the official documentation before using this in class.
