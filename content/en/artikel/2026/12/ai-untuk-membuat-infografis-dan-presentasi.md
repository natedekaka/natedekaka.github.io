---
title: "AI for Making Infographics & Presentations"
date: 2026-12-23
publishedAt: "2026-12-23T09:27:05Z"
description: "A complete guide to using AI for infographics and presentations: workflow, ready-to-use prompts, choosing charts, design principles, verification, ethics, and exercises."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "literasi-ai", "infografis", "presentasi"]
tags: ["ai", "infografis", "presentasi", "desain-visual", "informatika-sma"]
sumber:
  - nama: "Google Workspace - Slides"
    url: "https://workspace.google.com/products/slides/"
    catatan: "official product page; accessed 2026-12-23"
  - nama: "Napkin AI"
    url: "https://www.napkin.ai/"
    catatan: "official product page; accessed 2026-12-23"
  - nama: "Financial Times - Visual Vocabulary (chart-doctor)"
    url: "https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary"
    catatan: "guide to choosing chart types; accessed 2026-12-23"
  - nama: "W3C - How to Meet WCAG 2.2"
    url: "https://www.w3.org/WAI/WCAG22/quickref/"
    catatan: "web accessibility guidance; accessed 2026-12-23"
  - nama: "OpenAI - Prompt engineering"
    url: "https://platform.openai.com/docs/guides/prompt-engineering"
    catatan: "prompt writing guide; accessed 2026-12-23"
image: "/images/artikel/ai-untuk-membuat-infografis-dan-presentasi/cover.svg"
draft: false
lang: en
---

AI can now make 20 slides in a minute. But many slides are not the same as a clear presentation. A beautiful infographic is not necessarily honest. And a convincing image does not necessarily come from correct data.

The problem is usually not the tool but the order of thinking. Most people start with "make slides about topic X" and accept a polished but empty result. A better order: start with the **message**, gather the **data**, then choose the **visual**.

This article walks through that workflow step by step, with ready-to-use prompts, design principles, chart selection, a verification checklist, and exercises. It works for students preparing a class presentation and for teachers making learning materials.

## Learning goals

After reading this article, you should be able to:

- Explain AI's role at each stage: research, structure, visuals, and revision.
- Choose the visual that fits the data (not just the one that looks good).
- Write prompts for an outline, slide copy, design critique, and alt text.
- Apply design and accessibility principles that still matter in the AI era.
- Verify numbers, quotes, and sources before a presentation is used.
- Explain attribution ethics and the limits of AI for visual work.
- Create one short infographic or presentation from raw text.

## Core concepts

### 1. What AI can and cannot do

| Task | AI can help | Humans still must |
|---|---|---|
| Summarize sources | Fast, in many styles | Check quotes and context |
| Build an outline | Quickly produce structure | Choose the one main message |
| Draft slide copy | Many sentence variations | Ensure accuracy and tone |
| Suggest charts | Offer several options | Check data and scales |
| Generate images | Fast visual variations | Check rights, ethics, relevance |
| Arrange layout | Templates and suggestions | Preserve hierarchy and context |
| Write speaker notes | First draft | Practice delivery |
| Critique design | Early feedback | Make the final decision |

The main rule: **AI speeds up production; humans are responsible for the content.**

![Illustration: raw text turned by AI into an organized slide and infographic, with a human checking the result](/images/artikel/ai-untuk-membuat-infografis-dan-presentasi/cover.svg)

### 2. Three layers: message → data → visual

This order determines whether your presentation communicates or merely decorates.

1. **Message**: what is the one thing the audience should remember after this slide?
2. **Data**: where do the numbers come from, what period, what units, and what context?
3. **Visual**: which shape makes that data easiest to understand?

If you start from the visual, the result is often pretty but does not answer the question. If you start from the message, AI can help you find the right visual.

Example:

- Topic: "waste at school".
- Message: "Most of our canteen waste is organic."
- Data: weight by waste type per week.
- Visual: stacked or ordered bar, not a photo of an overflowing bin.

### 3. Design principles that do not change

AI can make a slide in seconds, but these principles still matter:

