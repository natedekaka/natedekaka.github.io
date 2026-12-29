---
title: "AI Practice: Building a Lesson Plan from a Learning Goal"
date: 2026-12-29
publishedAt: "2026-12-29T18:00:00Z"
description: "A practical way to use AI to turn one learning goal into a lesson plan draft: activity flow, assessment, and differentiation ready for teacher review."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "literasi-ai", "pendidikan"]
tags: ["ai", "literasi-digital", "guru", "rencana-pembelajaran", "asesmen"]
lang: en
sumber:
  - nama: "OpenAI Help Center - Best practices for prompt engineering with the OpenAI API"
    url: "https://help.openai.com/en/articles/6654000-best-practices-for-prompt-engineering-with-the-openai-api"
    catatan: "clear prompt-writing practices (instructions, context, examples, constraints); accessed 2026-12-29. Practices/features may change."
  - nama: "Google AI for Developers - Prompt design strategies"
    url: "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    catatan: "prompt design strategies (context, instructions, format/examples); accessed 2026-12-29. Guidance may change."
  - nama: "UNESCO - Guidance for generative AI in education and research (2023)"
    url: "https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research"
    catatan: "guidance for generative AI use in education/research; emphasizes human-centered, ethical, context-appropriate use. Accessed 2026-12-29."
image: "/images/artikel/rencana-pembelajaran-dari-tujuan-belajar-ai/cover.svg"
draft: false
---

Creating a lesson plan often takes time: designing the activity flow, deciding on assessment, and preparing differentiation for diverse student needs. Yet the starting point is often just one thing: **a learning goal**.

AI can help turn one learning goal into a lesson plan **draft**. The key word is *draft*. AI can speed things up, but the teacher is still the one who understands the class context, student needs, and the curriculum being used.

In this practice, you will turn **1 learning goal** into a plan that includes **an activity flow, assessment, and differentiation**.

