---
title: "AI Practice: Ask AI to Explain at 3 Levels — Elementary Kid, High School Student, Expert"
date: 2026-12-30
publishedAt: "2026-12-30T12:00:00Z"
description: "A step-by-step practice for asking AI to explain one difficult topic at 3 levels (elementary kid, high school student, expert) until you truly understand it. Includes prompt templates, examples, comprehension checks, and troubleshooting."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "literasi-ai", "prompt-engineering"]
tags: ["ai", "ai-umum", "literasi-ai", "prompt", "belajar", "tutorial"]
sumber:
  - nama: "OpenAI Help Center (ID) - Bagaimana pendidik dapat mulai menggunakan ChatGPT?"
    url: "https://help.openai.com/id-id/articles/8313929-getting-started-with-chatgpt-as-an-educator"
    catatan: "official source; examples of using ChatGPT for explanations, examples, and learning support; accessed 2026-12-30"
  - nama: "OpenAI Help Center (ID) - Menggunakan Mode Belajar di ChatGPT"
    url: "https://help.openai.com/id-id/articles/11780217-using-study-mode-in-chatgpt"
    catatan: "official source; guidance for stepwise learning, guiding questions, and comprehension checks; accessed 2026-12-30"
  - nama: "OpenAI Help Center - Best practices for prompt engineering with the OpenAI API"
    url: "https://help.openai.com/en/articles/6654000-best-practices-for-prompt-engineering-with-the-openai-api"
    catatan: "official source; practices for writing clear instructions, providing context, and constraints; accessed 2026-12-30. Guidance may change."
  - nama: "Google AI for Developers - Prompt design strategies"
    url: "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    catatan: "official source; prompt design strategies (context, instructions, examples/format); accessed 2026-12-30. Guidance may change."
image: "/images/artikel/ai-praktik-menjelaskan-3-level-anak-sd-siswa-sma-ahli/cover.svg"
draft: false
lang: en
---

Have you ever asked AI to explain something, but the answer felt too complicated? Or the opposite—too simple to actually answer your question? The problem is often not the topic, but the **level of explanation**.

In this practice, you'll use a simple but powerful trick: ask AI to explain **one difficult topic** at **3 levels** — **Elementary Kid**, **High School Student**, and **Expert**. The goal isn't to collect three answers, but to climb the ladder of understanding step by step until you truly get it.