- **One slide, one message.** The title should be a conclusion, not a topic. "Organic waste dominates" beats "Waste".
- **Clear hierarchy.** What should be read first, second, third?
- **Enough contrast.** Text must be readable on a projector and on a phone. WCAG 2.2 includes contrast criteria and text alternatives for non-text content.
- **Do not rely on color alone.** Add labels, patterns, or text. Some people cannot distinguish certain colors.
- **Whitespace is part of design.** A packed slide is exhausting.
- **Direct labels.** Put values near the bar or line, not in a distant legend.
- **Source in place.** Put the data source on the slide or in the notes.
- **Alt text for images.** Useful for screen readers and for context.

![Comparison: a text-heavy slide without hierarchy versus a slide with one message, one labeled chart, and a data source](/images/artikel/ai-untuk-membuat-infografis-dan-presentasi/sebelum-sesudah.svg)

### 4. Choosing a visual that fits the data

The FT Visual Vocabulary groups charts by purpose. A short version:

| Purpose | Question | Suitable visual |
|---|---|---|
| **Comparison** | Which is bigger? | Bar or column |
| **Change over time** | Going up or down? | Line or column time series |
| **Proportion** | Part of a whole? | Stacked bar; pie only for very few categories |
| **Relationship** | Are two things related? | Scatterplot |
| **Distribution** | How are values spread? | Histogram or boxplot |
| **Ranking** | Who is highest? | Ordered bar |
| **Process** | What is the sequence? | Flowchart |
| **Hierarchy** | How is it structured? | Tree or mind map |
| **Location** | Where did it happen? | Map, only if location truly matters |

Simple rules: **do not use a pie for 10 categories, do not use a line for unordered categories, and do not use a map just because the data has place names.**

![Visual chooser diagram: comparison uses bars, trends use lines, proportions use stacked bars, relationships use scatter, distributions use histograms, processes use flowcharts](/images/artikel/ai-untuk-membuat-infografis-dan-presentasi/pilih-visual.svg)

### 5. The five-step workflow

1. **Set the message and audience.** Who is watching, for how long, and what should they remember?
2. **Gather material and verify.** Keep original sources, numbers, and access dates.
3. **Structure with AI.** Ask for an outline, not finished slides.
4. **Choose visuals and layout.** Start from a data table, pick a chart, then polish.
5. **Test and revise.** Ask someone else what they understood first.

![Five-step diagram: set the message, gather material, structure with AI, choose visuals, test and revise](/images/artikel/ai-untuk-membuat-infografis-dan-presentasi/alur-kerja.svg)

### 6. Useful prompts

**A. Presentation outline**

```text
Task: create a 5-slide presentation outline about [topic].
Context: audience is grade [X/XI/XII] students; 7 minutes;
         main source: [paste text or source list].
Format: each slide has a conclusion-style title,
        3 short points, and 1 visual suggestion.
Constraints: use only the sources I provide; flag parts
             that are not in the source.
```

**B. Writing slide copy**

```text
Task: turn the following slide outline into concise slide copy.
Context: presented in class, read from a projector.
Format: at most 25 words per slide; title + 3 points.
Constraints: do not add new numbers or claims.
[paste outline]
```

**C. Asking for design critique**

```text
Task: critique the following slide as a presentation designer.
Context: student audience; projector; 1 minute per slide.
Format: (1) the message that comes through, (2) 3 problems with
        hierarchy/contrast/density, (3) one concrete fix.
Constraints: do not judge factual content; focus on visual clarity.
[paste slide text or visual description]
```

**D. Choosing a chart**

```text
Task: suggest 2 chart types for this data.
Context: [describe audience and the decision to support].
Format: table (chart | good for | weakness).
Constraints: state axes, units, and number of categories.
[paste data or table]
```

**E. Alt text**

```text
Task: write alt text for the following infographic.
Context: screen reader users; alt text must convey the data's point.
Format: at most 2 sentences; include key numbers.
Constraints: do not write "infographic image"; explain its content.
[paste visual description or data]
```

### 7. Mini case study: from text to three slides

*The data below is fictional, for practice. Do not present it as real data.*

Raw text:

> School canteen waste last week: 120 kg organic, 80 kg inorganic, and 20 kg paper. Most of it could be composted. Sorting bins are insufficient, and students still mix waste.

Step 1, message: "Most of our canteen waste is organic, but sorting is not working yet."

Step 2, verify: where did the numbers come from? Our own weighing or a staff report? Who recorded them? On what date?

Step 3, structure:

| Slide | Title (assertion) | Content | Visual |
|---|---|---|---|
| 1 | 220 kg of waste in one week | Total and three categories | Stacked bar |
| 2 | 55% could be composted | 120 kg organic out of 220 kg | Ordered bar + label |
| 3 | Sorting is not working yet | 2 reasons + 1 proposal | Simple flowchart / labeled photo |

Step 4, critique: is slide 2 really 55%? 120/220 = 54.5%, so write 54.5% or round honestly (about 55%). Even small numbers must be consistent.

Step 5, revise: ask someone to close the slide and state its message. If they say "waste" but not "organic", your title or visual is not working.

### 8. Tools and their roles

| Tool | Use | Limit |
|---|---|---|
| **Google Slides + Gemini** | Summarize content, create slides from prompts/Drive, generate images | Results must be checked; not every feature is in free accounts |
| **Napkin AI** | Turn text into diagrams, flowcharts, mind maps, infographics, charts; export PPT/PNG/PDF/SVG | You must still check data and numbers |
| **PowerPoint + Copilot** | Create or polish decks in the Microsoft flow | Features depend on subscription |
| **Canva Magic Design** | Fast templates and design variations | Can push you toward generic templates; keep it original |
| **Gamma** | Build a deck from a prompt | Check every claim and image right |
| **Mermaid / Excalidraw** | Diagrams you control yourself | Needs a little diagram-writing skill |

Note: tool features change fast. Check official documentation before relying on them for important work.

Google Slides offers Gemini to summarize content, create slides from prompts and Drive content, and generate images. Napkin AI turns text into visuals such as flowcharts, mind maps, infographics, and charts, then exports them to PPT, PNG, PDF, or SVG.

<video controls muted loop playsinline preload="metadata" poster="/images/artikel/ai-untuk-membuat-infografis-dan-presentasi/gemini-slides.webp" style="width:100%; max-width:720px; display:block; border-radius:12px; margin:0 auto;">
  <source src="/images/artikel/ai-untuk-membuat-infografis-dan-presentasi/gemini-slides-demo.mp4" type="video/mp4">
  Your browser does not support the HTML5 video player. <a href="/images/artikel/ai-untuk-membuat-infografis-dan-presentasi/gemini-slides-demo.mp4">Download the demo video</a>.
</video>