![Diagram of one learning goal turned by AI into activity flow, assessment, and differentiation, then reviewed by teacher](/images/artikel/rencana-pembelajaran-dari-tujuan-belajar-ai/cover.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

## Learning goals

After completing this practice, you will be able to:

- Write a clear enough learning goal as prompt input.
- Use AI to draft an activity flow, assessment, and differentiation.
- Review and adjust AI output to fit your class context.
- Avoid common mistakes when using AI for lesson planning.

## Core concept

### Why start from a learning goal?

The learning goal is the compass. If the goal is unclear, activities may be busy but directionless. If the goal is clear, AI can produce a more relevant draft.

An example of a clear enough learning goal:

```text
Grade 10 students can explain what artificial intelligence (AI) is and give 2 examples of its use in everyday life.
```

This goal states: **who** (Grade 10 students), **the ability** (explain and give examples), and **the content** (AI + examples).

### AI's role and the teacher's role

| AI helps with | The teacher still decides |
|---|---|
| Fast drafting | Alignment with curriculum/school learning outcomes |
| Activity alternatives | Class context, real time, facilities |
| Assessment examples | Fair and relevant evaluation |
| Differentiation ideas | Real student needs |

> **Important:** do not enter students' personal data (full names, grades, sensitive conditions) into AI.

![Classroom during a learning activity](/images/artikel/rencana-pembelajaran-dari-tujuan-belajar-ai/foto-classroom-wikimedia.jpg)
*Photo: Vgrigas (Victor Grigas), "Class in Sinenjongo High School, Joe Slovo Park, Cape Town, South Africa" (Wikimedia Commons, 2013) · https://commons.wikimedia.org/wiki/File:Class_in_Sinenjongo_High_School,_Joe_Slovo_Park,_Cape_Town,_South_Africa-3341.jpg · CC BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0) · accessed 2026-12-29. Edited: resized to 1280px width.*

## Practice: 1 learning goal into a lesson plan

### Step 1 — Write the learning goal

**Do this:** write the learning goal in one clear sentence.

```text
Learning goal:
Grade 10 students can explain what artificial intelligence (AI) is and give 2 examples of its use in everyday life.
```

**Expected result:** a specific, observable goal that matches the students' level.

### Step 2 — Ask AI to create the activity flow

Use a clear prompt:

```text
Role: You are a high school Informatics teacher assistant.
Task: Create a lesson activity flow draft from the following learning goal.
Learning goal: "Grade 10 students can explain what artificial intelligence (AI) is and give 2 examples of its use in everyday life."
Constraints:
- Duration: 1 session (45 minutes).
- Format: Opening (5 minutes), Core (35 minutes), Closing (5 minutes).
- Simple activities that can be done in a regular classroom.
- Clear and practical language.
- Do not add data/curriculum I did not provide. If there is an assumption, label it "assumption".
Example format:
Opening: ...
Core: step 1..., step 2...
Closing: ...
```

**Expected result:** a structured activity draft you can edit right away.

### Step 3 — Ask for assessment

Continue in the same conversation:

```text
Task: Create an assessment for the same learning goal.
Constraints:
- 1 short diagnostic assessment (beginning).
- 1 formative assessment (during/end of activity).
- Include simple check criteria (a short 3-level rubric: not yet, adequate, good).
- The assessment must align with the learning goal.
Format: table.
```

**Expected result:** assessment that is connected to the learning goal.

### Step 4 — Ask for differentiation

```text
Task: Add learning differentiation for this plan.
Constraints:
- Give 2 strategies for students who need support.
- Give 2 strategies for students ready for an extra challenge.
- Stay on the same learning goal.
- Practical, can be applied in a classroom with limited facilities.
Format: table (need group, strategy, activity example).
```

**Expected result:** a more inclusive and realistic plan.

## Example draft result (summary)

Here is what the result might look like (summarized):

### Activity flow (45 minutes)

| Part | Time | Activity |
|---|---:|---|
| Opening | 5 min | Teacher asks: "What app has ever recommended a video/music to you?" Students answer briefly. Teacher states the learning goal. |
| Core | 35 min | (1) Teacher explains the AI concept in simple language. (2) Students work in pairs to find 2 AI examples in everyday life. (3) Each pair writes: example name, function, why it counts as AI. (4) A few pairs share. |
| Closing | 5 min | Students write 1 sentence defining AI + 2 examples. Teacher gives brief feedback. |

### Assessment (example)

| Type | Time | Question/task | Check criteria |
|---|---|---|---|
| Diagnostic | Beginning | "What do you think AI is? Give 1 example." | Not yet: not accurate. Adequate: basic idea present. Good: simple definition is correct. |
| Formative | Closing | Write an AI definition + 2 usage examples. | Not yet: <1 correct example. Adequate: general definition + 1 example. Good: clear definition + 2 relevant examples. |

### Differentiation (example)

| Need group | Strategy | Example |
|---|---|---|
| Needs support | Provide choice examples | Give a list (Google Maps, YouTube recommendations, spam filter), students choose and explain. |
| Needs support | Sentence template | "AI is ____. An example is ____ because ____." |
| Extra challenge | Deeper analysis | Students explain what data that AI example might use. |
| Extra challenge | Compare | Compare a normal program vs AI using one example. |

> **Note:** this is a sample draft. Teachers need to adjust it to the curriculum, class characteristics, time, and school facilities.

## Teacher review checklist (required)

Before using it, check the AI draft with this list:

- [ ] The learning goal matches the school's curriculum/learning outcomes.
- [ ] The activity flow is realistic for class time and facilities.
- [ ] Instructions are clear for students.
- [ ] Assessment actually measures the learning goal.
- [ ] Differentiation makes sense (not just decoration).
- [ ] No student personal data was entered into AI.
- [ ] Facts/examples/terms have been checked (AI can be wrong).
- [ ] No bias, stereotypes, or inappropriate content.

## Common mistakes

- **Goal too vague:** "Learn AI" is too broad; make it specific.
- **Using without review:** AI drafts may not fit curriculum or class context.
- **Assessment not aligned:** fun activities, but they don't measure the goal.
- **Fake differentiation:** just adding more questions, not the right support.
- **Trusting AI too much:** terms, examples, or policies can be wrong.

## Learning video

[Membuat Modul Ajar Lebih Cepat dan Cerdas dengan Teknologi AI (Artificial Intelligence) — Guru Pembelajar Indonesia](https://www.youtube.com/watch?v=q3VJJDKvPRs)

*Access note: video checked 2026-12-29 (Indonesian language, Guru Pembelajar Indonesia channel). The video discusses creating teaching modules with AI assistance; relevant to AI-assisted lesson planning practice. The video is played via the `youtube-nocookie` privacy domain by the site; content may change or become unavailable over time.*

## Summary

- Start from **1 clear learning goal**.
- Use AI to draft the **activity flow, assessment, and differentiation**.
- Treat AI output as a draft: teachers must review, adapt context, and check accuracy.
- AI speeds up planning, but learning decisions remain in the teacher's hands.