![Diagram of 3 AI explanation levels: Elementary Kid, High School Student, Expert](/images/artikel/ai-praktik-menjelaskan-3-level-anak-sd-siswa-sma-ahli/cover.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

## Goal

After completing this practice, you will be able to:

- Ask AI to explain a difficult topic at a level that fits your needs.
- Use a 3-level prompt template (Elementary Kid, High School Student, Expert) to learn gradually.
- Compare the results from each level to find the parts you don't understand yet.
- Check AI answers so you don't misunderstand or accept hallucinations.

## Prerequisites

- Knowledge: no special prerequisite. You just need one topic you want to understand.
- Learning attitude: willing to read slowly and test your own understanding.
- Before starting: prepare a small note (notebook/digital note) to write "what I understand" and "what is still confusing".

## Tools & materials

- Device: laptop/PC/phone with a browser.
- Account/access: one AI chatbot (e.g., ChatGPT, Gemini, Claude, or similar). Features and interface may differ.
- Material: 1 difficult topic you want to understand.
- Optional: textbook/teacher notes/official sources for verification.

## Estimated time & difficulty

- Estimated time: 20–35 minutes (for 1 topic).
- Level: beginner.

## Quick concept

Why does this 3-level trick work?

- **Elementary Kid level** gives an initial picture. Simple language and analogies help your brain "grasp the shape" of the concept first.
- **High School Student level** connects that picture to the correct school-level terms. This is where you start understanding the concepts used in class.
- **Expert level** shows details, assumptions, limits, and trade-offs. This level is useful for seeing the full picture, but it shouldn't be the starting point.

Important: simpler explanations usually **simplify** reality. That's normal, as long as we know what was simplified. That's why, at every level, we will ask the AI to state the **limits of its explanation** and we still check with trusted sources.

## Steps

We will use one example difficult topic: **"How does AI recognize images (for example, cats vs. dogs)?"** You can replace this topic with the subject you are currently studying.

![Practice flow: 1 difficult topic explained with 3 AI levels](/images/artikel/ai-praktik-menjelaskan-3-level-anak-sd-siswa-sma-ahli/diagram-3-level.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

### Step 1 — Pick 1 topic that truly confuses you

**Do this:**
1. Write 1 specific topic you want to understand. Avoid topics that are too broad like "explain everything about AI".
2. Write your starting level: "I'm a beginner / I'm a grade 10 student / I already understand the basics".
3. Write your goal: "I want to be able to explain it again in my own words".

Example:

```text
Topic: How does AI recognize images (for example, cats vs. dogs)?
My level: beginner high school student.
My goal: I can explain the basic process correctly.
```

**Expected result:** You have a clear learning focus, not a question that is too big.

### Step 2 — Ask for a Level 1 explanation (Elementary Kid)

**Do this:**
1. Open an AI chatbot.
2. Send the Level 1 prompt below.

```text
Explain this topic for an elementary school kid (around age 10): "How does AI recognize images (for example, cats vs. dogs)?"
Use very simple language and short sentences.
Use 1 analogy from everyday life.
Do not use technical terms. If a difficult term is unavoidable, explain it in simple words.
Maximum 120 words.
End with 1 small question to check whether I understand.
```

**Expected result:** You get an initial picture that is easy to imagine. You may not get technical terms yet, but you start to understand "the core story".

Example of a good core answer (summary): AI is like a kid who learns to tell cats and dogs apart after seeing many example pictures; over time it recognizes patterns like ear or snout shape. *Note: this is a simplification, not a complete technical explanation.*

### Step 3 — Ask for a Level 2 explanation (High School Student)

**Do this:**
1. Continue in the same chat so the AI keeps the context.
2. Send the Level 2 prompt.

```text
Now explain the same topic for a high school student.
Use correct key terms (for example data, patterns/features, model, training, prediction), but explain each term briefly.
Explain the process step by step.
Give 1 real-world example.
Mention 2 common misunderstandings.
End with a 3-point summary.
```

**Expected result:** You get an explanation that feels more "school-level": there are terms, a process, and an example. This is usually the most suitable level for learning school material.

### Step 4 — Ask for a Level 3 explanation (Expert)

**Do this:**
1. Still in the same chat, ask for the expert version.
2. Use this prompt.

```text
Now explain the same topic for an expert/technical reader.
Use precise technical terms.
Explain important assumptions, limits, and risks of errors (for example data bias or misclassification).
State what was simplified in the elementary and high school level explanations.
Do not make up facts; if something depends on context, say so.
```

**Expected result:** You see a more complete picture: not just "how it works", but also its limits and risks. It's okay if you don't understand everything—the goal is to see the big map.

### Step 5 — Compare the 3 levels and test your understanding

**Do this:**
1. Ask the AI to summarize the differences between the three levels.
2. Ask for a small quiz to check your understanding.

```text
Create a comparison table of the 3 levels above (Elementary Kid, High School Student, Expert) with columns: goal, language, example/analogy, and what was simplified.
Then create 3 short quiz questions to check my understanding.
After I answer, correct my answers kindly and explain the parts I got wrong.
```

**Expected result:** You know which parts you already understand and which are still blurry. The moment you "can answer the quiz in your own words" is a sign that understanding is starting to form.

## Quick example: 1 topic, 3 levels

Here's an overview of the differences (a short example, not a raw AI quote):

| Level | Explanation focus | Example of how it sounds |
|---|---|---|
| Elementary Kid | Core idea + analogy | "AI learns from many example pictures, like you learn to recognize animals." |
| High School Student | Concept + key terms + process | "A model is trained on labeled image data, then predicts new images based on patterns it learned." |
| Expert | Technical detail + assumptions + limits | "Performance is affected by dataset quality, feature representation/architecture, evaluation, and risks such as bias or overfitting." |

*Note: the examples in the table are educational summaries. In real practice, always check technical terms and claims with trusted lesson/primary sources.*

## Supporting video

The following video explains the idea of "ELI5 prompting" (asking for a very simple explanation), which aligns with Level 1 in this practice. The video is in English; use it as a concept supplement, then apply the 3-level template above when practicing.

[Explain Like I am 5 (ELI5) Prompting: How ChatGPT Turns Complex Ideas into Simple Ones (YouTube, AI Revolution Zone)](https://www.youtube.com/watch?v=UFp4vRgPhCw)

*Access note: checked 2026-12-30, played via the privacy-enhanced `youtube-nocookie` embed domain. Video title/channel/availability may change. The video is a supplement; do not treat it as the only source.*

## Verify the result

Use this checklist after the practice:

- [ ] I can explain the topic in my own words (without copying the AI answer).
- [ ] I can give a simple explanation (similar to Elementary Kid level) to someone else.
- [ ] I understand the key terms at the High School Student level (not just memorizing them).
- [ ] I know at least 1 limit/simplification in the AI's explanation.
- [ ] I have checked the important points against trusted sources (textbook/teacher notes/official documentation).

If all checks are met, the practice is successful. If not, repeat from the level that still feels blurry.

## Troubleshooting / common mistakes

- **Symptom:** The Elementary Kid level answer is still too complicated. → **Cause:** The level constraint is not clear. → **Fix:** Add "use very short sentences, maximum 100 words, no technical terms".
- **Symptom:** The Expert level answer is full of jargon and you get lost. → **Cause:** You jumped too far. → **Fix:** Ask the AI to explain the 5 most important terms from the expert answer in high school language first.
- **Symptom:** The three levels feel almost the same. → **Cause:** The prompt didn't ask for clear differences. → **Fix:** Ask for a comparison table and ask the AI to mark "what was newly added at this level".
- **Symptom:** The answer sounds confident but you doubt it's correct. → **Cause:** AI can be wrong or make up details (hallucination). → **Fix:** Ask for sources/certainty limits, then check with textbooks, teachers, or official documentation.
- **Symptom:** You feel like you "understand" while reading, but can't explain it again. → **Cause:** The understanding is still passive. → **Fix:** Close the chat, then explain it again out loud/in your own words. If you get stuck, that's the point you need to learn again.

## Next challenges

1. Try another Informatics topic (e.g., encryption, sorting algorithms, or how DNS works) with the same 3-level template.
2. Ask the AI to make 1 practice question for each level, then answer without looking at the explanation.
3. Compare results from two different AIs for the same topic. Note the differences and the parts that need verification.
4. Make your own "3-level notes": 3 sentences (Elementary Kid), 1 paragraph (High School Student), 5 key terms (Expert).

## Check your result

- [ ] I understand the Elementary level and can move to High School/Expert.
- [ ] I can explain the topic again in my own words.
- [ ] I marked parts that need checking against trusted sources.

## Summary

- Ask AI to explain one difficult topic at **3 levels** (Elementary Kid, High School Student, Expert) so understanding builds up gradually.
- The key to a good result is in the prompt: state the level, goal, format, and ask for the limits of simplification.
- Don't stop at "feeling like you understand"; test by explaining it again and checking trusted sources.
- You did it well if you can move up levels without losing the topic's core meaning.

*Author's note: the example topic in this article (AI image recognition) is simplified for learning purposes. Needs verification: real photo not yet added (reason: this topic is a digital/abstract prompting practice, not a real object/device; visual evidence uses original SVG diagrams). The decision on using a real photo was confirmed with the user before publishing.*