*Demo video: Gemini in Google Slides creating a slide from a prompt. Source: [Google Workspace - Slides](https://workspace.google.com/products/slides/) · accessed 2026-12-23 · copyright Google · short quotation for educational review.*

![Screenshot: Gemini generating an image in Google Slides while a collaborator comments on the slide](/images/artikel/ai-untuk-membuat-infografis-dan-presentasi/gemini-slides.webp)

*Screenshot: [Google Workspace - Slides](https://workspace.google.com/products/slides/) · accessed 2026-12-23 · copyright Google · short quotation for educational review.*

![Screenshot: a funnel visual made by Napkin AI placed as an infographic on a presentation slide](/images/artikel/ai-untuk-membuat-infografis-dan-presentasi/napkin-presentasi.webp)

*Screenshot: [Napkin AI](https://www.napkin.ai/) · accessed 2026-12-23 · copyright Napkin AI · short quotation for educational review.*

[Introducing Napkin Slides – Make Presentations You're Proud Of](https://www.youtube.com/watch?v=RXtgY0fQ-4o)

*Video: Napkin AI via YouTube, 1:37. Accessed 2026-12-23.*

### 9. Verify before using the presentation

- [ ] Every number can be traced to a source.
- [ ] Units, period, and sample size are clear.
- [ ] Quotes are exact, not paraphrases in quotation marks.
- [ ] Chart axes do not start at a misleading value without a reason.
- [ ] There are not too many categories.
- [ ] AI images are not used as "proof" of an event.
- [ ] The data source appears on the slide.
- [ ] Alt text is available for important images.
- [ ] Text contrast is sufficient.
- [ ] You can explain every slide without reading a script.

### 10. Ethics and attribution

- Do not claim AI images as another human's work, and do not hide AI use when it is relevant.
- Do not use someone's face, voice, or work without permission.
- Do not make an infographic that uses correct numbers but a misleading context.
- Do not upload students' personal data to AI tools.
- Respect the licenses of templates, icons, and images.
- Keep the original version and a record of changes so your process can be accounted for.

### 11. For students and teachers

**Students** can use AI to:

- Turn reading text into a presentation outline.
- Ask for a critique of slides before presenting.
- Suggest charts for lab data.
- Write alt text and speaker notes.

**Teachers** can use AI to:

- Make slide variations at different difficulty levels.
- Create compact infographics from long modules.
- Draft presentation rubrics.
- Prepare diagram images.

The limit to keep: AI may support the process, but submitted work must still be understood, verified, and owned by you.

## Short practice

### Exercise 1: Audit one slide

Take a slide you made and answer:

1. What is its one message?
2. What does the eye read first?
3. Which element is unnecessary?
4. Does the chart fit the data?
5. Are the source and units clear?

### Exercise 2: 200 words into 3 slides

Condense a 200-word text into three slides with conclusion-style titles. Each slide has at most 25 words and one visual.

### Exercise 3: Pick the chart

Choose the most suitable chart:

1. Test scores of five different classes.
2. Library visits over 12 months.
3. Budget shares: salaries, electricity, equipment, other.
4. The relationship between study hours and exam score.
5. The sequence of a waste processing process.

<details>
<summary>Answer key</summary>

1. Bar (comparison across categories).
2. Line (change over time).
3. Stacked bar, or pie only if categories are few (4 is still possible).
4. Scatterplot (relationship between two numeric variables).
5. Flowchart (process).

</details>

### Exercise 4: Ask for critique, not a remake

Use this prompt:

```text
Task: critique my slide, do not remake it.
Context: student audience; projector; 1 minute per slide.
Format: (1) the message that comes through, (2) 3 problems,
        (3) 1 concrete fix per problem.
Constraints: focus on hierarchy, contrast, and density.
[paste slide text or visual description]
```

After the critique, fix it yourself. Compare with the first version.

## Common misconceptions

| Misconception | Reality |
|---|---|
| "AI can make a correct presentation without me" | AI speeds up the draft; accuracy and message remain your responsibility |
| "More slides means more complete" | Audiences remember messages, not page counts |
| "Infographics must be full of icons and colors" | Clarity matters more than decoration |
| "Any chart works as long as there are numbers" | The chart type determines whether the pattern is visible or hidden |
| "If AI made it, no sources are needed" | The opposite: sources need even more care |
| "Valid data means the visual is honest" | Scale, color, and truncated axes can mislead |
| "Alt text can just say 'image'" | Alt text must convey the image's content and function |

## Summary

- Start with the message, then data, then visual. Do not start with "make slides".
- AI helps summarize, outline, choose visuals, create variations, and critique.
- Humans decide accuracy, context, ethics, and delivery.
- Choose charts by purpose: comparison, trend, proportion, relationship, distribution, process.
- One slide, one message; hierarchy, contrast, direct labels, and sources matter more than decoration.
- Verify numbers and quotes; give attribution; protect personal data.
- Test with another reader: if they miss your message, the visual has not worked.

## References

- Google Workspace. *Slides*. https://workspace.google.com/products/slides/ (accessed 2026-12-23).
- Napkin AI. https://www.napkin.ai/ (accessed 2026-12-23).
- Financial Times Visual Journalism Team. *Visual Vocabulary*. https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary (accessed 2026-12-23).
- W3C. *How to Meet WCAG 2.2*. https://www.w3.org/WAI/WCAG22/quickref/ (accessed 2026-12-23).
- OpenAI. *Prompt engineering*. https://platform.openai.com/docs/guides/prompt-engineering (accessed 2026-12-23).
